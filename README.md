# Michael Jau — Portfolio

Personal portfolio site with a medieval hall / storybook theme: letter intro, project flipbook, scroll-based certificates & contact, day/night theme.

**Stack:** React 19 · Vite 8 · Motion · page-flip

---

## Deskripsi singkat (untuk GitHub → About)

Salin ke **Repository description** di GitHub:

```text
Portfolio Michael Jau (Information Systems, BINUS) — React + Vite, tema storybook/medieval, deploy Netlify.
```

Versi Inggris (opsional):

```text
Michael Jau's portfolio — React + Vite storybook-themed site with flipbook projects, built for Netlify.
```

---

## Prasyarat

- **Node.js** 20+
- **Python** 3.x (hanya untuk menggabungkan patch CSS saat `npm run build`)
- **npm**

---

## Perintah

```bash
npm install
npm run dev      # development → http://localhost:5173
npm run build    # patch tema + output ke dist/
npm run preview  # preview production → http://localhost:4173
```

QA visual (opsional, butuh Google Chrome di Windows):

```bash
npm run preview   # terminal 1
npm run qa        # terminal 2 — checklist + screenshot ke .qa-tmp/
```

---

## Struktur folder

| Path | Isi |
|------|-----|
| `src/` | Komponen React, hooks, utilitas |
| `public/` | Gambar, `style.css`, `medieval-theme.css` |
| `build/` | Patch CSS (`manager-visual-fix`, `revamp-pass`) + skrip QA |
| `dist/` | Hasil build (jangan di-commit) |

Patch CSS digabung lewat `build/append-theme-patches.py` (otomatis di `prebuild`).

---

## Deploy Netlify

1. Push repo ke GitHub (lihat `.gitignore` — `node_modules/`, `dist/`, `.qa-tmp/`, `.claude/` tidak ikut).
2. Netlify → **Import project** → pilih repo.
3. Setting mengikuti `netlify.toml`:
   - Build: `npm run build`
   - Publish: `dist`
4. Deploy.

Tanpa Git: jalankan `npm run build`, lalu drag & drop folder **`dist/`** saja ke Netlify Deploys.

---

## Lisensi

ISC (lihat `package.json`). Konten & foto milik pemilik portfolio.