NihongoZero V2 — versi file terpisah

Struktur:
- index.html: markup dan pemanggilan library eksternal.
- css/style.css: seluruh CSS inline asli.
- js/data.js: data kana, kosakata, dan grammar dari sumber.
- js/app.js: state dan logika aplikasi utama.
- js/question-studio.js: modul Question Studio.

Cara pakai: ekstrak folder, lalu buka index.html melalui browser. Koneksi internet diperlukan untuk CDN Tailwind, Google Fonts, dan SheetJS seperti pada file sumber asli.

Catatan: kode CSS/JavaScript dipindahkan tanpa redesign atau perubahan logika. Urutan pemuatan dipertahankan.
