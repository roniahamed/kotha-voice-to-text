use arboard::Clipboard;
use serde::Serialize;
use std::process::Command;
use std::sync::{Mutex, OnceLock};
use std::thread;
use std::time::Duration;

#[cfg(not(target_os = "macos"))]
use enigo::{Direction, Enigo, Key, Keyboard, Settings};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PasteOutcome {
    Pasted,
    CopiedNeedsAccessibility,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PermissionStatus {
    pub platform: String,
    pub accessibility_trusted: bool,
    pub browser_available: bool,
    pub browser_name: String,
    pub typing_backend: String,
}

fn typing_lock() -> &'static Mutex<()> {
    static LOCK: OnceLock<Mutex<()>> = OnceLock::new();
    LOCK.get_or_init(|| Mutex::new(()))
}

#[cfg(target_os = "macos")]
mod macos_ffi {
    use std::ffi::{c_char, c_void, CString};

    pub type CGEventSourceRef = *const c_void;
    pub type CGEventRef = *mut c_void;
    pub type CGEventFlags = u64;
    pub type CGKeyCode = u16;
    pub type UniChar = u16;

    pub const K_CG_HID_EVENT_TAP: u32 = 0;
    pub const K_CG_EVENT_SOURCE_STATE_PRIVATE: i32 = -1;
    pub const K_CG_EVENT_FLAG_MASK_COMMAND: CGEventFlags = 0x0010_0000;
    pub const K_VK_ANSI_V: CGKeyCode = 9;
    pub const K_VK_ANSI_Z: CGKeyCode = 6;
    pub const K_VK_RETURN: CGKeyCode = 36;

    #[link(name = "ApplicationServices", kind = "framework")]
    extern "C" {
        pub fn AXIsProcessTrusted() -> bool;
        pub fn AXIsProcessTrustedWithOptions(options: *const c_void) -> bool;
        pub static kAXTrustedCheckOptionPrompt: *const c_void;
    }

    #[link(name = "CoreGraphics", kind = "framework")]
    extern "C" {
        pub fn CGEventSourceCreate(state_id: i32) -> CGEventSourceRef;
        pub fn CGEventCreateKeyboardEvent(
            source: CGEventSourceRef,
            virtual_key: CGKeyCode,
            key_down: bool,
        ) -> CGEventRef;
        pub fn CGEventSetFlags(event: CGEventRef, flags: CGEventFlags);
        pub fn CGEventKeyboardSetUnicodeString(
            event: CGEventRef,
            string_length: usize,
            unicode_string: *const UniChar,
        );
        pub fn CGEventPost(tap: u32, event: CGEventRef);
    }

    #[link(name = "CoreFoundation", kind = "framework")]
    extern "C" {
        pub static kCFBooleanTrue: *const c_void;
        pub fn CFDictionaryCreate(
            allocator: *const c_void,
            keys: *const *const c_void,
            values: *const *const c_void,
            num_values: isize,
            key_callbacks: *const c_void,
            value_callbacks: *const c_void,
        ) -> *const c_void;
        pub fn CFRelease(cf: *const c_void);
    }

    #[link(name = "objc")]
    extern "C" {
        fn objc_getClass(name: *const c_char) -> *const c_void;
        fn sel_registerName(name: *const c_char) -> *const c_void;
        fn objc_msgSend();
    }

    unsafe fn sel(name: &str) -> *const c_void {
        let c = CString::new(name).unwrap();
        sel_registerName(c.as_ptr())
    }

    /// Configures an NSWindow so it floats above all Spaces & full-screen apps, has NO grey border/shadow box,
    /// and NEVER steals focus from whichever app the user is currently typing in.
    /// MUST be called on the main thread!
    pub unsafe fn configure_floating_pill_window(ns_window: *mut c_void) {
        if ns_window.is_null() {
            return;
        }
        // Force pure NSWindowStyleMaskBorderless (0) so macOS 26/27 AppKit NEVER draws a grey
        // rounded-top NSThemeFrame outline caused by Miniaturizable/Resizable style bits!
        let set_style_mask: unsafe extern "C" fn(*mut c_void, *const c_void, usize) =
            std::mem::transmute(objc_msgSend as *const ());
        set_style_mask(ns_window, sel("setStyleMask:"), 0);

        // NSStatusWindowLevel (25) floats above normal apps and full-screen spaces
        let set_level: unsafe extern "C" fn(*mut c_void, *const c_void, isize) =
            std::mem::transmute(objc_msgSend as *const ());
        set_level(ns_window, sel("setLevel:"), 25);

        // CanJoinAllSpaces (1<<0) | Stationary (1<<4) | IgnoresCycle (1<<6) | FullScreenAuxiliary (1<<8)
        let behavior: usize = (1 << 0) | (1 << 4) | (1 << 6) | (1 << 8);
        let set_behavior: unsafe extern "C" fn(*mut c_void, *const c_void, usize) =
            std::mem::transmute(objc_msgSend as *const ());
        set_behavior(ns_window, sel("setCollectionBehavior:"), behavior);

        // Keep pill visible even when another app is active, and strip native rectangular window shadow/backdrop
        let set_bool: unsafe extern "C" fn(*mut c_void, *const c_void, bool) =
            std::mem::transmute(objc_msgSend as *const ());
        set_bool(ns_window, sel("setHidesOnDeactivate:"), false);
        set_bool(ns_window, sel("setHasShadow:"), false);
        set_bool(ns_window, sel("setOpaque:"), false);

        // Set window background to [NSColor clearColor] so zero halo/border appears behind the pill
        let ns_color_cls = objc_getClass(CString::new("NSColor").unwrap().as_ptr());
        if !ns_color_cls.is_null() {
            let get_clear: unsafe extern "C" fn(*const c_void, *const c_void) -> *const c_void =
                std::mem::transmute(objc_msgSend as *const ());
            let clear = get_clear(ns_color_cls, sel("clearColor"));
            if !clear.is_null() {
                let set_bg: unsafe extern "C" fn(*mut c_void, *const c_void, *const c_void) =
                    std::mem::transmute(objc_msgSend as *const ());
                set_bg(ns_window, sel("setBackgroundColor:"), clear);
            }
        }

        // Invalidate any cached window shadow
        let send_void: unsafe extern "C" fn(*mut c_void, *const c_void) =
            std::mem::transmute(objc_msgSend as *const ());
        send_void(ns_window, sel("invalidateShadow"));
    }

    /// Displays the pill window WITHOUT activating Kotha or stealing cursor focus from the active app!
    pub unsafe fn order_front_inactive(ns_window: *mut c_void) {
        if ns_window.is_null() {
            return;
        }
        let send_void: unsafe extern "C" fn(*mut c_void, *const c_void) =
            std::mem::transmute(objc_msgSend as *const ());
        send_void(ns_window, sel("orderFrontRegardless"));
    }

    /// Hides the pill window cleanly without changing active application focus.
    pub unsafe fn order_out_inactive(ns_window: *mut c_void) {
        if ns_window.is_null() {
            return;
        }
        let send_id: unsafe extern "C" fn(*mut c_void, *const c_void, *const c_void) =
            std::mem::transmute(objc_msgSend as *const ());
        send_id(ns_window, sel("orderOut:"), std::ptr::null());
    }

    pub fn prompt_accessibility_permission() -> bool {
        unsafe {
            let keys = [kAXTrustedCheckOptionPrompt];
            let vals = [kCFBooleanTrue];
            let dict = CFDictionaryCreate(
                std::ptr::null(),
                keys.as_ptr(),
                vals.as_ptr(),
                1,
                std::ptr::null(),
                std::ptr::null(),
            );
            let trusted = AXIsProcessTrustedWithOptions(dict);
            if !dict.is_null() {
                CFRelease(dict);
            }
            trusted
        }
    }
}

/// Configures a newly created pill window so it floats cleanly without ever stealing cursor focus.
pub fn configure_pill_window(win: &tauri::WebviewWindow) {
    #[cfg(target_os = "macos")]
    {
        if let Ok(ns_win) = win.ns_window() {
            unsafe {
                macos_ffi::configure_floating_pill_window(ns_win);
            }
        }
    }
    #[cfg(not(target_os = "macos"))]
    {
        let _ = win;
    }
}

/// Shows the pill window without stealing focus from the target app the user is typing in.
pub fn show_pill_without_focus(win: &tauri::WebviewWindow) {
    #[cfg(target_os = "macos")]
    {
        if let Ok(ns_win) = win.ns_window() {
            unsafe {
                macos_ffi::configure_floating_pill_window(ns_win);
                macos_ffi::order_front_inactive(ns_win);
            }
            return;
        }
    }
    let _ = win.show();
}

/// Hides the pill window without disturbing focus.
pub fn hide_pill_without_focus(win: &tauri::WebviewWindow) {
    #[cfg(target_os = "macos")]
    {
        if let Ok(ns_win) = win.ns_window() {
            unsafe {
                macos_ffi::order_out_inactive(ns_win);
            }
            return;
        }
    }
    let _ = win.hide();
}

/// Returns true if the OS permits simulating keystrokes into other apps.
pub fn is_accessibility_trusted() -> bool {
    #[cfg(target_os = "macos")]
    {
        unsafe { macos_ffi::AXIsProcessTrusted() }
    }
    #[cfg(target_os = "linux")]
    {
        if is_linux_wayland() {
            command_exists("wtype") || command_exists("ydotool") || command_exists("xdotool")
        } else {
            command_exists("xdotool")
        }
    }
    #[cfg(target_os = "windows")]
    {
        true
    }
}

pub fn typing_backend_label() -> String {
    #[cfg(target_os = "macos")]
    {
        "CoreGraphics Unicode + Cmd+V".to_string()
    }
    #[cfg(target_os = "windows")]
    {
        "Win32 SendInput Unicode + Ctrl+V".to_string()
    }
    #[cfg(target_os = "linux")]
    {
        if is_linux_wayland() {
            if command_exists("wtype") {
                "Wayland (wtype)".to_string()
            } else if command_exists("ydotool") {
                "Wayland (ydotool)".to_string()
            } else {
                "Wayland (install wtype/ydotool for auto-paste)".to_string()
            }
        } else if command_exists("xdotool") {
            "X11 (xdotool Ctrl+V)".to_string()
        } else {
            "X11 (install xdotool for auto-paste)".to_string()
        }
    }
}

#[cfg(target_os = "linux")]
fn is_linux_wayland() -> bool {
    std::env::var("XDG_SESSION_TYPE")
        .map(|v| v.eq_ignore_ascii_case("wayland"))
        .unwrap_or(false)
}

#[cfg(target_os = "linux")]
fn command_exists(bin: &str) -> bool {
    Command::new("which")
        .arg(bin)
        .output()
        .map(|o| o.status.success())
        .unwrap_or(false)
}

/// Opens the relevant OS permission settings pane so the user can grant Accessibility / Mic in 1 click.
pub fn open_permission_settings(kind: &str) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        if kind == "accessibility" {
            let _ = macos_ffi::prompt_accessibility_permission();
        }
        let target = match kind {
            "accessibility" => {
                "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility"
            }
            "microphone" => {
                "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone"
            }
            "browser" => "https://www.google.com/chrome/",
            _ => "x-apple.systempreferences:com.apple.preference.security?Privacy",
        };
        Command::new("open")
            .arg(target)
            .spawn()
            .map_err(|e| format!("Could not open System Settings: {e}"))?;
        Ok(())
    }

    #[cfg(target_os = "windows")]
    {
        let target = match kind {
            "microphone" => "ms-settings:privacy-microphone",
            "browser" => "https://www.google.com/chrome/",
            _ => "ms-settings:privacy",
        };
        Command::new("cmd")
            .args(["/C", "start", "", target])
            .spawn()
            .map_err(|e| format!("Could not open Settings: {e}"))?;
        Ok(())
    }

    #[cfg(target_os = "linux")]
    {
        if kind == "browser" {
            let _ = Command::new("xdg-open")
                .arg("https://www.google.com/chrome/")
                .spawn();
        }
        Ok(())
    }
}

/// Opens an https:// URL in the user's default browser (used for downloading updates).
pub fn open_external_url(url: &str) -> Result<(), String> {
    if !url.starts_with("https://") {
        return Err("Only HTTPS URLs are allowed".to_string());
    }
    #[cfg(target_os = "macos")]
    {
        Command::new("open")
            .arg(url)
            .spawn()
            .map_err(|e| format!("Could not open URL: {e}"))?;
        Ok(())
    }
    #[cfg(target_os = "windows")]
    {
        Command::new("cmd")
            .args(["/C", "start", "", url])
            .spawn()
            .map_err(|e| format!("Could not open URL: {e}"))?;
        Ok(())
    }
    #[cfg(target_os = "linux")]
    {
        Command::new("xdg-open")
            .arg(url)
            .spawn()
            .map_err(|e| format!("Could not open URL: {e}"))?;
        Ok(())
    }
}

/// Opens a downloaded local installer file (DMG / EXE / DEB) with the OS default handler.
pub fn open_local_file(path: &std::path::Path) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    {
        Command::new("open")
            .arg(path)
            .spawn()
            .map_err(|e| format!("Could not open installer: {e}"))?;
        Ok(())
    }
    #[cfg(target_os = "windows")]
    {
        Command::new("cmd")
            .args(["/C", "start", "", &path.to_string_lossy()])
            .spawn()
            .map_err(|e| format!("Could not launch installer: {e}"))?;
        Ok(())
    }
    #[cfg(target_os = "linux")]
    {
        Command::new("xdg-open")
            .arg(path)
            .spawn()
            .map_err(|e| format!("Could not open installer: {e}"))?;
        Ok(())
    }
}

/// Detects the currently focused OS application name without triggering OS permission prompts.
pub fn get_active_app_name() -> String {
    #[cfg(target_os = "macos")]
    {
        if let Ok(front) = Command::new("lsappinfo").arg("front").output() {
            if front.status.success() {
                let asn = String::from_utf8_lossy(&front.stdout).trim().to_string();
                if !asn.is_empty() {
                    if let Ok(info) = Command::new("lsappinfo")
                        .args(["info", "-only", "name", &asn])
                        .output()
                    {
                        if info.status.success() {
                            let text = String::from_utf8_lossy(&info.stdout);
                            if let Some(first_quote) = text.find('"') {
                                if let Some(rest) = text.get(first_quote + 1..) {
                                    if let Some(end_quote) = rest.find('"') {
                                        let name = rest[..end_quote].trim();
                                        if !name.is_empty() {
                                            return name.to_string();
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return "Desktop".to_string();
    }

    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x08000000;
        if let Ok(out) = Command::new("powershell")
            .creation_flags(CREATE_NO_WINDOW)
            .args([
                "-NoProfile",
                "-Command",
                r#"Add-Type -TypeDefinition 'using System;using System.Runtime.InteropServices;public class W{[DllImport("user32.dll")]public static extern IntPtr GetForegroundWindow();[DllImport("user32.dll")]public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);}'; $h=[W]::GetForegroundWindow(); $p=0; [W]::GetWindowThreadProcessId($h,[ref]$p)|Out-Null; (Get-Process -Id $p).ProcessName"#,
            ])
            .output()
        {
            if out.status.success() {
                let name = String::from_utf8_lossy(&out.stdout).trim().to_string();
                if !name.is_empty() {
                    return name;
                }
            }
        }
        return "Desktop".to_string();
    }

    #[cfg(target_os = "linux")]
    {
        if let Ok(out) = Command::new("xdotool")
            .args(["getactivewindow", "getwindowname"])
            .output()
        {
            if out.status.success() {
                let name = String::from_utf8_lossy(&out.stdout).trim().to_string();
                if !name.is_empty() {
                    return name;
                }
            }
        }
        return "Desktop".to_string();
    }
}

#[cfg(target_os = "macos")]
fn post_macos_key(key_code: u16, flags: u64) -> Result<(), String> {
    use macos_ffi::*;
    unsafe {
        let source = CGEventSourceCreate(K_CG_EVENT_SOURCE_STATE_PRIVATE);
        let down = CGEventCreateKeyboardEvent(source, key_code, true);
        let up = CGEventCreateKeyboardEvent(source, key_code, false);
        if down.is_null() || up.is_null() {
            if !down.is_null() {
                CFRelease(down as *const _);
            }
            if !up.is_null() {
                CFRelease(up as *const _);
            }
            if !source.is_null() {
                CFRelease(source);
            }
            return Err("Could not create macOS keyboard event".to_string());
        }
        CGEventSetFlags(down, flags);
        CGEventSetFlags(up, flags);
        CGEventPost(K_CG_HID_EVENT_TAP, down);
        thread::sleep(Duration::from_millis(12));
        CGEventPost(K_CG_HID_EVENT_TAP, up);
        CFRelease(down as *const _);
        CFRelease(up as *const _);
        if !source.is_null() {
            CFRelease(source);
        }
    }
    Ok(())
}

/// Direct CoreGraphics Unicode typing on macOS — identical to old Kotha's proven `type.swift`,
/// compiled natively into Rust with zero clipboard interference and full Bangla/Emoji/Avro support!
#[cfg(target_os = "macos")]
fn type_unicode_macos(text: &str) -> Result<(), String> {
    use macos_ffi::*;
    unsafe {
        let source = CGEventSourceCreate(K_CG_EVENT_SOURCE_STATE_PRIVATE);
        for ch in text.chars() {
            if ch == '\n' {
                let down = CGEventCreateKeyboardEvent(source, K_VK_RETURN, true);
                let up = CGEventCreateKeyboardEvent(source, K_VK_RETURN, false);
                if !down.is_null() && !up.is_null() {
                    CGEventSetFlags(down, 0);
                    CGEventSetFlags(up, 0);
                    CGEventPost(K_CG_HID_EVENT_TAP, down);
                    CGEventPost(K_CG_HID_EVENT_TAP, up);
                }
                if !down.is_null() {
                    CFRelease(down as *const _);
                }
                if !up.is_null() {
                    CFRelease(up as *const _);
                }
                thread::sleep(Duration::from_micros(2500));
                continue;
            }

            let mut utf16 = [0u16; 2];
            let units = ch.encode_utf16(&mut utf16);
            for down_flag in [true, false] {
                let ev = CGEventCreateKeyboardEvent(source, 0, down_flag);
                if !ev.is_null() {
                    CGEventSetFlags(ev, 0);
                    CGEventKeyboardSetUnicodeString(ev, units.len(), units.as_ptr());
                    CGEventPost(K_CG_HID_EVENT_TAP, ev);
                    CFRelease(ev as *const _);
                }
            }
            // Small inter-character pause so Electron/Chrome/Notes never drop Bangla conjuncts
            thread::sleep(Duration::from_micros(1500));
        }
        if !source.is_null() {
            CFRelease(source);
        }
    }
    Ok(())
}

/// Primary cross-app text delivery entry point:
/// - In `"smart"` (default) or `"unicode"` mode on macOS/Windows, uses direct Unicode event typing
///   for streaming phrases (<=160 chars) so the clipboard is never clobbered and every app accepts Bangla cleanly!
/// - For long texts (>160 chars), `"clipboard"` mode, or Linux X11/Wayland, uses serialized Smart Paste (`Cmd+V`/`Ctrl+V`).
pub fn deliver_text(
    text: &str,
    typing_mode: &str,
    preserve_clipboard: bool,
    press_enter_after: bool,
) -> Result<PasteOutcome, String> {
    if text.is_empty() {
        return Ok(PasteOutcome::Pasted);
    }

    let _guard = typing_lock().lock().unwrap();

    if !is_accessibility_trusted() {
        // Keep text on clipboard so user can still Cmd+V / Ctrl+V immediately
        if let Ok(mut cb) = Clipboard::new() {
            let _ = cb.set_text(text.to_string());
        }
        return Ok(PasteOutcome::CopiedNeedsAccessibility);
    }

    let char_count = text.chars().count();
    let prefer_unicode = match typing_mode {
        "clipboard" => false,
        "unicode" => true,
        _ => char_count <= 160,
    };

    #[cfg(target_os = "macos")]
    {
        if prefer_unicode {
            type_unicode_macos(text)?;
            if press_enter_after {
                thread::sleep(Duration::from_millis(45));
                let _ = post_macos_key(macos_ffi::K_VK_RETURN, 0);
            }
            return Ok(PasteOutcome::Pasted);
        }
    }

    #[cfg(target_os = "windows")]
    {
        if prefer_unicode {
            if let Ok(mut enigo) = Enigo::new(&Settings::default()) {
                if enigo.text(text).is_ok() {
                    if press_enter_after {
                        thread::sleep(Duration::from_millis(45));
                        let _ = enigo.key(Key::Return, Direction::Click);
                    }
                    return Ok(PasteOutcome::Pasted);
                }
            }
        }
    }

    smart_paste_locked(text, preserve_clipboard, press_enter_after)
}

fn smart_paste_locked(
    text: &str,
    preserve_clipboard: bool,
    press_enter_after: bool,
) -> Result<PasteOutcome, String> {
    let mut clipboard = Clipboard::new().map_err(|e| format!("Clipboard error: {e}"))?;
    let previous_text = if preserve_clipboard {
        clipboard.get_text().ok()
    } else {
        None
    };

    clipboard
        .set_text(text.to_string())
        .map_err(|e| format!("Clipboard set error: {e}"))?;

    // Short delay so OS pasteboard syncs cleanly before keystroke
    thread::sleep(Duration::from_millis(50));

    #[cfg(target_os = "macos")]
    {
        post_macos_key(
            macos_ffi::K_VK_ANSI_V,
            macos_ffi::K_CG_EVENT_FLAG_MASK_COMMAND,
        )?;
        if press_enter_after {
            thread::sleep(Duration::from_millis(55));
            let _ = post_macos_key(macos_ffi::K_VK_RETURN, 0);
        }
    }

    #[cfg(target_os = "windows")]
    {
        let mut enigo = Enigo::new(&Settings::default())
            .map_err(|e| format!("Keyboard simulation error: {e}"))?;
        enigo
            .key(Key::Control, Direction::Press)
            .map_err(|e| format!("Key press error: {e}"))?;
        enigo
            .key(Key::Unicode('v'), Direction::Click)
            .map_err(|e| format!("Key click error: {e}"))?;
        enigo
            .key(Key::Control, Direction::Release)
            .map_err(|e| format!("Key release error: {e}"))?;
        if press_enter_after {
            thread::sleep(Duration::from_millis(55));
            let _ = enigo.key(Key::Return, Direction::Click);
        }
    }

    #[cfg(target_os = "linux")]
    {
        if is_linux_wayland() && command_exists("wtype") {
            let _ = Command::new("wtype")
                .args(["-M", "ctrl", "-k", "v", "-m", "ctrl"])
                .status();
        } else if command_exists("xdotool") {
            let _ = Command::new("xdotool")
                .args(["key", "--clearmodifiers", "ctrl+v"])
                .status();
        } else {
            let mut enigo = Enigo::new(&Settings::default())
                .map_err(|e| format!("Keyboard simulation error: {e}"))?;
            let _ = enigo.key(Key::Control, Direction::Press);
            let _ = enigo.key(Key::Unicode('v'), Direction::Click);
            let _ = enigo.key(Key::Control, Direction::Release);
        }
        if press_enter_after {
            thread::sleep(Duration::from_millis(55));
            if command_exists("xdotool") && !is_linux_wayland() {
                let _ = Command::new("xdotool")
                    .args(["key", "--clearmodifiers", "Return"])
                    .status();
            } else if let Ok(mut enigo) = Enigo::new(&Settings::default()) {
                let _ = enigo.key(Key::Return, Direction::Click);
            }
        }
    }

    // Restore original clipboard once target app finishes reading paste
    if let Some(prev) = previous_text {
        let inserted = text.to_string();
        thread::sleep(Duration::from_millis(220));
        if let Ok(mut cb) = Clipboard::new() {
            if cb.get_text().ok().as_deref() == Some(inserted.as_str()) {
                let _ = cb.set_text(prev);
            }
        }
    }

    Ok(PasteOutcome::Pasted)
}

/// Presses Enter in the currently focused app (for standalone "Send now" / "সেন্ড নাও" voice command).
pub fn press_enter_only() -> Result<PasteOutcome, String> {
    let _guard = typing_lock().lock().unwrap();
    if !is_accessibility_trusted() {
        return Ok(PasteOutcome::CopiedNeedsAccessibility);
    }

    #[cfg(target_os = "macos")]
    {
        post_macos_key(macos_ffi::K_VK_RETURN, 0)?;
    }

    #[cfg(target_os = "windows")]
    {
        let mut enigo = Enigo::new(&Settings::default())
            .map_err(|e| format!("Keyboard simulation error: {e}"))?;
        enigo
            .key(Key::Return, Direction::Click)
            .map_err(|e| format!("Enter press error: {e}"))?;
    }

    #[cfg(target_os = "linux")]
    {
        if is_linux_wayland() && command_exists("wtype") {
            let _ = Command::new("wtype").args(["-k", "Return"]).status();
        } else if command_exists("xdotool") {
            let _ = Command::new("xdotool")
                .args(["key", "--clearmodifiers", "Return"])
                .status();
        } else if let Ok(mut enigo) = Enigo::new(&Settings::default()) {
            let _ = enigo.key(Key::Return, Direction::Click);
        }
    }

    Ok(PasteOutcome::Pasted)
}

/// Triggers Undo (Cmd+Z on macOS, Ctrl+Z on Windows/Linux) for "Undo last" / "মুছে ফেলো" voice command.
pub fn trigger_undo() -> Result<PasteOutcome, String> {
    let _guard = typing_lock().lock().unwrap();
    if !is_accessibility_trusted() {
        return Ok(PasteOutcome::CopiedNeedsAccessibility);
    }

    #[cfg(target_os = "macos")]
    {
        post_macos_key(
            macos_ffi::K_VK_ANSI_Z,
            macos_ffi::K_CG_EVENT_FLAG_MASK_COMMAND,
        )?;
    }

    #[cfg(target_os = "windows")]
    {
        let mut enigo = Enigo::new(&Settings::default())
            .map_err(|e| format!("Keyboard simulation error: {e}"))?;
        let _ = enigo.key(Key::Control, Direction::Press);
        let _ = enigo.key(Key::Unicode('z'), Direction::Click);
        let _ = enigo.key(Key::Control, Direction::Release);
    }

    #[cfg(target_os = "linux")]
    {
        if is_linux_wayland() && command_exists("wtype") {
            let _ = Command::new("wtype")
                .args(["-M", "ctrl", "-k", "z", "-m", "ctrl"])
                .status();
        } else if command_exists("xdotool") {
            let _ = Command::new("xdotool")
                .args(["key", "--clearmodifiers", "ctrl+z"])
                .status();
        } else if let Ok(mut enigo) = Enigo::new(&Settings::default()) {
            let _ = enigo.key(Key::Control, Direction::Press);
            let _ = enigo.key(Key::Unicode('z'), Direction::Click);
            let _ = enigo.key(Key::Control, Direction::Release);
        }
    }

    Ok(PasteOutcome::Pasted)
}

/// Plays a subtle system audio chime (zero bundled audio assets!).
pub fn play_sound_cue(kind: &str) {
    #[cfg(target_os = "macos")]
    {
        let sound_file = match kind {
            "start" => "/System/Library/Sounds/Tink.aiff",
            "stop" => "/System/Library/Sounds/Pop.aiff",
            "error" => "/System/Library/Sounds/Basso.aiff",
            _ => "/System/Library/Sounds/Glass.aiff",
        };
        let _ = Command::new("afplay").arg(sound_file).spawn();
    }

    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x08000000;
        let freq = match kind {
            "start" => "880,60",
            "stop" => "660,60",
            "error" => "300,120",
            _ => "1040,50",
        };
        let _ = Command::new("powershell")
            .creation_flags(CREATE_NO_WINDOW)
            .args(["-NoProfile", "-Command", &format!("[console]::beep({freq})")])
            .spawn();
    }

    #[cfg(target_os = "linux")]
    {
        let _ = kind;
    }
}
