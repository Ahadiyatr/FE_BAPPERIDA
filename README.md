# OPERA INK — Frontend

Antarmuka web sistem monitoring kinerja **BAPPERIDA**: landing page publik, dashboard, penyusunan
rencana, pencatatan realisasi beserta bukti kegiatan, kalender program, dan data master.
Berpasangan dengan backend API OPERA INK (Laravel).

```
React 19   ·   TypeScript   ·   Vite   ·   Tailwind CSS
```

## Setup

```bash
npm ci
cp .env.example .env        # atur VITE_BACKEND_URL ke alamat backend
npm run dev                 # http://localhost:5173
```

| Variabel | Arti |
|---|---|
| `VITE_BACKEND_URL` | Alamat backend API, mis. `http://localhost:8000`. Dibaca saat build, jadi build ulang bila berubah. |

## Build produksi

```bash
npm run lint
npm run build               # hasil di dist/
```

Sajikan isi `dist/` sebagai aplikasi satu halaman: setiap rute yang tidak cocok dengan berkas
harus diarahkan ke `index.html`.

Autentikasi memakai cookie sesi Sanctum, sehingga domain frontend wajib terdaftar di
`SANCTUM_STATEFUL_DOMAINS` dan `FRONTEND_URL` pada backend.

## Peran

- **Publik** — landing page capaian kinerja, tanpa login.
- **Admin bidang** — rencana bidangnya, catat realisasi dan bukti, kalender program.
- **Admin aplikasi** — seluruh fitur, termasuk periode, penyusunan rencana, data master,
  pengguna, dan log aktivitas.
