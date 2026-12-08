# Burgundy Roses — Undangan Pernikahan Digital

Template undangan pernikahan bernuansa **luxury botanical stationery** (*velvet burgundy, warm ivory, sage olive, dusty blush,* dan *antique gold*) yang dibangun dengan arsitektur **3 lapis (Data · Skeleton · Theme)**, tata letak *split-screen* desktop, serta koreografi animasi pembuka dan gulir yang halus.

## Arsitektur 3 Lapis

1. **Layer 1 — Data (`data/invitation.js`)**
   Berisi seluruh data undangan pada `window.INVITATION_DATA`: profil mempelai, kutipan ayat, jadwal acara, *dress code*, kisah cinta, galeri foto, rekening amplop digital, alamat kado fisik, musik latar, penutup, dan urutan bagian (`section_order`).
2. **Layer 2 — Skeleton (`core/skeleton.css`, `core/skeleton.js`)**
   Mengatur struktur halaman 10 bagian, sampul pembuka (`#lk-cover`), hitung mundur waktu acara, kalender bulanan, tombol kalender (Google Calendar & `.ics`), *lightbox* galeri, amplop digital interaktif 3D, pemutar musik (`#lk-music-btn` dengan dukungan *synth* harp bawaan maupun MP3), formulir RSVP & buku ucapan, serta notifikasi *toast*.
3. **Layer 3 — Theme (`themes/registry.js`, `themes/burgundy-roses/theme.css`, `themes/burgundy-roses/theme.js`)**
   Menyediakan registri `window.LKThemes`, tata letak *split shell* (`.pf-shell`, `.pf-aside`, `.lk-main`), tipografi (*Bodoni Moda*, *Cormorant Garamond*, *Pinyon Script*, *Plus Jakarta Sans*), palet mawar burgundy & kertas katun gading, ornamen botani & segel lilin merah tua, serta koreografi animasi pembuka, paralaks gulir, dan kelopak mawar jatuh.

## Kustomisasi `data/invitation.js`

Buka [`data/invitation.js`](data/invitation.js) dan sesuaikan properti di dalam `window.INVITATION_DATA`:

- **`mempelai.wanita` & `mempelai.pria`**: Nama panggilan, nama lengkap, peran anak ke-, nama orang tua, akun Instagram, serta `foto` dan titik fokus `foto_pos`.
- **`inisial`, `tanggal_utama`, `tanggal_teks`, `kota`, `tempat_utama`**: Ringkasan pasangan dan tanggal utama untuk hitung mundur (format ISO-8601 `+07:00`).
- **`kutipan`**: Teks ayat/kutipan dan sumbernya.
- **`acara`**: Daftar acara (*Akad Nikah*, *Resepsi & Jamuan*) lengkap dengan tanggal ISO, waktu, tempat, alamat, tautan Google Maps, dan catatan tamu.
- **`dress_code`**: Set `aktif: false` untuk menyembunyikan bagian ini, atau ubah `judul`, `catatan`, `palet`, dan `ilustrasi`.
- **`foto_cerita`, `cerita`, & `galeri`**: Foto kisah, lini masa perjalanan pasangan, dan galeri foto lokal di folder `img/`. Tandai satu foto dengan `featured: true` untuk tampil di *Jendela Kenangan*.
- **`amplop` & `alamat_kado`**: Daftar rekening bank dan alamat pengiriman kado fisik.
- **`musik.url`**: Biarkan `"synth"` untuk alunan harp lembut bawaan, isi path file MP3 (mis. `"audio/lagu.mp3"`), atau kosongkan `""` untuk menyembunyikan tombol musik.
- **`section_order`**: Susun ulang urutan section sesuai kebutuhan:
  `["pembuka", "ayat", "mempelai", "acara", "dresscode", "cerita", "galeri", "hadiah", "rsvp", "penutup"]`.

## Parameter URL & Pengiriman Tamu

- **`?to=Nama+Tamu`**: Menampilkan nama tamu personal pada sampul dan mengisi otomatis kolom nama RSVP.
- **`?a=NamaPria`** & **`?b=NamaWanita`**: Mengganti nama panggilan mempelai secara dinamis sekaligus memperbarui monogram inisial.
- **`/kirim` (`kirim.html`) & `/wa` (`wa.html`)**: Alat bantu membuat tautan personal dan pesan WhatsApp otomatis untuk daftar tamu.

## Mode RSVP: Lokal, Google Apps Script, atau Buku Tamu Lembar Kabar

- **Mode Lokal (Default)**: Saat `rsvp_endpoint` bernilai `""`, konfirmasi kehadiran dan ucapan tersimpan di `localStorage` browser tamu.
- **Mode Google Apps Script**: Pasang `apps-script.gs` sebagai Web App di Google Sheets, lalu masukkan URL `/exec` ke `rsvp_endpoint` di `data/invitation.js`.
- **Mode Buku Tamu Lembar Kabar**: Isi blok `guestbook` di `data/invitation.js` (lihat di bawah). Bila `url` dan `anonKey` terisi, mode ini dipakai dan `rsvp_endpoint` diabaikan.

## Integrasi Buku Tamu Lembar Kabar

Dengan blok `guestbook`, ucapan dan RSVP tersimpan di buku tamu acara (Supabase), sehingga semua tamu melihat daftar yang sama, mempelai bisa memoderasi dan mengekspornya, dan tamu yang datang bisa check-in di kiosk dengan QR.

```js
guestbook: { url: "https://PROYEK.supabase.co", anonKey: "ANON_KEY", slug: "alya-rafa", appUrl: "https://bukutamu.lembarkabar.web.id" }
```

Salin nilainya dari dasbor buku tamu, **Pengaturan > Integrasi undangan**. Acara perlu fitur `embed` (dan `rsvp` untuk konfirmasi kehadiran). `anonKey` adalah kunci publik Supabase yang memang boleh tampil di halaman. `slug` bawaannya `slug` di `data/invitation.js`. Isi `appUrl` agar QR memuat tautan `/<slug>/u/<kode>`.

- **Tautan personal**: bila `?to=` berbentuk kode tamu (6 atau 8 karakter; tab *QR undangan* di dasbor), sampul menyapa tamu dengan namanya, nama terisi otomatis, jumlah tamu dibatasi jatahnya, ucapan ditautkan ke kodenya, dan muncul kartu **Kode check-in** berisi QR untuk meja penerima tamu (kartu hanya tampil bila paket acara menyertakan QR). Kode tak dikenal dan nama biasa (mis. `?to=Bapak+Surya`) disapa seperti biasa.
- Di mode ini ucapan wajib diisi, pilihan "Masih Ragu" disembunyikan (buku tamu hanya mengenal hadir atau tidak hadir), dan daftar ucapan menyegarkan diri tiap 30 detik. Bila acara belum mulai, sudah selesai, diarsipkan, atau fiturnya mati, formulir diganti kalimat singkat.
- Halaman harus dibuka lewat `http(s)` (bukan `file://`) karena klien dimuat sebagai modul. Berkas di `vendor/` (`guestbook-client.js`, `qrcode.mjs`) disajikan dari repo ini dan salinan byte-identik dari sumbernya; jangan diedit.

## Pratinjau Lokal

```bash
python -m http.server 8080
```

Buka `http://localhost:8080/?to=Bapak+Budi+Santoso+%26+Keluarga` di browser. Langsung siap deploy ke Vercel, Netlify, atau GitHub Pages tanpa proses *build*.

## Layar Ucapan Bertema (`C:/Program Files/Git/layar/`)

Layar proyektor untuk hari acara, bertema Burgundy Roses (krem dan marun, mawar, segel lilin bermawar). Mesinnya dipakai bersama dari buku tamu Lembar Kabar (`vendor/guestbook-layar.js`); tampilannya ada di `layar/`.

- Alamat: `C:/Program Files/Git/layar/`. Membaca blok `guestbook` di `data/invitation.js` yang sama dengan undangan. Acara perlu fitur **Layar ucapan** (`layar`) menyala.
- Dua tampilan: `spotlight` (satu ucapan besar, bawaan) dan `wall` (dinding 3x3 ucapan terbaru). Pilih lewat `?mode=wall` atau `?wall`. Papan ketik: `F` layar penuh, `M` ganti tampilan, `Spasi` ucapan berikutnya.
- Pratinjau tanpa server: `C:/Program Files/Git/layar/?demo` memutar umpan contoh. Tanpa blok `guestbook`, layar juga masuk mode demo. Alamat menerima `?poll=` dan `?dwell=` (milidetik).
- Pasang di dasbor buku tamu: **Pengaturan > Alamat layar ucapan bertema** isi `https://DOMAIN-UNDANGANC:/Program Files/Git/layar/`. Tombol "Layar ucapan" di tab Ringkasan lalu membuka layar ini.
- `vendor/guestbook-layar.js` (dan `.d.ts`) adalah salinan byte-identik dari `public/embed/` repo `lembar-digital-guestbook` (commit `f42b24a`); jangan diedit, timpa bila mesin diperbarui.
