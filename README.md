# Rift Tactics

Free, open-source turn-based grid tactics game built with vanilla HTML, CSS, JavaScript, procedural Web Audio, and peer-to-peer WebRTC multiplayer — installable as an offline-ready **Progressive Web App (PWA)**.

**Play live:** https://rift-tactics.vercel.app

## Features

- **2-Mech Solo Campaign (5 Sectors):** Command **Vanguard** (5 HP) and **Striker** (4 HP) across 5 handcrafted maps featuring Rift Pits, Basalt Pillars, Blast Mines, Shield Relays, and the **Rift Warden** boss. Includes **Standard** and **Hardcore (+1 HP)** modes.
- **Online PvP (WebRTC / PeerJS):** Play friends on separate devices with shareable 6-character room codes and invite links — supports **`1v1`**, **`1v2`**, **`2v2`**, **`2v3`**, **`3v3`**, **`4v4`**, and **`5v5`** (with host **SWAP SIDES** for asymmetric matches).
- **21 Tactical Cards:**
  - *Attack (10):* Shove, Rail Push, Grapple, Shockwave, Arc Bolt, Tremor, Ram Charge, Airstrike, Orbital, Barrage
  - *Defense & Support (6):* Aegis, Bastion, Nanorepair, Counter, Dome Field, Overclock
  - *Mobility & Utility (5):* Dash, Vault, Blink, Swap, Rally
- **Mobile, iPad & Desktop Friendly:** Two-tap preview & confirm on touch screens, safe-area support, phone thumb-zone layout with swipeable cards, and tuned iPad portrait & landscape grids.
- **Installable App (PWA):** Includes a web manifest, offline-caching Service Worker (`sw.js`), custom PNG icons, and an in-app install guide for iOS/iPadOS, Android, Windows, and macOS.
- **Save & Load Profiles:** Local browser email profiles with run saving, loading, and career stats.
- **Zero Dependencies:** Pure client-side HTML/CSS/JS + Web Audio API (plus free public PeerJS CDN for online signaling and Google Fonts with system fallbacks).

## Controls

| Action | Desktop | Mobile / iPad |
| --- | --- | --- |
| Select Card | `1`–`5` or click | Tap card |
| Target / Confirm | Hover preview, click | First tap previews, second tap fires |
| Switch Mech | `Tab` or click mech | Tap mech or HUD pill |
| Free Step | Click adjacent tile | Tap adjacent tile |
| Undo / End Turn | `Z` / `E` or `Space` | `UNDO` / `END TURN` buttons |
| Guide / Mute / Reset | `?` / `M` / `R` | Top-bar icon buttons |

## Run Locally

Serve the folder with any static HTTP server (required for Service Worker & PWA features):

```bash
npx serve .
```

To regenerate the PNG app icons with zero external dependencies (Node.js required):

```bash
node build-icons.js
```

## Free / Open-Source Stack

- **Hosting:** Works on free tiers of Vercel, GitHub Pages, Cloudflare Pages, or Netlify.
- **Multiplayer Signaling:** Uses the free public PeerJS cloud server; can be pointed at a self-hosted open-source `peerjs-server`.
- **Fonts:** Free Google Fonts (`Chakra Petch`, `Inter`, `JetBrains Mono`) with system font fallbacks for offline play.

## License

Released under the [MIT License](LICENSE).
