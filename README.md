# Website Portofolio Pribadi (Astro + GitHub Pages)

Website portofolio pribadi modern minimalis yang dibangun dengan **Astro**, mendukung **dwibahasa (Indonesia & Inggris)**, **Light/Dark mode**, filter kategori proyek, halaman detail karya, serta deployment otomatis ke **GitHub Pages**.

## Fitur Utama

- **Cepat & Ringan**: Dibangun sebagai situs statis dengan Astro.
- **Dwibahasa (ID & EN)**: Bahasa Indonesia (`/`) dan Bahasa Inggris (`/en/`) dengan tombol pergantian bahasa yang sinkron antar halaman.
- **Light / Dark Mode**: Mendeteksi preferensi sistem secara otomatis dan menyimpan pilihan pengguna.
- **Portofolio Interaktif**: Filter kategori proyek dan halaman detail studi kasus untuk setiap karya.
- **Siap GitHub Pages**: Dilengkapi GitHub Actions (`.github/workflows/deploy.yml`) yang otomatis menyesuaikan `SITE_URL` dan `BASE_PATH`.

## Cara Mengubah Konten

Anda cukup mengedit dua file berikut:

1. **Profil, Bio, Keahlian, Pengalaman, & Kontak**: `src/data/profile.ts`
2. **Daftar Hasil Kerja / Proyek**: `src/data/projects.ts`
3. **Gambar Proyek (opsional)**: Simpan gambar di folder `public/images/` lalu isi properti `image: '/images/nama-file.png'` pada proyek terkait di `src/data/projects.ts`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di browser Anda.

Untuk membuat hasil build produksi:

```bash
npm run build
npm run preview
```

## Cara Mengunggah ke GitHub Pages

1. Buat repositori baru di [GitHub](https://github.com/new):
   - Jika ingin alamat `https://<username>.github.io/`, beri nama repositori `<username>.github.io`.
   - Jika ingin alamat `https://<username>.github.io/<nama-repo>/`, beri nama bebas (misalnya `portfolio`).
2. Hubungkan folder ini ke repositori GitHub Anda dan unggah:
   ```bash
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```
3. Buka repositori di GitHub → **Settings** → **Pages** → pada bagian **Build and deployment**, ubah **Source** menjadi **GitHub Actions**.
4. Setiap kali Anda melakukan `git push` ke branch `main`, website akan otomatis dibangun dan diperbarui di GitHub Pages.
