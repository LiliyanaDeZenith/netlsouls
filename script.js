/* ==========================================================
   >>>  LINK MEDIAFIRE ADA DI SINI. GANTI ISI TANDA KUTIP  <<<
   Semua tombol "Unduh untuk Android" (navbar, hero, footer)
   otomatis ngambil dari satu link ini.
   ========================================================== */
var LINK_MEDIAFIRE = "https://www.mediafire.com/file/GANTI_DENGAN_LINK_KAMU/NetlsOules.apk/file";

/* Nomor WhatsApp + GoPay. Satu nomor dipakai dua-duanya (format 62...) */
var NOMOR = '6288801883795';

/* Ukuran file APK. Ganti sesuai ukuran aslinya di MediaFire */
var UKURAN_APK = '90 GB';

/* Naikkan angka ini tiap rilis versi baru. Pengunjung yang aktifin update otomatis bakal dapet notifnya */
var VERSI_TERBARU = '4.0';

/* BANNER di drawer (bawah Ukuran APK). Isi BANNER_LINK kalau banner mau bisa diklik */
var BANNER_SRC = 'https://i.ibb.co/BHfWmwpM/36074db682723107b67318b7eff90724.jpg';
var BANNER_LINK = '';

/* ---------- jangan diubah di bawah ini ---------- */
document.querySelectorAll("[data-mediafire]").forEach(function (a) {
  a.href = LINK_MEDIAFIRE;
  a.target = "_blank";
  a.rel = "noopener";
});
function el(id) { return document.getElementById(id); }
var root = document.documentElement;
var lang = 'id';
function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

/* WHATSAPP: Bantuan? dan Error atau bug? otomatis ke nomor di atas (NOMOR) */
var WA = {
  bantuan: 'Halo, saya butuh bantuan soal Netls`Oules.',
  bug: 'Halo, saya nemu error/bug di Netls`Oules: '
};
document.querySelectorAll('[data-wa]').forEach(function (a) {
  a.href = 'https://wa.me/' + NOMOR + '?text=' + encodeURIComponent(WA[a.dataset.wa]);
});

/* GOPAY: tombol Salin nomor GoPay nyalin NOMOR (nomornya nggak ditampilin di halaman) */
var DIGITS = '0' + NOMOR.slice(2);

/* BANNER: baru muncul kalau gambarnya berhasil dimuat */
(function () {
  var a = el('banner'), i = el('bannerImg');
  i.onload = function () { a.hidden = false; };
  i.src = BANNER_SRC;
  if (BANNER_LINK) a.href = BANNER_LINK; else { a.removeAttribute('href'); a.removeAttribute('target'); }
})();
document.querySelectorAll('.sz').forEach(function (e) { e.textContent = UKURAN_APK; });

/* notifikasi kecil */
var tt;
function say(id, en) {
  var t = el('toast');
  t.textContent = lang === 'en' ? en : id;
  t.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(function () { t.classList.remove('on'); }, 2800);
}
function sw(id, on) { el(id).setAttribute('aria-checked', on); }

/* buka tutup menu */
var burger = el('burger'), menu = el('menu'), scrim = el('scrim');
function openMenu(o) {
  var was = menu.classList.contains('open');
  menu.classList.toggle('open', o); scrim.classList.toggle('on', o);
  burger.setAttribute('aria-expanded', o);
  document.body.style.overflow = o ? 'hidden' : '';
  if (o) el('x').focus(); else if (was) burger.focus();
}
burger.onclick = function () { openMenu(true); };
el('x').onclick = scrim.onclick = function () { openMenu(false); };
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openMenu(false); });

/* mode gelap / terang */
function applyTheme(t) { root.setAttribute('data-theme', t); sw('dark', t === 'dark'); }
applyTheme(ls('nq-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'));
el('dark').onclick = function () {
  var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(t); ls('nq-theme', t);
};

/* tentang apk */
el('about-btn').onclick = function () { openMenu(false); el('about').showModal(); };
el('close').onclick = function () { el('about').close(); };
el('about').onclick = function (e) { if (e.target === this) this.close(); };

/* salin nomor GoPay */
el('copy').onclick = function () {
  var ok = function () { say('Nomor GoPay tersalin', 'GoPay number copied'); };
  var fail = function () {
    var t = document.createElement('textarea');
    t.value = DIGITS; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    var done = false;
    try { done = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t);
    if (done) ok(); else say('Gagal menyalin. Hubungi lewat menu Bantuan.', 'Could not copy. Reach out via the Help menu.');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(DIGITS).then(ok, fail); else fail();
};

/* bahasa: kamus Indonesia -> English (kuncinya harus sama persis dengan teks di halaman) */
var EN = {
  'Fitur': 'Features',
  'Traktir': 'Support',
  'Unduh untuk Android': 'Download for Android',
  'TikTok Downloader yang': 'A TikTok Downloader that’s very',
  'Indonesia': 'Indonesian',
  'banget dan': 'and',
  'Menyenangkan': 'Fun',
  'dipakai.': 'to use.',
  'Tempel tautan videonya, ketuk unduh, selesai.': 'Paste the video link, tap download, done.',
  'Versi': 'Version',
  'download': 'downloads',
  'pembaca tiap bulan': 'readers every month',
  'Gratis': 'Free',
  'Yang kamu butuhkan buat simpan video TikTok, tanpa ribet.': 'What you need to save TikTok videos, no fuss.',
  'Tanpa watermark': 'No watermark',
  'Video tersimpan bersih, tanpa logo TikTok di pojoknya.': 'Videos are saved clean, without the TikTok logo in the corner.',
  'Kualitas asli': 'Original quality',
  'Resolusinya ikut video aslinya, tidak dikecilkan.': 'The resolution matches the original video, never scaled down.',
  'Simpan audio saja': 'Audio only',
  'Butuh suaranya saja? Ambil sebagai MP3.': 'Just need the sound? Save it as MP3.',
  'Tempel lalu unduh': 'Paste, then download',
  'Salin tautan video, tempel di aplikasi, ketuk unduh. Tidak perlu daftar akun.': 'Copy the video link, paste it in the app, tap download. No account needed.',
  'Ringan': 'Lightweight',
  'Ukuran aplikasinya kecil dan jalan mulus di HP kelas menengah ke bawah.': 'A small app that runs smoothly on mid-range and entry-level phones.',
  'Berbahasa Indonesia': 'In Indonesian',
  'Menu dan petunjuknya berbahasa Indonesia dari awal sampai akhir.': 'Menus and instructions are in Indonesian from start to finish.',
  'Netls`Oules gratis dipakai. Kalau terbantu, boleh traktir kopi buat nambah biaya server dan waktu begadang bikin pembaruan.': 'Netls`Oules is free to use. If it helped you, feel free to buy me a coffee to cover server costs and the late nights spent on updates.',
  'Transfer lewat GoPay': 'Send via GoPay',
  'Salin nomor GoPay': 'Copy GoPay number',
  'Nominal bebas, berapa pun berarti.': 'Any amount, every bit counts.',
  'Pertanyaan yang sering ditanya.': 'Frequently asked questions.',
  'Apakah Netls`Oules benar-benar gratis?': 'Is Netls`Oules really free?',
  'Ya. Tidak ada biaya unduh dan tidak ada langganan. Kalau mau mendukung, ada menu Traktir di atas.': 'Yes. No download fee and no subscription. If you’d like to support it, there’s a Support menu above.',
  'Ada versi iPhone?': 'Is there an iPhone version?',
  'Belum. Saat ini Netls`Oules baru tersedia untuk Android.': 'Not yet. Netls`Oules is currently only available for Android.',
  'Cara memasangnya bagaimana?': 'How do I install it?',
  'Unduh file lewat tombol di atas, lalu buka file-nya. Kalau HP menanyakan, izinkan “Instal dari sumber tidak dikenal”, kemudian ketuk Instal.': 'Download the file with the button above, then open it. If your phone asks, allow “Install from unknown sources”, then tap Install.',
  'Bisa unduh video dari akun privat?': 'Can I download videos from private accounts?',
  'Tidak. Hanya video yang bisa dibuka secara publik.': 'No. Only publicly viewable videos work.',
  'Hasil unduhan tersimpan di mana?': 'Where are downloads saved?',
  'Biasanya di galeri atau folder Download di HP kamu.': 'Usually in your gallery or the Download folder on your phone.',
  'Boleh diunggah ulang?': 'Can I re-upload videos?',
  'Video tetap milik pembuatnya. Minta izin dulu kalau mau memakainya lagi, dan cantumkan kreditnya.': 'The video still belongs to its creator. Ask permission before reusing it, and give credit.',
  '© 2026 Netls`Oules.id. Netls`Oules tidak berafiliasi dengan TikTok maupun ByteDance.': '© 2026 Netls`Oules.id. Netls`Oules is not affiliated with TikTok or ByteDance.',
  'Bantuan?': 'Need help?',
  'Error atau bug?': 'Found an error or bug?',
  'Mode gelap': 'Dark mode',
  'Tentang APK': 'About the APK',
  'Bahasa': 'Language',
  'Aktifkan update otomatis': 'Turn on auto-update',
  'Ukuran APK': 'APK size',
  'Netls`Oules adalah TikTok Downloader untuk Android. Gratis, ringan, dan berbahasa Indonesia.': 'Netls`Oules is a TikTok Downloader for Android. Free, lightweight, and in Indonesian.',
  'Ukuran': 'Size',
  'Harga': 'Price',
  'Unduhan': 'Downloads',
  'Tutup': 'Close',
  'Pengaturan': 'Settings'
};
var nodes = [];
var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
var nd;
while ((nd = walker.nextNode())) {
  if (nd.nodeValue.trim() && !nd.parentNode.closest('script,style,[data-keep]')) nodes.push({ n: nd, o: nd.nodeValue });
}
function setLang(l) {
  lang = l; root.lang = l;
  nodes.forEach(function (x) {
    var t = x.o.trim(), e = l === 'en' ? EN[t] : null;
    x.n.nodeValue = e ? x.o.replace(t, function () { return e; }) : x.o;
  });
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
  burger.setAttribute('aria-label', l === 'en' ? 'Settings' : 'Pengaturan');
  ls('nq-lang', l);
}
document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
if (ls('nq-lang') === 'en') setLang('en');

/* update otomatis: kalau aktif dan VERSI_TERBARU naik, pengunjung dapet notif */
var auto = ls('nq-auto') === '1';
sw('auto', auto);
if (auto) {
  var seen = ls('nq-ver');
  if (seen && seen !== VERSI_TERBARU) say('Versi baru tersedia: ' + VERSI_TERBARU, 'New version available: ' + VERSI_TERBARU);
  ls('nq-ver', VERSI_TERBARU);
}
el('auto').onclick = function () {
  auto = !auto; sw('auto', auto);
  ls('nq-auto', auto ? '1' : '0'); ls('nq-ver', VERSI_TERBARU);
  say(auto ? 'Update otomatis aktif. Kamu diberi tahu di sini kalau ada versi baru.' : 'Update otomatis dimatikan.',
      auto ? 'Auto-update is on. You’ll be told here when a new version is out.' : 'Auto-update is off.');
};
