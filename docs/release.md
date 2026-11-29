# Rilis dan auto update

## Merilis versi baru

```bash
git switch main && git pull
npm version patch      # atau minor / major
git push --follow-tags
```

`npm version` menaikkan versi di `package.json`, lalu hook `version` menjalankan `scripts/sync-version.js` untuk menyamakan versi `.claude-plugin/plugin.json`. Keduanya masuk ke commit dan tag `vX.Y.Z` yang sama.

Push tag `v*` menjalankan `.github/workflows/release.yml`:

1. memastikan tag, `package.json`, dan `plugin.json` berversi sama;
2. lint, build, membangun semua contoh, dan cek luberan (`check.js --examples --no-shot`). Baseline piksel tidak di-commit karena bergantung pada mesin, jadi regresi piksel tetap dicek lokal sebelum rilis;
3. `npm publish --provenance --access public`, dilewati bila versi itu sudah ada di npm;
4. membuat GitHub Release dengan catatan otomatis.

Workflow juga bisa dijalankan manual (`workflow_dispatch`) untuk mengulang publish yang gagal.

## Auto update ke pengguna

- **Plugin Claude Code**: marketplace memperbarui plugin ketika versi di `plugin.json` berubah. Versi itu kini selalu ikut `npm version`.
- **npm**: pengguna mendapat versi baru lewat `npm i -g slideck-html@latest` atau `npx slideck-html@latest`.
- CLI tidak memeriksa versi baru sendiri, karena slideck tidak memakai jaringan saat build maupun saat dijalankan.

## Persiapan sekali saja

Pilih salah satu cara autentikasi npm:

- **Trusted publishing (disarankan)**: di npmjs.com, buka paket `slideck-html` → Settings → Trusted Publisher → GitHub Actions, isi repo `mahdyarief/slideck-html` dan workflow `release.yml`. Tidak perlu token.
- **Token**: buat *granular access token* npm dengan izin publish untuk `slideck-html`, simpan sebagai secret repo `NPM_TOKEN`.

Sebelum rilis, jalankan lokal: `node check.js --examples`. Bila ada perubahan piksel yang disengaja, terima dengan `--update`.
