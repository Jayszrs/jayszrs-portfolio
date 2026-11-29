# Jay Szrs — showreel landscape

Komposisi Remotion `JayLandscape` berdurasi 900 frame pada 30 fps dengan resolusi 1920 × 1080. Nama dan handle Instagram dapat diubah lewat panel Props di Studio.

## Preview dan render

Jalankan dari folder yang berisi file ini.

```sh
npm ci
npm run dev
```

Untuk mengekspor dengan pengaturan master:

```sh
npx remotion render src/index.ts JayLandscape "../Jay Szrs - Landscape.mp4" --codec=h264 --crf=17 --audio-bitrate=256k --concurrency=4
```

## Materi

Visual pembuka, simbol tiga dimensi, kursor, kartu kaca dan animasi dibuat untuk reel ini. Susunan teks dan jadwal adegan ada di `src/Composition.tsx`. Musik menggunakan 30 detik pertama dari MP3 yang diberikan; efek suara antarmuka berada di trek terpisah.

| Cuplikan editan @jayszrss | Sumber |
| --- | --- |
| Hindia — Everything U Are | [Postingan asli](https://www.tiktok.com/@jayszrss/video/7508283130906725649) |
| .Feast — Nina | [Postingan asli](https://www.tiktok.com/@jayszrss/video/7441934180482600210) |
| Hindia — Satu Hari Lagi | [Postingan asli](https://www.tiktok.com/@jayszrss/video/7469052987869007112) |

Visual tiap cuplikan mengikuti editan pada postingan asli. Suara asli ketiga cuplikan dimatikan dalam komposisi. Font Plus Jakarta Sans disertakan bersama lisensinya di `public/font-license.txt`.


## Versi pembuka web 54 detik

Komposisi aktif untuk revisi ini adalah Reference54. Gaya mengikuti referensi TikTok kedua, dengan pembuka putih, kursor tiga dimensi, kartu kaca, latar bintang, showcase di tengah, dan penutup kontak. Semua visual dirender monokrom.

Isi showcase meliputi website Fazma Stone, UI BisKita, pendidikan dan magang Etiqa, sertifikasi Cisco, poster INSYFEST dan video editing, serta layanan web dan IT. Musik dan efek klik berada di public/tour/reference54.m4a.

Render dengan resolusi 1920 × 1080, 30 fps, 1620 frame.

~~~sh
npx remotion render src/index.ts Reference54 out/reference54.mp4 --codec=h264 --crf=17 --audio-bitrate=256k --concurrency=4
~~~