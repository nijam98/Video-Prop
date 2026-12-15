# Dereverberation of the source audio -> *_48k_dr.wav
# 1) WPE (multichannel linear prediction, stereo iPhone mics)
# 2) late-reverb spectral suppression (Lebart/Habets: exponential decay model)
import wave, sys, numpy as np
from nara_wpe.wpe import wpe
from nara_wpe.utils import stft, istft
from scipy.ndimage import uniform_filter1d
AUD = "/home/user/work/audio"
SR = 48000
SIZE, SHIFT = 2048, 512
T60 = {"IMG_1086": 0.35, "IMG_1087": 0.6, "IMG_1088": 0.6}   # outdoor/porch vs empty interior
for name in sys.argv[1:] or ["IMG_1086", "IMG_1087", "IMG_1088"]:
    w = wave.open(f"{AUD}/{name}_48k.wav")
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
    a = a.reshape(-1, 2).T
    Y = stft(a, size=SIZE, shift=SHIFT).transpose(2, 0, 1)          # (F, ch, frames)
    Z = wpe(Y, taps=12, delay=2, iterations=3, statistics_mode='full').transpose(1, 2, 0)  # (ch, frames, F)
    # late reverb estimate from the (WPE-cleaned) mono power spectrum
    P = (np.abs(Z) ** 2).mean(0)
    P = uniform_filter1d(P, 3, axis=0)
    hop = SHIFT / SR; Td = 0.05; Nd = max(1, int(round(Td / hop)))
    delta = 3 * np.log(10) / T60[name]
    Pl = np.zeros_like(P); Pl[Nd:] = np.exp(-2 * delta * Td) * P[:-Nd]
    # recursive tail: reverb keeps decaying from previous estimate too
    dec = np.exp(-2 * delta * hop)
    for t in range(Nd + 1, len(P)):
        Pl[t] = np.maximum(Pl[t], dec * Pl[t - 1] * 0.98)
    G = 1 - 1.4 * Pl / np.maximum(P, 1e-12)
    G = np.clip(G, 10 ** (-14 / 20), 1)                               # floor -14 dB keeps it natural
    G = uniform_filter1d(G, 3, axis=1)                                # smooth across frequency
    Z = Z * G[None]
    z = istft(Z, size=SIZE, shift=SHIFT)[:, :a.shape[1]]
    z *= np.sqrt((a ** 2).mean() / max((z ** 2).mean(), 1e-12))
    out = wave.open(f"{AUD}/{name}_48k_dr.wav", "wb"); out.setnchannels(2); out.setsampwidth(2); out.setframerate(SR)
    out.writeframes((np.clip(z.T, -1, 1) * 32767).astype(np.int16).tobytes()); out.close()
    print(name, "done", flush=True)
