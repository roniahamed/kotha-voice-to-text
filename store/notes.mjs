// Prints the notes of a version for its GitHub release: node store/notes.mjs 1.5.0
import { RELEASES } from '../site/releases.js';

const release = RELEASES.find(({ version }) => version === process.argv[2]);
if (!release) throw new Error(`site/releases.js has no version ${process.argv[2]}`);
const SITE = 'https://kotha.softnove.com';
const FILES = `https://github.com/roniahamed/kotha-voice-to-text/releases/download/v${release.version}`;

console.log(`<p align="center"><a href="${SITE}"><img src="https://raw.githubusercontent.com/roniahamed/kotha-voice-to-text/v${release.version}/store/banner.png" alt="Kotha. Say it, and it’s written." width="100%"></a></p>

# ${release.title[0]}

${release.items.map(([name, text]) => `### ${name[0]}\n${text[0]}`).join('\n\n')}

## Download

| Where you want to type | Get it |
| --- | --- |
| **Windows** 10 and 11, in every program | [**Kotha-windows.exe**](${FILES}/Kotha-windows.exe) |
| **Mac** with an Apple chip (M1 or later) | [**Kotha-mac-arm64.dmg**](${FILES}/Kotha-mac-arm64.dmg) |
| **Mac** with an Intel chip | [**Kotha-mac-x64.dmg**](${FILES}/Kotha-mac-x64.dmg) |
| **Linux**: Ubuntu, Debian, Mint | [**Kotha-linux.deb**](${FILES}/Kotha-linux.deb) |
| **Chrome** only, as an extension | [**kotha.zip**](${FILES}/kotha.zip) |

[How to install it](${SITE}/#install) &nbsp;·&nbsp; [All versions](${SITE}/releases) &nbsp;·&nbsp; [Report a problem](https://github.com/roniahamed/kotha-voice-to-text/issues)

<sub>The other files below are used by the app to update itself.</sub>`);
