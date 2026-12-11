# Question backlog — gamedealwave.online

Lane: game deals (consoles, games & editions, gift cards & wallet funds, console storage, controllers).
Not in this lane: headsets, mice, keyboards, monitors, chairs, capture cards (those belong to gamebeat.online),
household/kitchen/toys (SalimChoice), clothing (FitShot).

Rule (playbook Phase 5): one question = one page. Before writing, check this list and `/guides/` + `/picks/`
for an existing page on the same question; update that page instead of creating a duplicate.
Source of new rows: Search Console queries with impressions but no dedicated page (start after +14 days of data),
"People also ask" boxes seen during the per-post SERP research, and reader email.

Status: `live` (public page returns 200), `queued` (next up), `idea`, `held` (manuscript prepared, not published).
Live statuses checked 2026-10-20 (HTTP 200 on each URL). Type shows page type and category.

| Question | Basis | Type | Status | URL |
|---|---|---|---|---|
| Will this M.2 SSD work in my PS5? | playstation.com (facts checked 2026-10-15) | guide · storage | live | https://gamedealwave.online/guides/ps5-m2-ssd-checklist/ |
| Expansion card or USB drive for Xbox Series X\|S? | support.xbox.com (facts checked 2026-10-15) | guide · storage | live | https://gamedealwave.online/guides/xbox-series-storage-checklist/ |
| Which microSD card works in Switch vs Switch 2? | en-americas-support.nintendo.com (facts checked 2026-10-15) | guide · storage | live | https://gamedealwave.online/guides/switch-microsd-card-checklist/ |
| PS5 disc or digital edition: which should I buy? | playstation.com, direct.playstation.com (facts checked 2026-10-15) | guide · consoles | live | https://gamedealwave.online/guides/ps5-disc-vs-digital-checklist/ |
| Standard, deluxe or collector's edition: what is actually in the box? | nintendo.com support, playstation.com, support.xbox.com (facts checked 2026-10-15) | guide · games | live | https://gamedealwave.online/guides/game-editions-checklist/ |
| Will this gift card work in my account's region? | support.xbox.com, store.playstation.com, consumer.ftc.gov (facts checked 2026-10-15) | guide · gift-cards | live | https://gamedealwave.online/guides/gift-card-region-checklist/ |
| How do I spot a gaming gift card scam? | consumer.ftc.gov, reportfraud.ftc.gov, support.xbox.com (facts checked 2026-10-15) | guide · gift-cards | live | https://gamedealwave.online/guides/gift-card-scam-checklist/ |
| Will this controller work with my console? | playstation.com, nintendo.com support (facts checked 2026-10-15) | guide · controllers | live | https://gamedealwave.online/guides/controller-compatibility-checklist/ |
| Will the Xbox Wireless Controller work with my devices? | xbox.com product page; exact listing check in `ops/link-checks/` | pick · controllers | live | https://gamedealwave.online/picks/xbox-wireless-controller-checklist/ |
| What does a console bundle include, and is the game a code? | Consoles category is live; needs platform-holder/retailer source before writing | guide · consoles | queued | |
| Refurbished vs renewed vs used console: what do the labels mean? | Needs platform-holder/retailer label definitions before writing | guide · consoles | queued | |
| Does a PS4 game upgrade to PS5 for free? | Needs platform-holder source before writing | guide · games | queued | |
| What is a Switch 2 game-key card and does it need a download? | Extends the live game-editions guide; avoid duplicating its game-key section | guide · games | queued | |
| Game Pass, PS Plus, Nintendo Switch Online: which tier covers what? | Needs platform-holder sources | guide · gift-cards | idea | |
| Can I stack wallet funds and is there a balance cap? | Needs platform-holder sources | guide · gift-cards | idea | |
| Which PS5 SSD heatsinks fit under the slot cover? | Samsung/WD official pages returned 404/empty in the last research session (`ops/queue/ready.json`); no exact-variant facts yet | pick · storage | idea | |
| What charging dock fits a DualSense Edge? | Needs maker/official sources | pick · controllers | idea | |
| Which external USB drive is enough for PS4 games on PS5? | Needs platform-holder source | pick · storage | idea | |
| How do I fix or avoid Joy-Con stick drift? | Needs platform-holder source | guide · controllers | idea | |
| Should I buy the DualSense Edge? | playstation.com product page; manuscript in `ops/queue/`; held 2026-10-20 (no new US Sony listing on amazon.com) | pick · controllers | held | |

Picks (hourly commerce posts) are written only from `ops/POSTING-RULES.md` and need a checked product link.

## Refresh and merge policy
- Mark a live page `refresh-needed` when its source facts change or its impressions drop by 30% or more between measurement windows.
- Change `updated` / dateModified only when the page content actually changes.
- Two pages answering the same question: keep the stronger one, 301 the other to it and keep the canonical on the survivor. Use 410 only as a last resort.

| dualsense-edge-buying-checklist | pick | queued | PlayStation DualSense Edge Wireless Controller; Amazon exact US variant verified 2026-11-15 |

| ultimate-2c-bluetooth-switch-variant-check | pick | Ultimate 2C Bluetooth Switch variant | queued | 2026-11-16 13:00 KST; full rehearsal passed, 27 pages / 3 posts |

| ultimate2-wireless-purple-xbox-layout-platform-check | pick | queued | Does the Xbox-style button layout on the Purple 8BitDo Ultimate 2 Wireless mean it works on an Xbox console? | 2026-11-27 SHOP13:00, own diagram, not published |

| ultimate2c-wireless-mint-windows-bluetooth-check | pick | queued | Ultimate 2C Wireless: Is Bluetooth the Windows Mode? | 2026-11-27 SHOP19:20; owned diagram; publication pending |

| gamesir-g7se-white-wired-back-button-lock-check | pick | queued | GameSir G7 SE: Does a Detachable Cable Mean Wireless? | SHOP 2026-11-28 13:00; inspected own diagram; exact native ASIN; not published |

| gamesir-cyclone-2-black-xbox-playstation-switch-2-support-check | pick | queued | GameSir Cyclone 2: Which Consoles Does It Work With? | SHOP 2026-11-28 19:20; inspected own diagram; exact native ASIN; not published |

| ultimate-bluetooth-windows-receiver-not-bluetooth-check | pick | queued | Ultimate Bluetooth: Is Every Mode for Windows Gaming? | SHOP 2026-11-29 13:00; inspected own diagram; exact native ASIN; not published |

| dualsense-charging-station-edge-two-controllers-check | pick | queued | DualSense Charging Station: Does It Charge the Edge? | SHOP 2026-11-30 19:20; inspected own diagram; exact native ASIN; not published |

| ps5-media-remote-tv-ir-volume-battery-check | pick | queued | PS5 Media Remote: Does It Control TV Power and Volume? | SHOP 2026-12-01 13:00 (owner gemini); inspected own diagram; exact native ASIN B08FC5R4KV; buy-now; dry-run passed |

| sandisk-256gb-switch-microsdxc-switch2-compat-check | pick | queued | SanDisk 256GB Switch microSDXC: Does It Fit Switch 2? | SHOP 2026-12-01 13:00 (owner gemini); inspected own diagram; exact native ASIN B07QD6R5L7; buy-now; dry-run passed |

| xbox-rechargeable-battery-usbc-controller-compat-check | pick | queued | Xbox Rechargeable Battery + USB-C: Which Pads Fit It? | SHOP 2026-12-01 19:20 (owner gemini); inspected own diagram; exact native ASIN B08DFB4889; buy-now; dry-run passed |

| hori-split-pad-pro-daemon-x-machina-handheld-limits-check | pick | queued | HORI Split Pad Pro: Wireless Play or Handheld Rail Only? | SHOP 2026-12-02 13:00 (owner gemini); inspected own diagram; exact native ASIN B07T5QKKVP; core; dry-run passed |

| powera-dual-charging-station-xbox-white-doors-elite-check | pick | queued | PowerA Dual Charging Station Xbox: Doors and Elite 2 Fit? | SHOP 2026-12-02 13:00 (owner gemini); inspected own diagram; exact native ASIN B08J8992SD; core; dry-run passed |

| nyko-charge-base-xbox-series-x-s-one-battery-packs-check | pick | queued | Nyko Charge Base for Xbox: What Comes With the Dock? | SHOP 2026-12-03 13:00 (owner claude, takeover claude_from_gemini); own diagram; exact native ASIN B08N9KYV71; buy-now; dry-run passed |

| powera-joy-con-charging-dock-switch-pro-controller-limit-check | pick | queued | PowerA Joy-Con Dock: Does It Charge a Pro Controller? | SHOP 2026-12-05 13:00 (owner claude); own diagram; exact native ASIN B01MR6JD1M; buy-now; dry-run passed |
| 8bitdo-ultimate-2c-wired-windows-android-not-console-check | pick | queued | 8BitDo Ultimate 2C Wired: Which Devices Does It Support? | SHOP 2026-12-07 19:20 (owner claude); own diagram; exact native ASIN B0D72WYT8Z; buy-now |
| 8bitdo-lite-se-limited-mobility-switch-apple-android-check | pick | queued | 8BitDo Lite SE Gamepad: Who Is It Built For and Fit For? | SHOP 2026-12-07 19:20 (owner claude); own diagram; exact native ASIN B0B4D3LC21; considered |
| 8bitdo-pro-3-gray-switch-pc-apple-connection-check | pick | queued | 8BitDo Pro 3 Controller: Which Connection Works Where? | SHOP 2026-12-08 13:00 (owner claude); own diagram; exact native ASIN B0FFGJ3TWP; core |
| 8bitdo-micro-pocket-controller-switch-android-keyboard-mode-check | pick | queued | 8BitDo Micro Gamepad: What Works Beyond Switch Play? | SHOP 2026-12-08 13:00 (owner claude); own diagram; exact native ASIN B0CDG5HCCH; buy-now |
| 8bitdo-usb-wireless-adapter-2-bluetooth-only-check | pick | queued | 8BitDo USB Wireless Adapter 2: Will Your Pad Work With It? | SHOP 2026-12-09 13:00 (owner claude); own diagram; exact native ASIN B0B9FZCXSV; buy-now |
| 8bitdo-arcade-controller-xbox-leverless-size-check | pick | queued | 8BitDo Arcade Controller for Xbox: Is Leverless for You? | SHOP 2026-12-09 13:00 (owner claude); own diagram; exact native ASIN B0F7RMB4RH; core |
| 8bitdo-ultimate-mini-wired-xbox-small-hands-check | pick | queued | 8BitDo Ultimate Mini for Xbox: Right for Smaller Hands? | SHOP 2026-12-10 13:00 (owner claude); own diagram; exact native ASIN B0DNQ9FXJW; buy-now |
| 8bitdo-charging-dock-xbox-wireless-controller-battery-check | pick | queued | 8BitDo Xbox Charging Dock: Will It Fit Your Controller? | SHOP 2026-12-10 13:00 (owner claude); own diagram; exact native ASIN B0D5LPJ2NN; buy-now |
| 8bitdo-zero-2-keychain-controller-two-handed-size-check | pick | queued | 8BitDo Zero 2 Keychain Controller: What Can It Play? | SHOP 2026-12-10 19:20 (owner claude); own diagram; ASIN B081HML6MP; buy-now |
| 8bitdo-ultimate-mobile-controller-phone-length-android-check | pick | queued | 8BitDo Mobile Controller: Will Your Android Phone Fit? | SHOP 2026-12-10 19:20 (owner claude); own diagram; ASIN B0DK37CSHP; core |
| 8bitdo-arcade-stick-switch-windows-size-weight-check | pick | queued | 8BitDo Arcade Stick for Switch: Will It Fit Your Lap? | SHOP 2026-12-11 13:00 (owner claude); own diagram; ASIN B08GJC5WSS; core |
| 8bitdo-lite-2-turquoise-switch-android-apple-check | pick | queued | 8BitDo Lite 2: Small Enough for Your Hands and Games? | SHOP 2026-12-11 13:00 (owner claude); own diagram; ASIN B0B3DH1Z4P; buy-now |
