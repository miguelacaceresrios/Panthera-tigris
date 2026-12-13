<p align="center"><img src="assets/banner.svg" alt="Panthera tigris" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.es.md">Español</a> · <b>Bahasa Melayu</b></p>

Dengan Panthera tigris kamu boleh tukar **wiki Fandom kamu** tanpa perlu tahu kod. Kamu nampak halaman kamu, sentuh apa yang kamu mahu ubah, dan satu butang menyimpannya.

## Cara guna

1. **Buka pautan kamu** (yang diberi kepada kamu). Boleh guna di komputer dan telefon, walaupun tanpa internet.
2. **Pilih apa yang mahu diubah.** Sentuh satu bahagian dalam jalur gambar kecil di sebelah halaman (Info, Watak utama…) atau sentuh terus benda yang kamu mahu ubah di halaman.
3. **Tulis** dalam kad kecil yang terbuka dan tekan **Siap**. Halaman berubah semasa kamu menulis, dan **Disimpan di sini** memberitahu ia tersimpan dalam peranti kamu.
4. Tekan butang besar **Letak di wiki**. Kalau keluar **Tersimpan!**, sudah siap.

> Kalau keluar tetingkap dengan langkah-langkah: tekan butang untuk buka wiki, letak semuanya dalam kotak teks besar (di komputer `Ctrl+A` kemudian `Ctrl+V`; di telefon tekan lama → **Pilih semua** → **Tampal**) dan tekan **Simpan**. Bila kamu kembali, alat ini menyemak wiki sendiri.

## Terus di halaman

- Sentuh nama atau teks di halaman dan tulis. Ia disimpan semasa kamu menulis. Semasa menulis, **B** dan *I* (atau `Ctrl+B` / `Ctrl+I`) jadikan huruf tebal atau condong.
- Letak penunjuk di atas sesuatu (di telefon, sentuh) dan satu bar kecil muncul dengan apa yang boleh dibuat di situ:
  - pada watak atau satu baris: seret **⠿** atau guna anak panah untuk alih, **✎** buka semua kotaknya, **✕** buang (**Buat asal** bawa balik). Dalam *Kawan & keluarga* kamu juga boleh salin satu baris;
  - pada gambar: tukar atau buang; pada galeri: tambah gambar.
- **Tambah**, di atas halaman, buka senarai kecil apa yang boleh ditambah di situ: watak, satu maklumat, kawan, gambar galeri atau halaman watak baharu.
- Lepaskan gambar dari komputer ke atas potret, foto profil atau galeri. Bila simpanan automatik aktif, ia dimuat naik sendiri.
- Jalur di sebelah halaman tunjuk setiap bahagian dalam saiz kecil dan tanda di mana kamu berada. Sentuh satu untuk pergi ke situ.
- Pautan juga: semasa menulis, butang pautan (atau `Ctrl+K`) minta halaman wiki (ia cadangkan watak kamu) atau alamat web. Teks dengan gambar, templat atau senarai buka kad kecilnya, supaya tiada yang hilang.

## Watak

- Pergi ke **Watak** dan sentuh bulatan watak untuk buka halamannya.
- **Baru** (atau **Tambah → Halaman watak**) buat watak baharu: tulis namanya dan tekan **Cipta**. Ia masuk senarai halaman utama sendiri; kalau kamu tukar jadi *watak sampingan*, ia pindah ke senarai itu.
- **Buang watak ini dari senarai** keluarkan watak dari halaman utama dan senarai di sini (halaman wiki tetap ada). **Buat asal** bawa balik.
- Kad watak sampingan tanpa gambar sendiri guna foto profilnya.

## Gambar

- Sentuh gambar dan tekan **Pilih gambar**. Ia dimuat naik ke wiki sendiri.
- Kalau tiada butang itu, muat naik gambar ke wiki dulu dan tulis namanya (contohnya `Potret.png`).

## Perlu tahu

- Titik **oren**: belum ada di wiki. Titik **hijau**: sudah ada.
- Kalau kamu ubah beberapa halaman, butang **Simpan semua** di menu menyimpan semuanya sekali gus.
- Apa yang kamu tulis disimpan dalam peranti kamu, walaupun kamu tutup.
- Kalau kamu nampak **Ada penambahbaikan yang belum ada di wiki**, wiki perlukan reka bentuk baharu: tekan butang di sebelahnya.
- Tukar bahasa di bawah menu: **EN · ES · MS**.

## Wiki kamu sendiri

Semua tentang satu wiki ada dalam folder `my-wiki/`, jadi alat ini boleh digunakan untuk mana-mana wiki Fandom:

- `wiki.json`: nama wiki, alamatnya (`site`) dan tajuk halaman utamanya (`homePage`). Dalam `texts` kamu boleh tukar teks asal, seperti `why` dan `footer`.
- `home.wiki`: halaman utama yang alat ini guna pada mulanya. Kalau kamu padamnya, alat ini bermula kosong.

Kemudian jalankan `node build.mjs`. Ia membuat `Panthera-tigris.html` dan folder `public/`, iaitu apa yang Vercel terbitkan. Untuk simpanan automatik, tab **Pemasangan** menunjukkan apa yang belum ada.
