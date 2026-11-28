# Fadlan Hiking – Web Slicing KPP Bayucaraka

Hasil slicing desain Figma **"MacBook Pro 14" – 1"** (landing page bertema hiking) ke dalam kode React.
Halaman dibuat **satu layar penuh tanpa scroll**, mengikuti tampilan desktop di Figma, dan tetap **responsif di tablet dan HP**.

**Live Demo: [fadlanhiking.vercel.app](https://fadlanhiking.vercel.app/)**

| | |
| --- | --- |
| **Nama** | Fadlan Iffat Inayat |
| **NRP** | 5027261098 |
| **Live Demo** | [https://fadlanhiking.vercel.app](https://fadlanhiking.vercel.app/) |
| **Desain Figma** | [Dekstop Navbar KPP webdev Bayucaraka (Figma)]([https://www.figma.com/design/8UV6KGR1E9XO7eh550yC7G/MNTN---Landing-Page--Community-?node-id=748-98](https://www.figma.com/design/8UV6KGR1E9XO7eh550yC7G/Dekstop-Navbar-KPP-webdev-Bayucaraka?node-id=0-1&m=dev&t=ENoRGKPUuffWVuFG-1)) |

## Preview

| Desktop | HP |
| :---: | :---: |
| <img src="design-reference/homepage-mockup.png" alt="Tampilan desktop" width="560"> | <img src="docs/screenshots/mobile.png" alt="Tampilan HP" width="240"> |

## Tech Stack

- **React 19** – komponen UI
- **Vite** – dev server dan build
- **CSS biasa** – satu file CSS per komponen, tanpa framework CSS
- **Fontsource** – font Playfair Display & Manrope disimpan lokal (tetap tampil walau offline)

## Fitur

- **Sesuai desain Figma** – navbar, label "A Hiking Guide", headline, scroll down, Follow us, dan indikator slide.
- **Parallax mengikuti kursor** – langit, gunung, dan bukit bergerak dengan kedalaman berbeda. Di HP mengikuti sentuhan / kemiringan HP.
- **Animasi masuk** – gambar zoom pelan, headline muncul kata per kata.
- **Logo interaktif** – huruf "Fadlan Hiking" muncul satu per satu, sesekali disapu kilau emas, dan saat di-hover huruf terangkat mengikuti kursor lalu berubah emas.
- **Cahaya emas** – glow hangat dari kanan atas yang bergerak pelan, dengan partikel cahaya.
- **Responsif** – di bawah 1024px menu berubah jadi hamburger menu layar penuh; di HP ukuran teks dan posisi gambar menyesuaikan.
- **Aksesibilitas** – animasi otomatis dimatikan jika pengguna memilih "kurangi animasi" (`prefers-reduced-motion`).

## Cara Menjalankan

Pastikan **Node.js 18+** sudah terpasang.

```bash
npm install      # pasang dependensi
npm run dev      # jalankan di http://localhost:5173
npm run build    # build versi produksi ke folder dist/
npm run preview  # cek hasil build
```

## Struktur Folder

```
├── docs/screenshots/          # screenshot hasil (untuk README)
├── design-reference/          # file asli dari Figma (referensi, tidak dipakai kode)
│   ├── homepage-mockup.png
│   └── layers/                # export layer hero asli
├── src/
│   ├── assets/images/hero/    # gambar yang dipakai di website
│   ├── components/
│   │   ├── Navbar/            # navbar + hamburger menu
│   │   ├── Logo/              # logo "Fadlan Hiking" beserta animasinya
│   │   └── Hero/              # hero, layer parallax, glow
│   ├── styles/global.css      # warna, font, reset
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Catatan Desain

- **Warna:** biru gelap `#0B1D26`, emas `#FBD784`, putih `#FFFFFF`.
- **Font:** Playfair Display (logo & headline), Manrope (menu, tombol, teks kecil) – sama dengan di Figma.
- **Gambar hero** disusun dari beberapa layer terpisah hasil export Figma (langit, gunung, bukit depan, bayangan, gradasi bawah). Posisi tiap layer dihitung dari ukuran frame Figma (1559 × 1003 px), jadi proporsinya tetap sama di ukuran layar mana pun.
- Halaman sengaja dibuat **tanpa scroll** (`100dvh`, `overflow: hidden`) sesuai ketentuan tugas: hanya slicing homepage.
