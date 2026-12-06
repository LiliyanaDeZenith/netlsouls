# Netls`Oules.id

Landing page untuk aplikasi TikTok Downloader Android Netls`Oules.
Murni HTML, CSS, dan JavaScript biasa. Tidak ada build step, tidak ada library.

## Isi folder

| File | Fungsi |
| --- | --- |
| `index.html` | Isi halaman: navbar, hero, stats, fitur, traktir, FAQ, footer, drawer menu |
| `style.css` | Semua tampilan, termasuk mode gelap dan terang |
| `script.js` | Link unduhan, menu, mode gelap, bahasa, salin nomor, banner |

## Cara pakai

1. Ekstrak zip.
2. Buka `index.html` di browser, atau upload ketiga file ke hosting (taruh di folder yang sama).

## Yang perlu kamu ganti (semuanya di `script.js`, paling atas)

Cari nama variabelnya pakai Ctrl+F.

| Variabel | Isinya |
| --- | --- |
| `LINK_MEDIAFIRE` | Link unduhan APK di MediaFire. Satu link ini dipakai semua tombol "Unduh untuk Android" |
| `NOMOR` | Nomor WhatsApp, format `62...`. Dipakai untuk menu Bantuan, menu Error atau bug, dan tombol salin GoPay di bagian Traktir. Nomornya tidak ditampilkan di halaman |
| `UKURAN_APK` | Ukuran APK yang tampil di menu dan di Tentang APK |
| `VERSI_TERBARU` | Naikkan tiap rilis versi baru. Pengunjung yang mengaktifkan update otomatis akan dapat notifikasi |
| `BANNER_SRC` | Link langsung gambar banner di drawer menu (bawah Ukuran APK) |
| `BANNER_LINK` | Opsional. Isi kalau banner mau bisa diklik |

Angka statistik (versi 4.0, 100K+ download, 50K+ pembaca) dan teks fitur serta FAQ ada langsung di `index.html`.

## Catatan

- Font memakai Times New Roman (serif). Tidak ada font dari luar.
- Pilihan mode gelap, bahasa, dan update otomatis disimpan di browser pengunjung (localStorage).
- Terjemahan English ada di objek `EN` di `script.js`. Kalau kamu mengubah teks Indonesia di `index.html`, ubah juga kuncinya di sana supaya terjemahannya tetap jalan.
- Banner dimuat dari ImgBB dan baru tampil kalau gambarnya berhasil dimuat. Kalau mau lebih aman, simpan gambarnya di folder yang sama lalu arahkan `BANNER_SRC` ke file itu.
