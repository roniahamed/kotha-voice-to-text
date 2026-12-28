# Help improve Kotha

Everyone is welcome, and you do not have to be a programmer. বাংলায় লিখলেও চলবে।

## Without code

- **Something is wrong, or you have an idea?** [Open an issue](https://github.com/roniahamed/kotha-voice-to-text/issues). Tell us what you said, what Kotha typed, and what you expected.
- **An English word came out in Bangla letters?** Send the word in an issue, or add it yourself as below.

## Send a change

1. Fork the repository and make a branch.
2. Make one change. Small changes are checked sooner.
3. Run the tests. The [README](README.md#develop) has the commands.
4. Open a pull request and say what is better now, with an example sentence or a picture.

The tests run by themselves on your pull request, on Mac, Windows and Linux. We read the change, and once it is merged it reaches everyone in the next version. The desktop app fetches that by itself.

## Good places to start

| You want to | Change |
| --- | --- |
| Add an English word | [`extension/english-words.js`](extension/english-words.js) |
| Fix a punctuation mark in your language | [`extension/writing.js`](extension/writing.js), with your sentence in the tests |
| Correct a text on the website | [`site/page.js`](site/page.js). Each text is there in English and Bangla |
| Improve typing on your system | `desktop/type.*` |

## Two rules

- **Never test with the real speech service.** The tests use a fake one (`test/fake-engine.mjs`), because the real one sends the sound of your room to Google.
- **Kotha stays private.** We do not accept accounts, tracking, advertising, or code that sends words anywhere.

Your contribution is published under the [MIT licence](LICENSE), like the rest of Kotha.

## Make a release

For maintainers. Set the new version in `extension/manifest.json`, `package.json` and `desktop/package.json`, describe it at the top of `site/releases.js`, and push a tag such as `v1.5.0`. [GitHub Actions](.github/workflows/desktop.yml) builds the installers and publishes them, and the installed apps update themselves.
