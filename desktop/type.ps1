# Reads base64 lines and types them into the app in front.
# The letters are sent as Unicode, so Avro and Bijoy leave them alone.
Add-Type @'
using System;
using System.Runtime.InteropServices;
public static class Kotha {
  [StructLayout(LayoutKind.Sequential)] struct Key { public ushort Code, Letter; public uint Flags, Time; public IntPtr Extra; }
  // Windows expects room for a mouse event, which is 8 bytes longer.
  [StructLayout(LayoutKind.Sequential)] struct Input { public uint Type; public Key Key; public uint Pad1, Pad2; }
  [DllImport("user32.dll")] static extern uint SendInput(uint count, Input[] inputs, int size);
  public static void Type(string text) {
    var inputs = new Input[text.Length * 2];
    for (int i = 0; i < inputs.Length; i++) {
      inputs[i].Type = 1;
      inputs[i].Key.Letter = text[i / 2];
      inputs[i].Key.Flags = i % 2 == 0 ? 4u : 6u;
    }
    SendInput((uint)inputs.Length, inputs, Marshal.SizeOf(typeof(Input)));
  }
}
'@
while ($null -ne ($line = [Console]::In.ReadLine())) {
  [Kotha]::Type([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($line)))
}
