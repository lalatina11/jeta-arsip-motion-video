# Product Requirements Document (PRD)

**Project:** Jeta Arsip — Motion Graphics Showcase Video  
**Partner / Client:** Dinas Arsip dan Perpustakaan Daerah (Arpusda) Kabupaten Banyumas  
**Tech Stack:** React, Remotion, Shadcn UI (Dark Mode), Tailwind CSS  
**Package Manager:** Bun (`bun` / `bunx`)

---

## 1. Executive Summary & Objectives

**Jeta Arsip** adalah aplikasi berbasis web yang dirancang untuk memodernisasi pencatatan kunjungan (_Buku Tamu Kunjungan_) dan evaluasi layanan (_Survei Kepuasan Masyarakat_) pada Dinas Arsip dan Perpustakaan Daerah (Arpusda) Kabupaten Banyumas.

Proyek ini bertujuan membangun video _motion graphics_ programatik berdurasi **55 detik** menggunakan **React Remotion** dengan estetika antarmuka **Shadcn UI Dark Mode** untuk keperluan presentasi proyek, portofolio, maupun publikasi layanan publik.

### Batasan Keamanan & Privasi (Privacy Scope)

- Video **hanya** menampilkan dua modul antarmuka publik:
  1. **Formulir Buku Tamu Kunjungan**
  2. **Formulir Survei Kepuasan Masyarakat Tahun 2026**
- Dilarang keras menampilkan, membuat tiruan (_mock_), atau merujuk pada halaman _dashboard_ admin, data internal instansi, maupun fitur rahasia lainnya.

---

## 2. Video Specifications

- **Aspect Ratio & Resolution:** 16:9 Full HD (`1920x1080`)
- **Frame Rate:** `30 fps` (atau `60 fps` untuk pergerakan kursor dan _spring_ yang lebih mulus)
- **Total Duration:** `55 detik` (`1650 frames` pada 30 fps)
- **Theme:** Global Dark Mode (`class="dark"` diterapkan pada root komposisi Remotion menggunakan variabel dari `src/assets/css/shadcn.css`).

---

## 3. Scene Breakdown & Storyboard (Audio-Visual Sync)

Setiap _scene_ diimplementasikan menggunakan komponen `<Sequence>` pada Remotion yang disinkronkan secara presisi dengan _voice over_ (VO).

### Scene 1: Pembuka / Hook (`00:00 – 00:08` | `Frames 0 – 240`)

- **Voice Over (VO):**
  > _"Mencatat kunjungan dan mengukur kepuasan layanan kini tak lagi rumit dengan tumpukan kertas."_
- **Visual & Motion:**
  - Latar belakang gelap (`bg-background`) dengan aksen grid halus (`border-border`).
  - Animasi ikon/ilustrasi dokumen kertas yang memudar dan bertransformasi (_morph/scale spring_) menjadi kartu antarmuka web modern (`Card`) berlogo **Jeta Arsip — Kabupaten Banyumas**.
  - Tipografi utama muncul dengan animasi _fade-up_ menggunakan `text-foreground` dan `text-muted-foreground`.

### Scene 2: Perkenalan Aplikasi (`00:08 – 00:15` | `Frames 240 – 450`)

- **Voice Over (VO):**
  > _"Memperkenalkan Jeta Arsip, sistem informasi buku tamu digital dan survei layanan untuk Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas."_
- **Visual & Motion:**
  - _Zoom-in_ halus pada komponen header aplikasi yang memuat logo Kabupaten Banyumas, judul **Jeta Arsip**, dan subjudul **Kabupaten Banyumas**.
  - Muncul dua lencana (_Badge_) interaktif yang merepresentasikan dua pilar layanan: **Buku Tamu Digital** dan **Survei Layanan**.

### Scene 3: Modul Buku Tamu Digital (`00:15 – 00:30` | `Frames 450 – 900`)

- **Voice Over (VO):**
  > _"Saat berkunjung, masyarakat cukup mengisi Buku Tamu Kunjungan secara mandiri. Mulai dari identitas diri hingga memilih keperluan layanan kearsipan yang dituju—semua tercatat rapi, cepat, dan akurat dalam hitungan detik."_
- **Visual & Motion:**
  - Menampilkan komponen kartu **Formulir Kunjungan** lengkap dengan struktur asli:
    1. **Nama** (`Input` dengan simulasi efek mengetik nama pengunjung).
    2. **Jenis Kelamin** (`RadioGroup` opsi _Laki-Laki_ / _Perempuan_).
    3. **Pendidikan Terakhir** (Grid pilihan jenjang _TK_ hingga _S3_, otomatis memilih salah satu).
    4. **Pekerjaan** (Grid pilihan profesi seperti _PNS_, _Mahasiswa_, _Pelajar_, dll.).
    5. **Alamat** (`Textarea` dengan simulasi pengisian alamat).
    6. **Keperluan Layanan** (Grid opsi: _Bimbingan/Konsultasi_, _Peminjaman Arsip_, _Penelusuran Arsip_, _Kunjungan/Wisata Arsip_, _Penyerahan Arsip_, _Lainnya_).
  - Kamera melakukan _pan/scroll_ vertikal (`translateY`) mengikuti kursor animasi yang mengisi formulir secara berurutan, lalu menekan tombol utama (`Button` varian `default` dengan warna `bg-primary text-primary-foreground`): **Kirim Buku Tamu**.
  - Muncul notifikasi umpan balik singkat (_toast/alert_ sukses).

### Scene 4: Modul Survei Kepuasan Masyarakat (`00:30 – 00:45` | `Frames 900 – 1350`)

- **Voice Over (VO):**
  > _"Setelah mendapatkan pelayanan, pengunjung dapat langsung berpartisipasi dalam Survei Kepuasan Masyarakat. Melalui sembilan indikator penilaian yang terstruktur, setiap masukan menjadi dasar evaluasi untuk meningkatkan kualitas pelayanan publik."_
- **Visual & Motion:**
  - Transisi geser horizontal (_slide transition_) menuju halaman **Survei Kepuasan Masyarakat Tentang Pelayanan Kearsipan - Tahun 2026**.
  - Menampilkan _Badge_ `Survei Layanan`, judul utama, dan kartu **Formulir Survei**:
    - Input **Nama** pada nomor 1.
    - Daftar **9 indikator pertanyaan** (nomor 2 hingga 10) dengan tata letak 4 pilihan skala penilaian per pertanyaan (kesesuaian persyaratan, kemudahan prosedur, kecepatan waktu, kewajaran biaya, kesesuaian produk layanan, kompetensi petugas, perilaku petugas, penanganan pengaduan, serta kualitas sarana prasarana).
  - Kursor animasi dengan cepat memilih opsi terbaik pada beberapa indikator sambil kamera menggulir layar ke bawah, diakhiri klik pada tombol **Kirim Survei**.

### Scene 5: Penutup / Closing (`00:45 – 00:55` | `Frames 1350 – 1650`)

- **Voice Over (VO):**
  > _"Praktis bagi pengunjung, efisien bagi pelayanan. Jeta Arsip, wujudkan layanan kearsipan Kabupaten Banyumas yang modern, responsif, dan terpercaya."_
- **Visual & Motion:**
  - Kamera melakukan _zoom-out_ menampilkan _mockup_ berdampingan (_side-by-side floating cards_) dari halaman **Buku Tamu Kunjungan** dan **Survei Kepuasan Masyarakat**.
  - Muncul logo **Jeta Arsip — Kabupaten Banyumas** bersama _tagline_ penutup dan kredit resmi: `© 2026 Dinas Arsip dan Perpustakaan Daerah Kabupaten Banyumas`.
  - _Fade-out_ halus di akhir durasi.

---

## 4. Technical & Design Requirements (Sesuai `AGENTS.md`)

1. **Strict Shadcn Color Tokens:**
   - Seluruh elemen visual wajib menggunakan variabel warna dari `src/assets/css/shadcn.css` (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`, `ring-ring`).
   - Dilarang menggunakan kelas warna bawaan Tailwind seperti `bg-blue-600` atau `text-slate-900`.
2. **Standardized Sizing:**
   - Hindari nilai _arbitrary_ seperti `h-[400px]` atau `w-[720px]`. Gunakan skala standar Tailwind (contoh: `h-100`, `w-180`, `p-6`, `gap-4`) kecuali untuk dimensi kanvas Remotion atau kalkulasi koordinat animasi.
3. **Shadcn UI Component First:**
   - Gunakan komponen resmi Shadcn UI (`Card`, `Button`, `Input`, `Textarea`, `RadioGroup`, `Badge`, `Label`, `Separator`).
   - Instal komponen yang belum tersedia menggunakan perintah `bunx shadcn@latest add <component-name>`.
4. **Deterministic Remotion Animation:**
   - Semua pergerakan kursor, _scrolling_, efek mengetik, klik tombol, dan transisi _scene_ wajib dikendalikan melalui `useCurrentFrame()`, `interpolate()`, dan `spring()`. Dilarang menggunakan transisi CSS (`transition-*`) agar hasil render video konsisten di setiap _frame_.

---

## 5. Audio & Asset Checklist

- [ ] File audio _Voice Over_ (`public/audio/narasi-jeta-arsip.mp3`) sesuai naskah 55 detik.
- [ ] File musik latar _ambient/corporate tech_ (`public/audio/bgm-ambient.mp3`) dengan volume rendah (`0.15 – 0.20`).
- [ ] Aset logo resmi Kabupaten Banyumas / Jeta Arsip (`src/assets/images/logo-banyumas.png`).
- [ ] File konfigurasi tema Dark Mode di `src/assets/css/shadcn.css`.

---

## 6. Success Criteria

- Video ter-render mulus pada resolusi `1920x1080` tanpa _flicker_ atau transisi CSS yang patah.
- Seluruh tampilan UI konsisten menggunakan tema **Shadcn UI Dark Mode** tanpa kebocoran warna _hardcoded_.
- Alur visual selaras tepat waktu dengan setiap kalimat narasi audio.
- Tidak ada informasi internal atau fitur rahasia instansi yang terekspos di dalam komposisi video.
