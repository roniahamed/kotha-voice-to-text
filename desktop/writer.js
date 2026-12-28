// Turns finished phrases into text to type, without ever deleting. This app cannot see what is in
// front of the cursor, so the last sentence mark is held back until it is certain.
// shortcut: it assumes the cursor has not moved since the last phrase, until apps can be asked for the text before it.
export function createWriter(compose) {
  let before = '';
  let held = '';
  return {
    phrase(text, lang) {
      const next = compose({ text, lang, before: held || before, added: held, prose: true });
      const body = next.mark ? next.text.slice(0, -next.mark.length) : next.text;
      const out = (next.replace ? '' : held) + body;
      held = next.mark;
      before = out.at(-1) ?? before;
      return out;
    },
    /** The mark held back, once the speaker has paused or stopped. */
    rest() {
      const out = held;
      before = held || before;
      held = '';
      return out;
    },
  };
}
