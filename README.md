# Video-Prop — Semi-D Taman Seri Pagi, Alor Setar

Four short vertical edits (1080×1920, 30 fps) cut from one property-tour take, made with
[HyperFrames](https://hyperframes.heygen.com). Each one opens on a different hook.

| Project | Hook (first second) | Length |
|---|---|---|
| `footage-1-rare/` | “Dekat Alor Setar pun takkan jumpa lah semi-D macam ni.” | 60.1 s |
| `footage-2-loteng/` | “Bila buat loteng, akan jadi lima bilik.” (4 → 5 flip) | 44.7 s |
| `footage-3-lokasi/` | “Semi-D, empat bilik, dua tandas… Taman Seri Pagi, Alor Setar.” | 49.9 s |
| `footage-4-loan/` | “Loan LPPSA boleh, loan bank boleh. Peniaga pun boleh.” | 39.7 s |

The full transcript, what was cut and why, and every cut of every edit are in
[`transcript/TRANSCRIPT.md`](transcript/TRANSCRIPT.md).

## How it is built

- **Edit**: each project's `index.html` plays the source as a sequence of `<video>` clips
  (`data-media-start` = source in-point). Cut points were snapped to the quietest 10 ms within
  ±0.15 s of the word boundary, and every edit was re-transcribed to confirm no word is clipped.
  Alternate clips get a 7 % punch-in to hide jump cuts (never on the close talking shots).
- **Cards**: one scene per card in `compositions/`. Dark slab with a gold edge that flips in on
  a 3D hinge (CSS 3D, GSAP); the icon tile sits forward in Z for parallax. The spec card has a
  small Three.js semi-D model and the location card a Three.js pin (`assets/lib/hf3d.js`).
- **Placement**: all cards live in the band y = 300–640 px (sky / ceiling), clear of the
  presenter and inside the TikTok + Instagram Reels safe zone (x 120–888, y 288–1248).
- **Sound**: the take's own voice, plus a few effects with a cause on screen: a whoosh when a
  card arrives (two takes alternating), a pop for each chip / checklist row, one bass impact
  on the 4 → 5 flip, a ping / sparkle on the “Tekan link di bio” pill.
- **Colour**: the iPhone source is HLG HDR; it is tone-mapped once (Hable) to SDR BT.709 so it
  looks right in TikTok / IG.

## Rebuild / render

```bash
npm install                       # hyperframes CLI, gsap, three
# media/source.mp4 must exist (SDR 1080×1920 30 fps, keyframe every 1 s) — not committed
python3 tools/build.py            # regenerates the four projects from tools/edl.json + the plan in build.py
cd footage-1-rare && npx hyperframes check && npx hyperframes render -q high -o ../renders/footage-1-rare.mp4
```

Sound effects: HyperFrames bundled library (see `*/assets/sfx/CREDITS.md`).
