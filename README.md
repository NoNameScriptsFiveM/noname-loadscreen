<div align="center">

<img src="https://nonamescripts.com/loadscreen-tebex-2000.png" alt="NoName Loading Screen for FiveM" width="100%">

# NoName Loading Screen — free FiveM loading screen

**A modern, animated and fully configurable loading screen for your FiveM server.**<br>
Video background · music player · real loading progress · English & French

![FiveM](https://img.shields.io/badge/FiveM-ready-65a1ff?style=flat-square)
![ESX](https://img.shields.io/badge/ESX-compatible-65a1ff?style=flat-square)
![QBCore](https://img.shields.io/badge/QBCore-compatible-65a1ff?style=flat-square)
![Standalone](https://img.shields.io/badge/Standalone-yes-65a1ff?style=flat-square)
![Price](https://img.shields.io/badge/price-free-2ea043?style=flat-square)

[🎬 Live preview](https://nonamescripts.com/scripts/loading-screen) · [🛒 More scripts](https://nonamescripts.com) · [💬 Discord](https://discord.gg/STDkcZeuqT)

</div>

---

## ✨ Features

- 🎥 **Video background** (WebM) with an animated fallback if the video is missing
- 🎵 **Music player** — play/pause, previous/next, volume, mute, shuffle
- 📊 **Real loading progress** — shows each FiveM loading stage
- 👋 **Player welcome** with their name and the player count
- 💡 **Rotating tips** at the bottom of the screen
- 🎬 **Cinema mode** — press `H` to hide the interface
- 🌐 **English & French** included, easy to add more
- 🔗 **Social links** (Discord, TikTok, website…)
- 🎨 One main color to match your server's style
- ⚡ Works with **ESX, QBCore and Standalone** — closes itself automatically, or from your multicharacter script

## 📦 Installation

1. Download **`noname-loadscreen.zip`** from the [latest release](https://github.com/NoNameScriptsFiveM/noname-loadscreen/releases/latest), extract it and put the `noname-loadscreen` folder in your `resources`. (Using **Code → Download ZIP** instead? Rename the folder to `noname-loadscreen`.)
2. Remove or stop your old loading screen (only one `loadscreen` resource can run at a time).
3. Put your video in `html/media/background.webm` and your music in `html/music/` (see the `README.txt` in each folder).
4. Edit `html/config.js`: language, server name, badge, color, music, tips, Discord link.
5. Add this line to your `server.cfg`:
   ```cfg
   ensure noname-loadscreen
   ```

> **Note:** FiveM can't play H.264 `.mp4` videos in the loading screen. Convert your video to WebM (VP9):
> ```bash
> ffmpeg -i my_video.mp4 -c:v libvpx-vp9 -b:v 2.5M -an -vf "scale=1920:-2" -row-mt 1 background.webm
> ```

## ⚙️ Closing the loading screen

`Config.AutoShutdown = 'auto'` (in `config.lua`) works out of the box:

- with a multicharacter script (`esx_multicharacter`, `qb-multicharacter`, `qbx_multicharacter`, `noname-multichar`…), that script closes the loading screen when character selection opens;
- without one, the loading screen closes itself as soon as the session is ready.

Any script can also close it with a fade:

```lua
exports['noname-loadscreen']:Shutdown()
```

## ⌨️ Shortcuts

| Key | Action |
|---|---|
| `Space` | Play / pause |
| `←` / `→` | Previous / next track |
| `↑` / `↓` | Volume |
| `M` | Mute |
| `H` | Hide the interface (cinema mode) |

## 👀 Preview without FiveM

Open `html/index.html` in Chrome: the loading progress is simulated so you can see the result right away.

---

<div align="center">

### Like it? Check out our premium scripts

[**WeaponCraft**](https://nonamescripts.com/scripts/weaponcraft) · [**Gear**](https://nonamescripts.com/scripts/gear) · [**Posters**](https://nonamescripts.com/scripts/posters) · [**Phone**](https://nonamescripts.com/scripts/phone) · [**Multichar**](https://nonamescripts.com/scripts/multichar) · [**Clothing**](https://nonamescripts.com/scripts/clothing)

⭐ If this helped your server, leave a star — it really helps!

Made by [**NoName Scripts**](https://nonamescripts.com)

</div>
