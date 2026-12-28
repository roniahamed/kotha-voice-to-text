"""Presses the paste keys on Wayland, where only the desktop itself may let one app type into another.

It asks through the desktop's remote desktop portal, which shows the user a question the first time.
In: the token of an earlier yes, or an empty line, then one line for each paste.
Out: "ready" with a new token, or nothing if the desktop has no such portal or the user said no.
"""
import sys
from gi.repository import Gio, GLib

PORTAL = "org.freedesktop.portal"
SHIFT, INSERT = 42, 110  # Shift+Insert pastes in terminals too, and with any keyboard layout.
KEYBOARD = 1
UNTIL_REVOKED = 2

bus = Gio.bus_get_sync(Gio.BusType.SESSION)
portal = Gio.DBusProxy.new_sync(bus, 0, None, f"{PORTAL}.Desktop", "/org/freedesktop/portal/desktop", f"{PORTAL}.RemoteDesktop")
calls = 0


def ask(method, signature, *args, **options):
    """Calls a portal method and waits for the answer, which comes as a signal."""
    global calls
    calls += 1
    token = f"kotha{calls}"
    sender = bus.get_unique_name()[1:].replace(".", "_")
    loop = GLib.MainLoop()
    answer = []

    def on_response(_bus, _sender, _path, _interface, _signal, parameters):
        answer.extend(parameters.unpack())
        loop.quit()

    signal = bus.signal_subscribe(None, f"{PORTAL}.Request", "Response", f"/org/freedesktop/portal/desktop/request/{sender}/{token}", None, 0, on_response)
    options["handle_token"] = GLib.Variant("s", token)
    portal.call_sync(method, GLib.Variant(signature, (*args, options)), 0, -1)
    loop.run()
    bus.signal_unsubscribe(signal)
    code, results = answer
    if code:
        sys.exit()
    return results


def press(session, *keys):
    for code, state in [(key, 1) for key in keys] + [(key, 0) for key in reversed(keys)]:
        portal.call_sync("NotifyKeyboardKeycode", GLib.Variant("(oa{sv}iu)", (session, {}, code, state)), 0, -1)


earlier = sys.stdin.readline().strip()
session = ask("CreateSession", "(a{sv})", session_handle_token=GLib.Variant("s", "kotha"))["session_handle"]
remember = {"restore_token": GLib.Variant("s", earlier)} if earlier else {}
ask("SelectDevices", "(oa{sv})", session, types=GLib.Variant("u", KEYBOARD), persist_mode=GLib.Variant("u", UNTIL_REVOKED), **remember)
results = ask("Start", "(osa{sv})", session, "")
print("ready", results.get("restore_token", ""), flush=True)
for _line in sys.stdin:
    press(session, SHIFT, INSERT)
