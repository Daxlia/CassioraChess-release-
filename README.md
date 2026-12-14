# CaissoraChess

Free chess app: no ads, no account, works offline. Windows, Linux and Android.
Installers are published in the [Releases](../../releases) of this repository. Each release carries a `SHA256SUMS.txt` to verify the files.

This repository also serves the data the app downloads on demand (and keeps on the device afterwards):

| Folder | Content | Used for |
|---|---|---|
| `caissora_data/puzzles` | 62 partitions of the Lichess puzzle database | puzzles, streamed one partition at a time |
| `caissora_data/index` | puzzle index | fast puzzle search by theme and rating |
| `caissora_data/openings` | Lichess chess-openings | opening names and explorer |
| `locales` | interface translations | language selection |
| `store` | `latest.json` and banner images | "newest theme / newest bot pack" banner |

The app only reads from `main` of this repository over HTTPS. Without a connection it keeps working with what is already downloaded.

## Licences

| Component | Licence |
|---|---|
| CaissoraChess (the app) | GPL-3.0, because it bundles Stockfish and uses shakmaty |
| [Stockfish](https://stockfishchess.org/) 19 (bundled engine) | GPL-3.0 |
| [shakmaty](https://github.com/niklasf/shakmaty) (move generation) | GPL-3.0-or-later |
| [three.js](https://threejs.org/) | MIT |
| [Tauri](https://tauri.app/) | MIT or Apache-2.0 |
| Other Rust crates and npm packages | their own permissive licences, see `Cargo.lock` and `package-lock.json` in the source |
| Piece set "cburnett" (classic theme) | GPL-2.0-or-later |
| Built-in themes (other than classic pieces) | CC0-1.0 |
| Bot avatars of the built-in pack | created for this project, shipped under GPL-3.0 with the app |
| [Lichess puzzle database](https://database.lichess.org/#puzzles) | CC0 |
| [Lichess chess-openings](https://github.com/lichess-org/chess-openings) | CC0 |
| Lichess Broadcast games (Archive section) | CC BY-SA 4.0, attribution and source are stored with each imported game |

Because the installers contain GPL-3.0 software, the corresponding source code is available on request: open an issue in this repository.
Premium themes and bot packs sold on [Ko-fi](https://ko-fi.com/daxlia) are separate files under their own terms and are not part of this repository.
