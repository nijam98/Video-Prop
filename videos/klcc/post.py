"""Gred warna, cahaya mekar, kapsyen dan gabungan bunyi -> klcc.mp4

  python post.py FRAMES_DIR audio.wav klcc.mp4 [--still 100,400]
"""
import subprocess
import sys
from multiprocessing import Pool

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

cv2.setNumThreads(1)
W, H, FPS, N, TEMPO = 1080, 1920, 24, 768, 1.25
F = '/usr/share/fonts/opentype/inter/'
big = ImageFont.truetype(F + 'InterDisplay-Bold.otf', 128)
title = ImageFont.truetype(F + 'InterDisplay-Bold.otf', 76)
med = ImageFont.truetype(F + 'Inter-SemiBold.otf', 44)
small = ImageFont.truetype(F + 'Inter-Medium.otf', 36)

CAPS = [   # mula, tamat, tajuk, baris 1, baris 2
    (0.5, 3.4, '1993', 'Kerja korekan bermula', 'Tanah digali sedalam 30 meter'),
    (3.8, 6.1, 'Asas', '104 cerucuk konkrit', 'Rakit 13,200 m³ bagi setiap menara'),
    (6.5, 9.0, '1994', 'Struktur menara mula naik', '88 tingkat setiap satu'),
    (9.4, 16.2, '#', 'Tingkat siap', 'daripada 88'),
    (16.7, 19.8, 'Jambatan langit', '58.4 meter panjang', '170 meter di atas jalan raya'),
    (20.2, 23.6, '451.9 m', 'Puncak menara siap', '1 Mac 1996'),
    (24.6, 27.4, '1999', 'Dibuka dengan rasmi', None)]
END = (28.4, 'Menara Berkembar\nPetronas', 'KLCC, Kuala Lumpur')


def ease(x):
    x = min(1, max(0, x))
    return x * x * (3 - 2 * x)


def floors(sec):
    a, b = 7.2 - .5, 20.8 - .5          # sama dengan Tower.progress (menara 2)
    return int(88 * min(1, max(0, (sec * TEMPO - a) / (b - a))) ** 1.06)


def text(img, sec):
    lay = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(lay)
    alpha = 0
    for a, b, head, l1, l2 in CAPS:
        if a <= sec <= b:
            alpha = ease((sec - a) / .4) * ease((b - sec) / .35)
            y = 1370 + 22 * (1 - ease((sec - a) / .6))
            if head == '#':
                x = 84
                for ch in str(floors(sec)):      # lebar digit tetap supaya nombor tak bergoyang
                    d.text((x + 42, y), ch, 255, big, anchor='ma')
                    x += 84
            else:
                d.text((84, y), head, 255, big if len(head) < 9 else title, anchor='la')
            y += 158 if head == '#' or len(head) < 9 else 104
            d.text((86, y), l1, 255, med, anchor='la')
            if l2:
                d.text((86, y + 60), l2, 205, small, anchor='la')
    if sec >= END[0]:
        alpha = ease((sec - END[0]) / .8)
        y = 1480 + 24 * (1 - ease((sec - END[0]) / 1.2))
        d.multiline_text((W / 2, y), END[1], 255, title, anchor='ma', align='center', spacing=14)
        d.text((W / 2, y + 206), END[2], 225, small, anchor='ma')
    if alpha == 0:
        return img
    m = np.asarray(lay, np.float32)[..., None] / 255 * alpha
    sh = cv2.GaussianBlur(m, (0, 0), 16)[..., None]
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
    band = np.exp(-((yy - .775) / .10) ** 2) * .38 * alpha
    img = img * (1 - band) * (1 - np.clip(sh * .9, 0, .55))
    return img * (1 - m) + m


def frame(a):
    src, i = a
    sec = i / FPS
    im = cv2.imread(f'{src}/{i:04d}.png')
    im = cv2.resize(im, (W, H), interpolation=cv2.INTER_LANCZOS4).astype(np.float32)[..., ::-1] / 255
    im = np.clip(im, 0, 1)
    im = np.clip(im + (im - cv2.GaussianBlur(im, (0, 0), 1.3)) * .45, 0, 1)
    ngt = ease((sec * TEMPO - 33) / 4)
    # mekar cahaya
    s = cv2.resize(im, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
    th = .80 - .22 * ngt
    hi = np.clip((s - th) / (1 - th), 0, 1)
    gl = cv2.GaussianBlur(hi, (0, 0), 4) * .5 + cv2.GaussianBlur(hi, (0, 0), 18) * .5
    gl = cv2.resize(gl, (W, H)) * np.array([1., .86, .66], np.float32)
    im = 1 - (1 - im) * (1 - np.clip(gl * (.12 + .50 * ngt), 0, 1))
    # kontras, ketepuan
    haze = ease((sec * TEMPO - 23) / 3) * (1 - ease((sec * TEMPO - 29) / 3))
    bp = .035 + .05 * haze
    im = np.clip((im - bp) / (.965 - bp), 0, 1)
    k = .45 + .2 * haze
    im = im * (1 - k) + (im * im * (3 - 2 * im)) * k
    lum = im @ np.array([.2126, .7152, .0722], np.float32)
    im = lum[..., None] + (im - lum[..., None]) * (1.16 + .12 * haze)
    yy, xx = np.mgrid[-1:1:H * 1j, -1:1:W * 1j].astype(np.float32)
    im = im * (1 - .22 * np.clip((xx**2 * .6 + yy**2 * .8), 0, 1.4)[..., None] ** 1.5)
    im = np.clip(im, 0, 1)
    im = im + np.random.default_rng(i).normal(0, .010, (H, W, 1)).astype(np.float32)
    im = text(np.clip(im, 0, 1), sec)
    im = im * ease(sec / .5 + .02) * ease((N / FPS - sec) / .7)
    return (np.clip(im, 0, 1) * 255 + .5).astype(np.uint8).tobytes()


if __name__ == '__main__':
    src, aud, out = sys.argv[1:4]
    if '--still' in sys.argv:
        for i in map(int, sys.argv[-1].split(',')):
            Image.frombytes('RGB', (W, H), frame((src, i))).save(f'{out}_{i:04d}.png')
        sys.exit()
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
                           '-i', '-', '-i', aud, '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '12M', '-bufsize', '20M',
                           '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                           '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
                           '-t', str(N / FPS), out], stdin=subprocess.PIPE)
    with Pool(4) as p:
        for b in p.imap(frame, [(src, i) for i in range(N)], chunksize=4):
            ff.stdin.write(b)
    ff.stdin.close()
    sys.exit(ff.wait())
