# Fun English Class – Animation Principles in Web

Proyek UTS Multimedia (IF562528) – **Opsi 1: Presentasi Interaktif**
Viska Licca Samudra (090) & Ailsa Nur Catherine (015)

 **Live demo:** https://viskaliccasamudra.github.io/UTS_MULTIMEDIA/

## Deskripsi
Presentasi web interaktif 12 slide bertema **Animation Principles in Web**, diterapkan pada materi Bahasa Inggris kelas 3–4 SD: buah, hewan, warna, dan angka.

## Alur slide
Judul → Main Menu → Tujuan → Materi (Fruits, Animals, Colors, Numbers) → Game → Quiz → Referensi → Kesimpulan → Penutup.

## Cara menjalankan
1. Ekstrak zip, buka folder di VS Code.
2. Klik kanan `index.html` → **Open with Live Server**.
3. Navigasi: tombol Previous / Next / Main Menu di setiap slide, panah keyboard, tombol M (menu), atau swipe di HP.

## Elemen interaktif & prinsip animasi
- Fruits: flip card + suara (staging, follow-through)
- Animals: hewan melompat + suara (squash & stretch, anticipation)
- Colors: balon berubah warna (timing, easing)
- Numbers: apel jatuh memantul sambil dihitung (easing)
- Game Memory Match, Quiz 6 soal dengan bintang/goyang sebagai feedback
- Tombol "Kurangi animasi" untuk aksesibilitas

## Tools
HTML, CSS, JavaScript murni (tanpa library), Google Fonts (Fredoka & Nunito), VS Code + Live Server.

## Keputusan desain
- Palet 4 warna: ink #23306B, sun #FFC23C, tomato #F2545B, mint #2BB5A0 – cerah untuk anak, kontras tetap tinggi.
- 2 font: Fredoka (judul, bulat dan ramah) dan Nunito (teks).
- Gambar memakai emoji agar tajam di semua layar dan halaman tetap ringan (< 3 detik).
- Mendukung mode gelap dan `prefers-reduced-motion`.

## Tantangan & solusi
- Mengulang animasi CSS saat tombol diklik → hapus class, paksa reflow (`offsetWidth`), lalu pasang class lagi.
- Kartu memory bisa diklik terlalu cepat → klik dikunci saat dua kartu terbuka.
- Slide tersembunyi masih bisa di-tab → atribut `inert` untuk slide yang tidak aktif.

## Deploy
Push ke GitHub, lalu aktifkan **Settings → Pages → Branch: main**.

## Referensi
1. Thomas, F. & Johnston, O. (1981). *The Illusion of Life: Disney Animation*.
2. MDN – CSS animations: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations
3. Material Design 3 – Motion: https://m3.material.io/styles/motion/overview
4. web.dev – prefers-reduced-motion: https://web.dev/articles/prefers-reduced-motion
5. W3C – WCAG 2.2: https://www.w3.org/TR/WCAG22/
6. British Council – LearnEnglish Kids: https://learnenglishkids.britishcouncil.org/
7. Cambridge Dictionary: https://dictionary.cambridge.org/
