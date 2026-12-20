# App captures, 2026-12-20

Real screens of the running app for the home page and `/download-app`. Nothing is mocked up, edited or retouched; the site shows each one whole.

| | |
|---|---|
| Device | Android emulator, AVD `pixel`, Android 15 (API 35), 1080×2400 |
| App | Dev client, runtime 1448.6.38, JS from `open-arabic` `main` at `93ba66f92` (1448.7.8). Not a store build |
| Account | Signed out. No account was created or used, so Practice and voice review could not be recaptured: those two screens on the site are still the 2026-08 and 2026-10 captures |
| Status bar | Android's demo mode: 9:41, full Wi-Fi and battery, no notifications |
| Capture | `adb exec-out screencap -p`, driven with Argent. Full resolution, unprocessed |

| File | Screen | Text shown |
|---|---|---|
| `01-reader.png` | Reader, top of the text | Ibn al-Qayyim, *ʿUddat al-Ṣābirīn*, "Patience and God's Help" (article 549) |
| `02-word-card.png` | Card after tapping الصَّبْرَ | "the patience", root ص ب ر, two words of the same root |
| `03-player.png` | Reader with the mini player running, 0:10 of 2:40 | Ibn al-Qayyim, *Madārij al-Sālikīn*, "Repentance and Resolve" (article 335) |
| `04-explore.png` | Explore | Continue reading 335 and 549; featured "Five Objectives of Islamic Law" (356) and the edge of "Trusting God's Decree" (421) |

None of these articles is in `src/data/flagged-texts.json`. The header images are the app's stored article images; two show a figure from behind and none shows a face.
