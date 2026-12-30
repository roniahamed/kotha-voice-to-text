// Stands in for the browser's speech recognition in the tests: engine.hear('words') instead of a microphone.
export const FAKE_ENGINE = `
globalThis.webkitSpeechRecognition = class {
  constructor() { globalThis.engine = this; this.starts = 0; this.results = []; }
  start() { this.starts++; this.results = []; this.running = true; setTimeout(() => this.onstart()); }
  stop() { setTimeout(() => this.finish()); }
  abort() { this.running = false; setTimeout(() => this.onend()); }
  finish(error) { if (error) this.onerror({ error }); this.running = false; this.onend(); }
  hear(transcript, isFinal = true) {
    const result = Object.assign([{ transcript }], { isFinal });
    if (this.results.at(-1)?.isFinal === false) this.results.pop();
    this.results.push(result);
    this.onresult({ results: this.results, resultIndex: this.results.length - 1 });
  }
};`;
