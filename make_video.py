"""Jana video affiliate pendek (9:16) untuk T-shirt oversized.

Guna: python3 make_video.py
Hasil: output/affiliate_tshirt.mp4 (dengan muzik) dan output/affiliate_tshirt_tanpa_muzik.mp4
Teks boleh diubah dalam senarai SCENES di bawah.
"""
import math
import subprocess
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent
ASSETS = ROOT / "assets"
OUT = ROOT / "output"
OUT.mkdir(exist_ok=True)

W, H, FPS = 1080, 1920, 30
BAND = 400                      # tinggi jalur tajuk di atas
AREA_H = H - BAND               # kawasan gambar
MAROON = (88, 24, 56)
MAROON_DARK = (52, 12, 32)
YELLOW = (255, 212, 0)
WHITE = (255, 255, 255)
INK = (25, 20, 22)
FONT_DIR = "/usr/share/fonts/opentype/inter/"


def font(name, size):
    return ImageFont.truetype(FONT_DIR + f"Inter-{name}.otf", size)


IMG = {k: Image.open(ASSETS / f"{k}.jpg").convert("RGB")
       for k in ("maroon_depan", "maroon_sisi", "putih_depan")}
# tutup logo besar di penjuru kiri atas gambar maroon_depan (latar seragam)
ImageDraw.Draw(IMG["maroon_depan"]).rectangle((80, 90, 250, 195), fill=(236, 237, 239))

# ---------------------------------------------------------------- scenes
# rect = (cx, cy, h) dalam koordinat gambar sumber (1024x1024); a = mula, b = akhir
SCENES = [
    dict(t0=0.0, t1=3.0, kind="photo", img="maroon_depan",
         a=(512, 512, 1024), b=(512, 470, 880),
         tag="BARU", title="T-SHIRT OVERSIZED", sub="Simple tapi nampak mahal"),
    dict(t0=3.0, t1=5.5, kind="photo", img="maroon_sisi",
         a=(490, 512, 1000), b=(505, 490, 900),
         tag="FIT", title="POTONGAN LOOSE", sub="Selesa dipakai seharian"),
    dict(t0=5.5, t1=8.0, kind="photo", img="maroon_depan",
         a=(600, 420, 700), b=(652, 330, 380),
         tag="DETAIL", title="LOGO KEMAS DI DADA", sub="Minimal, gaya clean"),
    dict(t0=8.0, t1=10.5, kind="photo", img="putih_depan",
         a=(480, 512, 1024), b=(492, 475, 900),
         tag="WARNA", title="ADA WARNA PUTIH", sub="Senang match dengan apa saja"),
    dict(t0=10.5, t1=13.0, kind="split",
         tag="PILIHAN", title="2 WARNA", sub="Maroon & Putih"),
    dict(t0=13.0, t1=17.0, kind="cta"),
]
DURATION = SCENES[-1]["t1"]
XFADE = 0.25


def ease_out(t):
    t = min(max(t, 0.0), 1.0)
    return 1 - (1 - t) ** 3


def smooth(t):
    t = min(max(t, 0.0), 1.0)
    return t * t * (3 - 2 * t)


def crop_rect(img, rect, out_w, out_h):
    cx, cy, h = rect
    w = h * out_w / out_h
    sw, sh = img.size
    w = min(w, sw)
    h = w * out_h / out_w
    x0 = min(max(cx - w / 2, 0), sw - w)
    y0 = min(max(cy - h / 2, 0), sh - h)
    return img.resize((out_w, out_h), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h))


def lerp_rect(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


# ---------------------------------------------------------------- text sprites
_sprite_cache = {}


def text_sprite(text, fnt_name, size, fill, max_w=980, shadow=True):
    key = (text, fnt_name, size, fill, max_w, shadow)
    if key in _sprite_cache:
        return _sprite_cache[key]
    f = font(fnt_name, size)
    while f.getlength(text) > max_w and size > 20:
        size -= 4
        f = font(fnt_name, size)
    l, t, r, b = f.getbbox(text)
    pad = 12
    im = Image.new("RGBA", (r - l + pad * 2, b - t + pad * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if shadow:
        d.text((pad - l + 4, pad - t + 5), text, font=f, fill=(0, 0, 0, 110))
    d.text((pad - l, pad - t), text, font=f, fill=fill)
    _sprite_cache[key] = im
    return im


def pill_sprite(text, fnt_name, size, bg, fg, padx=34, pady=18, radius=None):
    key = ("pill", text, fnt_name, size, bg, fg, padx, pady)
    if key in _sprite_cache:
        return _sprite_cache[key]
    f = font(fnt_name, size)
    l, t, r, b = f.getbbox(text)
    tw, th = r - l, b - t
    w, h = tw + padx * 2, th + pady * 2
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=radius or h // 2, fill=bg)
    d.text((padx - l, pady - t), text, font=f, fill=fg)
    _sprite_cache[key] = im
    return im


def paste(canvas, sprite, x, y, alpha=1.0, scale=1.0, anchor="mm"):
    if alpha <= 0:
        return
    s = sprite
    if scale != 1.0:
        s = s.resize((max(1, int(s.width * scale)), max(1, int(s.height * scale))), Image.LANCZOS)
    if alpha < 1:
        s = s.copy()
        s.putalpha(s.getchannel("A").point(lambda v: int(v * alpha)))
    if anchor == "mm":
        x, y = x - s.width // 2, y - s.height // 2
    canvas.alpha_composite(s, (int(x), int(y)))


# ---------------------------------------------------------------- static layers
def make_band():
    band = Image.new("RGBA", (W, BAND))
    arr = np.zeros((BAND, W, 4), np.uint8)
    g = np.linspace(0, 1, BAND)[:, None]
    for i in range(3):
        arr[..., i] = (MAROON_DARK[i] * (1 - g) + MAROON[i] * g).astype(np.uint8)
    arr[..., 3] = 255
    band = Image.fromarray(arr, "RGBA")
    d = ImageDraw.Draw(band)
    d.rectangle((0, BAND - 8, W, BAND), fill=YELLOW)
    return band


BAND_IMG = make_band()


def cart_arrow(d, cx, cy, s, color):
    """Anak panah ke bawah ringkas."""
    d.polygon([(cx - s, cy - s * 0.2), (cx + s, cy - s * 0.2), (cx, cy + s)], fill=color)
    d.rectangle((cx - s * 0.35, cy - s * 1.1, cx + s * 0.35, cy - s * 0.15), fill=color)


def bottom_cta(canvas, t_global):
    pulse = 1 + 0.05 * math.sin(t_global * 2 * math.pi * 2)   # 2 kali / saat (ikut beat)
    sp = pill_sprite("TEKAN BAKUL KUNING", "Black", 46, YELLOW, INK, padx=46, pady=24)
    paste(canvas, sp, W // 2, H - 150, scale=pulse)


# ---------------------------------------------------------------- scene renderers
def draw_band_text(canvas, sc, lt):
    canvas.alpha_composite(BAND_IMG, (0, 0))
    a_tag = ease_out(lt / 0.3)
    a_title = ease_out((lt - 0.08) / 0.35)
    a_sub = ease_out((lt - 0.2) / 0.35)
    tag = pill_sprite(sc["tag"], "Black", 32, YELLOW, INK, padx=24, pady=12, radius=10)
    paste(canvas, tag, W // 2, 95, alpha=a_tag, scale=0.8 + 0.2 * a_tag)
    title = text_sprite(sc["title"], "Black", 96, WHITE)
    paste(canvas, title, W // 2 - 80 * (1 - a_title), 205, alpha=a_title)
    sub = text_sprite(sc["sub"], "SemiBold", 50, (255, 230, 240))
    paste(canvas, sub, W // 2 + 80 * (1 - a_sub), 310, alpha=a_sub)


def render_photo(sc, lt, t_global):
    dur = sc["t1"] - sc["t0"]
    rect = lerp_rect(sc["a"], sc["b"], smooth(lt / dur))
    canvas = Image.new("RGBA", (W, H))
    photo = crop_rect(IMG[sc["img"]], rect, W, AREA_H)
    canvas.paste(photo, (0, BAND))
    draw_band_text(canvas, sc, lt)
    bottom_cta(canvas, t_global)
    return canvas


def render_split(sc, lt, t_global):
    dur = sc["t1"] - sc["t0"]
    p = smooth(lt / dur)
    canvas = Image.new("RGBA", (W, H), (236, 237, 239, 255))
    half = AREA_H // 2
    top = crop_rect(IMG["maroon_depan"], lerp_rect((512, 470, 721), (512, 440, 660), p), W, half)
    bot = crop_rect(IMG["putih_depan"], lerp_rect((480, 440, 721), (488, 470, 660), p), W, half)
    # masuk dari tepi
    off1 = int((1 - ease_out(lt / 0.4)) * W)
    off2 = int((1 - ease_out((lt - 0.1) / 0.4)) * W)
    canvas.paste(top, (-off1, BAND))
    canvas.paste(bot, (off2, BAND + half))
    d = ImageDraw.Draw(canvas)
    d.rectangle((0, BAND + half - 4, W, BAND + half + 4), fill=WHITE)
    a1 = ease_out((lt - 0.35) / 0.3)
    a2 = ease_out((lt - 0.5) / 0.3)
    paste(canvas, pill_sprite("MAROON", "Black", 40, MAROON, WHITE), 40, BAND + 40, alpha=a1, anchor="tl")
    paste(canvas, pill_sprite("PUTIH", "Black", 40, WHITE, INK), 40, BAND + half + 40, alpha=a2, anchor="tl")
    draw_band_text(canvas, sc, lt)
    bottom_cta(canvas, t_global)
    return canvas


def rounded_card(img, rect, w, h, r=36, border=8):
    ph = crop_rect(img, rect, w, h).convert("RGBA")
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=r, fill=255)
    card = Image.new("RGBA", (w + border * 2, h + border * 2), (0, 0, 0, 0))
    ImageDraw.Draw(card).rounded_rectangle((0, 0, card.width - 1, card.height - 1),
                                           radius=r + border, fill=WHITE)
    card.paste(ph, (border, border), mask)
    return card


CARD_W, CARD_H = 440, 580
CARDS = None


def render_cta(sc, lt, t_global):
    global CARDS
    if CARDS is None:
        CARDS = (rounded_card(IMG["maroon_depan"], (512, 470, 820), CARD_W, CARD_H),
                 rounded_card(IMG["putih_depan"], (482, 470, 820), CARD_W, CARD_H))
    canvas = Image.new("RGBA", (W, H))
    arr = np.zeros((H, W, 4), np.uint8)
    g = np.linspace(0, 1, H)[:, None]
    for i in range(3):
        arr[..., i] = (MAROON[i] * (1 - g) + MAROON_DARK[i] * g).astype(np.uint8)
    arr[..., 3] = 255
    canvas = Image.fromarray(arr, "RGBA")

    a_h = ease_out(lt / 0.35)
    paste(canvas, text_sprite("NAK SATU?", "Black", 130, YELLOW), W // 2, 300 - 60 * (1 - a_h), alpha=a_h)
    a_h2 = ease_out((lt - 0.12) / 0.35)
    paste(canvas, text_sprite("Grab sebelum kehabisan saiz!", "SemiBold", 54, WHITE),
          W // 2, 420, alpha=a_h2)

    # kad produk dengan sedikit condong
    for i, card in enumerate(CARDS):
        a = ease_out((lt - 0.2 - i * 0.12) / 0.45)
        if a <= 0:
            continue
        ang = (6 if i == 0 else -6) + 2 * math.sin(t_global * 2.2 + i)
        rc = card.rotate(ang, resample=Image.BICUBIC, expand=True)
        x = W // 2 + (-230 if i == 0 else 230)
        y = 860 + 120 * (1 - a)
        paste(canvas, rc, x, y, alpha=a)

    # butang
    a_b = ease_out((lt - 0.55) / 0.35)
    pulse = 1 + 0.06 * math.sin(t_global * 2 * math.pi * 2)
    btn = pill_sprite("TEKAN BAKUL KUNING", "Black", 64, YELLOW, INK, padx=60, pady=34)
    paste(canvas, btn, W // 2, 1400, alpha=a_b, scale=pulse * (0.7 + 0.3 * a_b))
    paste(canvas, text_sprite("atau klik link di bio", "SemiBold", 44, (255, 225, 235)),
          W // 2, 1510, alpha=a_b)

    # anak panah melantun
    if a_b > 0:
        d = ImageDraw.Draw(canvas)
        bounce = abs(math.sin(t_global * math.pi * 2)) * 40
        cart_arrow(d, W // 2, 1660 + bounce, 46, YELLOW)

    # fade keluar hujung
    fade = smooth((DURATION - (sc["t0"] + lt)) / 0.4)
    if fade < 1:
        black = Image.new("RGBA", (W, H), (0, 0, 0, int(255 * (1 - fade))))
        canvas.alpha_composite(black)
    return canvas


RENDER = {"photo": render_photo, "split": render_split, "cta": render_cta}


def render_frame(t):
    idx = max(i for i, s in enumerate(SCENES) if s["t0"] <= t)
    sc = SCENES[idx]
    frame = RENDER[sc["kind"]](sc, t - sc["t0"], t)
    lt = t - sc["t0"]
    if idx > 0 and lt < XFADE:
        prev = SCENES[idx - 1]
        pf = RENDER[prev["kind"]](prev, t - prev["t0"], t)
        frame = Image.blend(pf, frame, smooth(lt / XFADE))
    return frame.convert("RGB")


# ---------------------------------------------------------------- music (dijana sendiri, bebas hak cipta)
def make_music(path, dur, sr=44100, bpm=120):
    n = int(dur * sr)
    out = np.zeros(n)
    beat = 60 / bpm
    rng = np.random.default_rng(7)

    def add(sig, t):
        i = int(t * sr)
        if i >= n:
            return
        j = min(n, i + len(sig))
        out[i:j] += sig[: j - i]

    tk = np.arange(int(0.35 * sr)) / sr
    kick = np.sin(2 * np.pi * (45 * tk + (110 / 18) * (1 - np.exp(-18 * tk)))) * np.exp(-7 * tk)
    ts = np.arange(int(0.2 * sr)) / sr
    noise = rng.standard_normal(len(ts))
    snare = (np.diff(noise, prepend=0) * 0.5 + np.sin(2 * np.pi * 190 * ts)) * np.exp(-22 * ts) * 0.45
    th = np.arange(int(0.05 * sr)) / sr
    hat = np.diff(rng.standard_normal(len(th)), prepend=0) * np.exp(-90 * th) * 0.12

    # progresi Am - F - C - G (1 bar = 4 beat)
    roots = [55.0, 43.65, 65.41, 49.0]
    chords = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63],
              [196.0, 261.63, 329.63], [196.0, 246.94, 293.66]]
    tb = np.arange(int(beat / 2 * 0.9 * sr)) / sr

    total_beats = int(dur / beat)
    for b in range(total_beats):
        t = b * beat
        add(kick * 0.9, t)
        if b % 2 == 1:
            add(snare, t)
        add(hat, t + beat / 2)
        add(hat * 0.6, t)
        bar = (b // 4) % 4
        f = roots[bar]
        bass = sum(np.sin(2 * np.pi * f * k * tb) / k for k in range(1, 6))
        bass *= np.minimum(1, tb * 200) * np.exp(-5 * tb) * 0.22
        add(bass, t + beat / 2)
        if b % 4 in (0, 2):  # stab akord
            tc = np.arange(int(beat * 0.8 * sr)) / sr
            stab = sum(np.sin(2 * np.pi * fr * tc) + 0.3 * np.sin(4 * np.pi * fr * tc) for fr in chords[bar])
            stab *= np.minimum(1, tc * 80) * np.exp(-4 * tc) * 0.05
            add(stab, t + (beat * 1.5 if b % 4 == 2 else 0))

    fade = np.ones(n)
    fl = int(1.0 * sr)
    fade[-fl:] = np.linspace(1, 0, fl)
    out *= fade
    out /= np.max(np.abs(out)) + 1e-9
    out *= 0.85
    data = (out * 32767).astype(np.int16)
    stereo = np.repeat(data[:, None], 2, axis=1)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(stereo.tobytes())


def main():
    silent = OUT / "affiliate_tshirt_tanpa_muzik.mp4"
    final = OUT / "affiliate_tshirt.mp4"
    music = OUT / "_music.wav"

    proc = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
         "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(silent)],
        stdin=subprocess.PIPE)
    nframes = int(DURATION * FPS)
    for k in range(nframes):
        proc.stdin.write(render_frame(k / FPS).tobytes())
        if k % 60 == 0:
            print(f"frame {k}/{nframes}", flush=True)
    proc.stdin.close()
    proc.wait()

    make_music(music, DURATION)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(silent), "-i", str(music),
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
                    "-movflags", "+faststart", str(final)], check=True)
    music.unlink()
    print("Siap:", final)


if __name__ == "__main__":
    main()
