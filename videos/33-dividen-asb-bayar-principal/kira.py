"""Semak semua nombor dalam video."""
P, R, N, D = 300_000, .042, 360, 3_000
i = R / 12; m = P * i / (1 - (1 + i) ** -N)
def faedah(baki):
    jum = k = 0
    while baki > 1e-6: f = baki * i; jum += f; baki -= min(m, baki + f) - f; k += 1
    return jum, k
a, b = faedah(P), faedah(P - D)
print(f"dividen RM50,000 x 6 sen = RM{50_000 * .06:,.0f}")
print(f"ansuran RM{m:,.2f}; RM3,000 awal jimat faedah RM{a[0] - b[0]:,.0f}, habis {a[1] - b[1]} bulan awal")
for k in (.0425, .05, .06): print(f"ASB {k:.2%} x 30 tahun: untung RM{D * (1 + k) ** 30 - D:,.0f}")
