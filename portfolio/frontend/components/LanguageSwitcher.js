"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import ActionIcon from "@/frontend/components/ActionIcon";
import { Check, ChevronDown, Languages } from "lucide-react";

const LANGUAGES = [
  { code: "id", label: "ID", name: "Indonesia" },
  { code: "en", label: "EN", name: "English" },
  { code: "ja", label: "JP", name: "Japanese" },
  { code: "fr", label: "FR", name: "French" },
];

const DICTIONARY = {
  en: {
    "Tonton film portofolio": "Watch the portfolio film",
    "Film pembuka portofolio": "Portfolio introduction film",
    "Lewati film dan buka portofolio": "Skip the film and open the portfolio",
    "Aktifkan suara": "Turn sound on",
    "Jeda musik": "Pause music",
    "Putar musik": "Play music",
    "Sedang diputar": "Playing",
    "Menyiapkan musik…": "Preparing music…",
    "Musik belum bisa dimuat.": "Music could not be loaded.",
    "Tekan putar jika musik belum terdengar.": "Press play if you cannot hear the music.",
    "Buka di Spotify": "Open in Spotify",
    "Website untuk langkah bisnis berikutnya.": "A website for your next business move.",
    "Saya membantu membangun landing page, company profile, dan aplikasi web melalui": "I help build landing pages, company websites, and web applications through",
    ". Ceritakan kebutuhan Anda, lalu kita tentukan solusi yang sesuai.": ". Tell me what you need, and we’ll find the right solution.",
    "Kunjungi Wasla Informatika": "Visit Wasla Informatika",
    "Diskusikan kebutuhan website": "Discuss your website",
    "Aplikasi web": "Web applications",
    "Pengembangan web oleh": "Web development by",
    "Pengembang web dan praktisi IT di Jakarta & Bekasi. Membangun website bisnis, aplikasi web, serta mendukung infrastruktur IT.": "Web developer and IT practitioner in Jakarta & Bekasi. Building business websites and web applications, and supporting IT infrastructure.",
    "tayangan": "views",
    "Perjalanan saya.": "My journey.",
    "Pendidikan dan pengalaman yang membentuk cara saya berkarya.": "The education and experience that shape my work.",
    "Kini": "Present",
    "Lihat pendidikan": "View education",
    "Lihat pengalaman": "View experience",
    "Ruang untuk kolaborasi.": "Room for collaboration.",
    "Kolaborasi.": "Collaborations.",
    "Logo bertanda Contoh digunakan untuk pratinjau tampilan.": "Logos marked Sample are used to preview this layout.",
    "Merek dan organisasi yang pernah berkolaborasi dengan saya.": "Brands and organizations I have collaborated with.",
    "Contoh": "Sample",
    "Tayangan belum tersedia": "View count unavailable",
    "Lihat jumlah di TikTok": "Check the count on TikTok",
    "Data TikTok": "TikTok data",
    "Catatan pemilik": "Owner record",
    "Cuplikan publik": "Public snapshot",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Angka tayangan mengikuti tanggal yang tertera; buka TikTok untuk jumlah terbaru.": "One video plays muted to keep this page light. View counts reflect the date shown; open TikTok for the latest count.",
    "Catatan & perspektif.": "Notes & perspectives.",
    "Buka profil LinkedIn": "Open LinkedIn profile",
    "Lihat aktivitas LinkedIn": "View LinkedIn activity",
    "Memuat profil LinkedIn…": "Loading LinkedIn profile…",
    "Profil dan aktivitas profesional saya di LinkedIn.": "My professional profile and activity on LinkedIn.",
    "Video ini belum bisa disematkan. Buka postingan aslinya di TikTok.": "This video cannot be embedded right now. Open the original post on TikTok.",
    "Di balik": "Behind",
    "keseharian.": "the everyday.",
    "Di balik keseharian.": "Behind the everyday.",
    "Jelajahi Instagram": "Explore Instagram",
    "Pilihan foto dari Instagram saya.": "Selected photos from my Instagram.",
    "Galeri foto Instagram": "Instagram photo gallery",
    "Lihat postingan": "View post",
    "Dengarkan musik": "Listen to music",
    "Tutup pemutar musik": "Close music player",
    "Video pilihan.": "Selected videos.",
    "Tiga cerita singkat dari TikTok saya.": "Three short stories from my TikTok.",
    "Putar video": "Play video",
    "Memuat galeri Instagram…": "Loading Instagram gallery…",
    "Musik di profil saya": "Music on my profile",
    "Momen, pertemuan, dan cerita yang saya bagikan di Instagram.": "Moments, encounters, and stories I share on Instagram.",
    "Story dan Notes bisa dilihat langsung di Instagram.": "Stories and Notes can be viewed on Instagram.",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Pilih kartu lain untuk menontonnya.": "One video plays muted to keep the page light. Choose another card to watch it.",
    "Beranda": "Home",
    "Lihat foto asli": "View original photo",
    "Kontrol foto profil": "Profile photo controls",
    "Tarik kartu, lalu lepaskan.": "Drag the card, then release.",
    "Atur ulang posisi kartu": "Reset card position",
    "Kartu profil interaktif": "Interactive profile card",
    "Kategori keahlian": "Skill categories",
    "Tentang": "About",
    "Pendidikan": "Education",
    "Pengalaman": "Experience",
    "Proyek": "Projects",
    "Pencapaian": "Achievements",
    "Kontak": "Contact",
    "Hubungi": "Contact",
    "Hubungi saya": "Contact me",
    "Kontak Saya": "Contact Me",
    "Contact Me": "Contact Me",
    "Saat ini berfokus sebagai": "Currently focused as",
    "Assalammualaikum Temen - Temen": "Assalamualaikum friends",
    "Lihat Proyek": "View Projects",
    "Preview Resume": "Preview Resume",
    "Download Resume": "Download Resume",
    "Unduh": "Download",
    "Upload resume dari admin dulu": "Upload a resume from admin first",
    "Upload foto hero di admin": "Upload hero photo in admin",
    "Tampilkan foto hero": "Show hero photo",
    "Kembali ke beranda": "Back to home",
    "item": "items",
    "Buka detail": "Open detail",
    "Riwayat pendidikan": "Education history",
    "Fokus Pembelajaran": "Learning Focus",
    "Aktivitas & Pencapaian": "Activities & Achievements",
    "Dokumentasi Pendidikan": "Education Documentation",
    "Buka file dokumentasi": "Open documentation file",
    "Kunjungi institusi": "Visit institution",
    "Rekam Jejak": "Track Record",
    "Klik pengalaman untuk membuka cerita dan kontribusi lengkap.": "Click an experience to open the full story and contribution.",
    "Semua": "All",
    "Magang": "Internship",
    "Kerja": "Work",
    "Volunteer": "Volunteer",
    "Organisasi": "Organization",
    "Sekarang": "Now",
    "Latar Belakang": "Background",
    "Peran & Kontribusi": "Role & Contribution",
    "Deskripsi latar belakang belum ditambahkan.": "Background description has not been added yet.",
    "Detail kontribusi belum ditambahkan.": "Contribution details have not been added yet.",
    "Unit kerja:": "Work unit:",
    "Dokumentasi": "Documentation",
    "Proyek Terpilih": "Selected Projects",
    "Lihat detail": "View detail",
    "Project case study": "Project case study",
    "Bukti Dokumentasi": "Documentation Proof",
    "Buka proyek": "Open project",
    "Pencapaian & Sertifikat": "Achievements & Certificates",
    "Sertifikat": "Certificates",
    "Lihat credential": "View credential",
    "Dokumentasi PDF": "PDF Documentation",
    "Keahlian yang saya pakai.": "Skills I use.",
    "Bukan sekadar daftar nama - setiap item bisa dibuka untuk melihat sejak kapan dan bagaimana saya menggunakannya.": "Not just a list - each item opens to show when and how I use it.",
    "Sedang dipelajari": "Currently learning",
    "Mahir": "Advanced",
    "Menengah": "Intermediate",
    "Dasar": "Basic",
    "Fokus & Keahlian": "Focus & Skills",
    "Kontak": "Contact",
    "Kirim email": "Send email",
    "WhatsApp": "WhatsApp",
    "Detail kontak": "Contact details",
    "Mari Terhubung": "Let's Connect",
    "Terbuka untuk kolaborasi, riset, maupun proyek freelance.": "Open to collaboration, research, and freelance projects.",
    "Rating pengunjung": "Visitor ratings",
    "Bukti pengalaman orang yang pernah mampir.": "Proof from people who have visited.",
    "Bukti dokumentasi": "Documentation proof",
    "Lihat bukti": "View proof",
    "Kasih masukan": "Leave feedback",
    "Kritik dan saran yang kamu kirim langsung ditampilkan.": "Your feedback and suggestions are shown right away.",
    "Mengirim...": "Sending...",
    "Kirim masukan": "Send feedback",
    "Rating terkirim. Refresh halaman jika belum langsung terlihat.": "Feedback sent. Refresh the page if it does not appear right away.",
    "Pilihan karya visual. Klik kartu untuk membuka preview dan detail desain.": "Selected visual works. Click a card to open the preview and design details.",
    "Upload preview dari admin": "Upload preview from admin",
    "Preview belum diunggah.": "Preview has not been uploaded.",
    "Buka karya": "Open work",
    "Tentang Saya": "About Me",
    "Di luar riset, saya membangun produk web dan antarmuka digital: dari company profile, sistem informasi kampus, hingga dashboard IoT.": "Outside research, I build web products and digital interfaces: from company profiles and campus information systems to IoT dashboards.",
    "Sedang ditempuh": "In progress",
    "Mendalami pengembangan perangkat lunak, jaringan komputer, keamanan siber, dan forensik jaringan.": "Studying software development, computer networks, cybersecurity, and network forensics.",
    "Terlibat dalam kegiatan organisasi mahasiswa, mendukung acara dan program kerja jurusan Teknik Informatika.": "Involved in student organization activities, supporting events and work programs for the Informatics department.",
    "Sertifikat kompetensi dan pembelajaran.": "Competency and learning certificate.",
    "Offline": "Offline",
  },
  ja: {
    "Tonton film portofolio": "ポートフォリオ動画を見る",
    "Film pembuka portofolio": "ポートフォリオ紹介動画",
    "Lewati film dan buka portofolio": "動画をスキップしてポートフォリオを開く",
    "Aktifkan suara": "音声をオンにする",
    "Jeda musik": "音楽を一時停止",
    "Putar musik": "音楽を再生",
    "Sedang diputar": "再生中",
    "Menyiapkan musik…": "音楽を準備中…",
    "Musik belum bisa dimuat.": "音楽を読み込めませんでした。",
    "Tekan putar jika musik belum terdengar.": "音楽が聞こえない場合は再生を押してください。",
    "Buka di Spotify": "Spotifyで開く",
    "Website untuk langkah bisnis berikutnya.": "ビジネスの次の一歩を支えるウェブサイト。",
    "Saya membantu membangun landing page, company profile, dan aplikasi web melalui": "ランディングページ、企業サイト、ウェブアプリを制作しています。窓口は",
    ". Ceritakan kebutuhan Anda, lalu kita tentukan solusi yang sesuai.": "です。ご要望をお聞かせください。最適な方法を一緒に考えます。",
    "Kunjungi Wasla Informatika": "Wasla Informatikaを見る",
    "Diskusikan kebutuhan website": "ウェブサイト制作を相談",
    "Aplikasi web": "ウェブアプリ",
    "Pengembangan web oleh": "ウェブ制作：",
    "Pengembang web dan praktisi IT di Jakarta & Bekasi. Membangun website bisnis, aplikasi web, serta mendukung infrastruktur IT.": "ジャカルタとブカシを拠点に、企業サイトやウェブアプリの開発、ITインフラのサポートに取り組んでいます。",
    "tayangan": "回再生",
    "Perjalanan saya.": "これまでの歩み。",
    "Pendidikan dan pengalaman yang membentuk cara saya berkarya.": "私の仕事を形づくった学びと経験。",
    "Kini": "現在",
    "Lihat pendidikan": "学歴を見る",
    "Lihat pengalaman": "経験を見る",
    "Ruang untuk kolaborasi.": "コラボレーションの可能性。",
    "Kolaborasi.": "コラボレーション。",
    "Logo bertanda Contoh digunakan untuk pratinjau tampilan.": "「サンプル」と表示されたロゴはレイアウト確認用です。",
    "Merek dan organisasi yang pernah berkolaborasi dengan saya.": "これまでに協力したブランドや団体。",
    "Contoh": "サンプル",
    "Tayangan belum tersedia": "再生回数を取得できません",
    "Lihat jumlah di TikTok": "TikTokで再生回数を見る",
    "Data TikTok": "TikTokデータ",
    "Catatan pemilik": "所有者の記録",
    "Cuplikan publik": "公開データの記録",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Angka tayangan mengikuti tanggal yang tertera; buka TikTok untuk jumlah terbaru.": "ページの負荷を抑えるため、動画は1本ずつミュート再生します。再生回数は表示日時点のものです。最新の回数はTikTokでご確認ください。",
    "Catatan & perspektif.": "記録と視点。",
    "Buka profil LinkedIn": "LinkedInプロフィールを開く",
    "Lihat aktivitas LinkedIn": "LinkedInのアクティビティを見る",
    "Memuat profil LinkedIn…": "LinkedInプロフィールを読み込み中…",
    "Profil dan aktivitas profesional saya di LinkedIn.": "LinkedInでの私の仕事のプロフィールと活動。",
    "Video ini belum bisa disematkan. Buka postingan aslinya di TikTok.": "この動画は現在埋め込み再生できません。TikTokで元の投稿をご覧ください。",
    "Di balik": "日常の",
    "keseharian.": "ひとこま。",
    "Di balik keseharian.": "日常のひとこま。",
    "Jelajahi Instagram": "Instagramを見る",
    "Pilihan foto dari Instagram saya.": "私のInstagramから選んだ写真。",
    "Galeri foto Instagram": "Instagramのフォトギャラリー",
    "Lihat postingan": "投稿を見る",
    "Dengarkan musik": "音楽を聴く",
    "Tutup pemutar musik": "音楽プレーヤーを閉じる",
    "Video pilihan.": "おすすめの動画。",
    "Tiga cerita singkat dari TikTok saya.": "私のTikTokから選んだ3つの短い物語。",
    "Putar video": "動画を再生",
    "Memuat galeri Instagram…": "Instagramのギャラリーを読み込み中…",
    "Musik di profil saya": "プロフィールの音楽",
    "Momen, pertemuan, dan cerita yang saya bagikan di Instagram.": "Instagramで共有している日々の瞬間、出会い、物語。",
    "Story dan Notes bisa dilihat langsung di Instagram.": "ストーリーズとノートはInstagramでご覧いただけます。",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Pilih kartu lain untuk menontonnya.": "ページを軽く保つため、動画は1本ずつミュートで再生します。別のカードを選ぶと、その動画を視聴できます。",
    "Beranda": "ホーム",
    "Lihat foto asli": "元の写真を見る",
    "Kontrol foto profil": "プロフィール写真の操作",
    "Tarik kartu, lalu lepaskan.": "カードを引いてから離してください。",
    "Atur ulang posisi kartu": "カードの位置をリセット",
    "Kartu profil interaktif": "操作できるプロフィールカード",
    "Kategori keahlian": "スキルのカテゴリー",
    "Tentang": "自己紹介",
    "Pendidikan": "学歴",
    "Pengalaman": "経験",
    "Proyek": "プロジェクト",
    "Pencapaian": "実績",
    "Kontak": "連絡先",
    "Hubungi": "連絡",
    "Hubungi saya": "連絡する",
    "Kontak Saya": "連絡する",
    "Contact Me": "連絡する",
    "Saat ini berfokus sebagai": "現在の専門分野",
    "Assalammualaikum Temen - Temen": "皆さん、こんにちは",
    "Lihat Proyek": "プロジェクトを見る",
    "Preview Resume": "履歴書プレビュー",
    "Download Resume": "履歴書をダウンロード",
    "Unduh": "ダウンロード",
    "Upload resume dari admin dulu": "先に管理画面から履歴書をアップロードしてください",
    "Upload foto hero di admin": "管理画面でヒーロー写真をアップロード",
    "Tampilkan foto hero": "ヒーロー写真を表示",
    "Kembali ke beranda": "ホームに戻る",
    "item": "件",
    "Buka detail": "詳細を見る",
    "Riwayat pendidikan": "学歴の詳細",
    "Fokus Pembelajaran": "学習分野",
    "Aktivitas & Pencapaian": "活動と実績",
    "Dokumentasi Pendidikan": "学歴ドキュメント",
    "Buka file dokumentasi": "ドキュメントを開く",
    "Kunjungi institusi": "学校サイトを見る",
    "Rekam Jejak": "歩み",
    "Klik pengalaman untuk membuka cerita dan kontribusi lengkap.": "経験をクリックすると詳しい内容と貢献を確認できます。",
    "Semua": "すべて",
    "Magang": "インターン",
    "Kerja": "仕事",
    "Volunteer": "ボランティア",
    "Organisasi": "組織",
    "Sekarang": "現在",
    "Latar Belakang": "背景",
    "Peran & Kontribusi": "役割と貢献",
    "Deskripsi latar belakang belum ditambahkan.": "背景説明はまだ追加されていません。",
    "Detail kontribusi belum ditambahkan.": "貢献の詳細はまだ追加されていません。",
    "Unit kerja:": "担当部署:",
    "Dokumentasi": "ドキュメント",
    "Proyek Terpilih": "主なプロジェクト",
    "Lihat detail": "詳細を見る",
    "Project case study": "プロジェクト事例",
    "Bukti Dokumentasi": "ドキュメント証跡",
    "Buka proyek": "プロジェクトを開く",
    "Pencapaian & Sertifikat": "実績と証明書",
    "Sertifikat": "証明書",
    "Lihat credential": "資格情報を見る",
    "Dokumentasi PDF": "PDF ドキュメント",
    "Keahlian yang saya pakai.": "使用しているスキル",
    "Bukan sekadar daftar nama - setiap item bisa dibuka untuk melihat sejak kapan dan bagaimana saya menggunakannya.": "単なるリストではなく、各項目を開くと使用時期と使い方を確認できます。",
    "Sedang dipelajari": "学習中",
    "Mahir": "上級",
    "Menengah": "中級",
    "Dasar": "基礎",
    "Fokus & Keahlian": "専門分野とスキル",
    "Kirim email": "メールを送る",
    "WhatsApp": "WhatsApp",
    "Detail kontak": "連絡先詳細",
    "Mari Terhubung": "つながりましょう",
    "Terbuka untuk kolaborasi, riset, maupun proyek freelance.": "コラボレーション、研究、フリーランス案件に対応できます。",
    "Rating pengunjung": "訪問者の評価",
    "Bukti pengalaman orang yang pernah mampir.": "訪問した人たちの体験の証拠。",
    "Bukti dokumentasi": "証拠ドキュメント",
    "Lihat bukti": "証拠を見る",
    "Beri rating": "評価する",
    "Rating masuk sebagai pending dulu sebelum tampil.": "評価は表示前に承認待ちになります。",
    "Mengirim...": "送信中...",
    "Kirim rating": "評価を送信",
    "Rating terkirim. Nanti tampil setelah dicek admin.": "評価を送信しました。管理者確認後に表示されます。",
    "Pilihan karya visual. Klik kartu untuk membuka preview dan detail desain.": "選ばれたビジュアル作品。カードをクリックしてプレビューと詳細を開けます。",
    "Upload preview dari admin": "管理画面からプレビューをアップロード",
    "Preview belum diunggah.": "プレビューはまだアップロードされていません。",
    "Buka karya": "作品を開く",
    "Tentang Saya": "私について",
    "Di luar riset, saya membangun produk web dan antarmuka digital: dari company profile, sistem informasi kampus, hingga dashboard IoT.": "研究以外では、会社プロフィール、キャンパス情報システム、IoTダッシュボードなどのWebプロダクトとデジタルUIを作っています。",
    "Sedang ditempuh": "在学中",
    "Mendalami pengembangan perangkat lunak, jaringan komputer, keamanan siber, dan forensik jaringan.": "ソフトウェア開発、コンピュータネットワーク、サイバーセキュリティ、ネットワークフォレンジックを学んでいます。",
    "Terlibat dalam kegiatan organisasi mahasiswa, mendukung acara dan program kerja jurusan Teknik Informatika.": "学生組織の活動に参加し、情報工学科のイベントやプログラムを支援しています。",
    "Sertifikat kompetensi dan pembelajaran.": "スキルと学習の証明書。",
    "Offline": "オフライン",
  },
  fr: {
    "Tonton film portofolio": "Voir le film du portfolio",
    "Film pembuka portofolio": "Film de présentation du portfolio",
    "Lewati film dan buka portofolio": "Passer le film et ouvrir le portfolio",
    "Aktifkan suara": "Activer le son",
    "Jeda musik": "Mettre en pause",
    "Putar musik": "Lire la musique",
    "Sedang diputar": "Lecture en cours",
    "Menyiapkan musik…": "Préparation de la musique…",
    "Musik belum bisa dimuat.": "La musique n’a pas pu être chargée.",
    "Tekan putar jika musik belum terdengar.": "Appuyez sur lecture si vous n’entendez pas la musique.",
    "Buka di Spotify": "Ouvrir sur Spotify",
    "Website untuk langkah bisnis berikutnya.": "Un site pour la prochaine étape de votre entreprise.",
    "Saya membantu membangun landing page, company profile, dan aplikasi web melalui": "Je crée des pages de présentation, des sites d’entreprise et des applications web avec",
    ". Ceritakan kebutuhan Anda, lalu kita tentukan solusi yang sesuai.": ". Présentez-moi vos besoins, et trouvons la solution adaptée.",
    "Kunjungi Wasla Informatika": "Visiter Wasla Informatika",
    "Diskusikan kebutuhan website": "Discuter de votre site web",
    "Aplikasi web": "Applications web",
    "Pengembangan web oleh": "Développement web par",
    "Pengembang web dan praktisi IT di Jakarta & Bekasi. Membangun website bisnis, aplikasi web, serta mendukung infrastruktur IT.": "Développeur web et professionnel IT à Jakarta et Bekasi : sites d’entreprise, applications web et assistance aux infrastructures IT.",
    "tayangan": "vues",
    "Perjalanan saya.": "Mon parcours.",
    "Pendidikan dan pengalaman yang membentuk cara saya berkarya.": "Les études et les expériences qui façonnent mon travail.",
    "Kini": "Aujourd’hui",
    "Lihat pendidikan": "Voir les études",
    "Lihat pengalaman": "Voir les expériences",
    "Ruang untuk kolaborasi.": "Place aux collaborations.",
    "Kolaborasi.": "Collaborations.",
    "Logo bertanda Contoh digunakan untuk pratinjau tampilan.": "Les logos marqués Exemple servent à prévisualiser cette mise en page.",
    "Merek dan organisasi yang pernah berkolaborasi dengan saya.": "Les marques et organismes avec lesquels j’ai collaboré.",
    "Contoh": "Exemple",
    "Tayangan belum tersedia": "Nombre de vues indisponible",
    "Lihat jumlah di TikTok": "Voir le nombre sur TikTok",
    "Data TikTok": "Données TikTok",
    "Catatan pemilik": "Relevé du propriétaire",
    "Cuplikan publik": "Relevé public",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Angka tayangan mengikuti tanggal yang tertera; buka TikTok untuk jumlah terbaru.": "Une seule vidéo est lue sans son pour alléger la page. Les vues correspondent à la date indiquée ; consultez TikTok pour le nombre actuel.",
    "Catatan & perspektif.": "Notes et perspectives.",
    "Buka profil LinkedIn": "Ouvrir le profil LinkedIn",
    "Lihat aktivitas LinkedIn": "Voir l’activité LinkedIn",
    "Memuat profil LinkedIn…": "Chargement du profil LinkedIn…",
    "Profil dan aktivitas profesional saya di LinkedIn.": "Mon profil professionnel et mon activité sur LinkedIn.",
    "Video ini belum bisa disematkan. Buka postingan aslinya di TikTok.": "Cette vidéo ne peut pas être intégrée pour le moment. Ouvrez la publication originale sur TikTok.",
    "Di balik": "Au fil",
    "keseharian.": "du quotidien.",
    "Di balik keseharian.": "Au fil du quotidien.",
    "Jelajahi Instagram": "Découvrir Instagram",
    "Pilihan foto dari Instagram saya.": "Une sélection de photos de mon Instagram.",
    "Galeri foto Instagram": "Galerie photo Instagram",
    "Lihat postingan": "Voir la publication",
    "Dengarkan musik": "Écouter la musique",
    "Tutup pemutar musik": "Fermer le lecteur musical",
    "Video pilihan.": "Vidéos choisies.",
    "Tiga cerita singkat dari TikTok saya.": "Trois petites histoires de mon TikTok.",
    "Putar video": "Lire la vidéo",
    "Memuat galeri Instagram…": "Chargement de la galerie Instagram…",
    "Musik di profil saya": "La musique de mon profil",
    "Momen, pertemuan, dan cerita yang saya bagikan di Instagram.": "Des instants, des rencontres et des histoires que je partage sur Instagram.",
    "Story dan Notes bisa dilihat langsung di Instagram.": "Les stories et les notes sont disponibles sur Instagram.",
    "Satu video diputar tanpa suara agar halaman tetap ringan. Pilih kartu lain untuk menontonnya.": "Une seule vidéo est lue sans son pour garder la page légère. Choisissez une autre carte pour la regarder.",
    "Beranda": "Accueil",
    "Lihat foto asli": "Voir la photo originale",
    "Kontrol foto profil": "Commandes des photos du profil",
    "Tarik kartu, lalu lepaskan.": "Tirez la carte, puis relâchez-la.",
    "Atur ulang posisi kartu": "Réinitialiser la position de la carte",
    "Kartu profil interaktif": "Carte de profil interactive",
    "Kategori keahlian": "Catégories de compétences",
    "Tentang": "A propos",
    "Pendidikan": "Education",
    "Pengalaman": "Experience",
    "Proyek": "Projets",
    "Pencapaian": "Realisations",
    "Kontak": "Contact",
    "Hubungi": "Contact",
    "Hubungi saya": "Me contacter",
    "Kontak Saya": "Me contacter",
    "Contact Me": "Me contacter",
    "Saat ini berfokus sebagai": "Actuellement axe sur",
    "Assalammualaikum Temen - Temen": "Bonjour a tous",
    "Lihat Proyek": "Voir les projets",
    "Preview Resume": "Voir le CV",
    "Download Resume": "Telecharger le CV",
    "Unduh": "Telecharger",
    "Upload resume dari admin dulu": "Ajoutez d'abord le CV depuis l'admin",
    "Upload foto hero di admin": "Ajoutez la photo hero depuis l'admin",
    "Tampilkan foto hero": "Afficher la photo hero",
    "Kembali ke beranda": "Retour a l'accueil",
    "item": "elements",
    "Buka detail": "Ouvrir le detail",
    "Riwayat pendidikan": "Parcours education",
    "Fokus Pembelajaran": "Focus d'apprentissage",
    "Aktivitas & Pencapaian": "Activites et realisations",
    "Dokumentasi Pendidikan": "Documentation education",
    "Buka file dokumentasi": "Ouvrir le fichier",
    "Kunjungi institusi": "Visiter l'institution",
    "Rekam Jejak": "Parcours",
    "Klik pengalaman untuk membuka cerita dan kontribusi lengkap.": "Cliquez sur une experience pour ouvrir l'histoire et la contribution complete.",
    "Semua": "Tous",
    "Magang": "Stage",
    "Kerja": "Travail",
    "Volunteer": "Benevolat",
    "Organisasi": "Organisation",
    "Sekarang": "Maintenant",
    "Latar Belakang": "Contexte",
    "Peran & Kontribusi": "Role et contribution",
    "Deskripsi latar belakang belum ditambahkan.": "La description du contexte n'a pas encore ete ajoutee.",
    "Detail kontribusi belum ditambahkan.": "Les details de contribution n'ont pas encore ete ajoutes.",
    "Unit kerja:": "Unite de travail :",
    "Dokumentasi": "Documentation",
    "Proyek Terpilih": "Projets selectionnes",
    "Lihat detail": "Voir le detail",
    "Project case study": "Etude de cas projet",
    "Bukti Dokumentasi": "Preuve documentaire",
    "Buka proyek": "Ouvrir le projet",
    "Pencapaian & Sertifikat": "Realisations et certificats",
    "Sertifikat": "Certificats",
    "Lihat credential": "Voir l'identifiant",
    "Dokumentasi PDF": "Documentation PDF",
    "Keahlian yang saya pakai.": "Competences que j'utilise.",
    "Bukan sekadar daftar nama - setiap item bisa dibuka untuk melihat sejak kapan dan bagaimana saya menggunakannya.": "Ce n'est pas juste une liste : chaque element s'ouvre pour voir depuis quand et comment je l'utilise.",
    "Sedang dipelajari": "En apprentissage",
    "Mahir": "Avance",
    "Menengah": "Intermediaire",
    "Dasar": "Basique",
    "Fokus & Keahlian": "Focus et competences",
    "Kirim email": "Envoyer un email",
    "WhatsApp": "WhatsApp",
    "Detail kontak": "Details de contact",
    "Mari Terhubung": "Restons connectes",
    "Terbuka untuk kolaborasi, riset, maupun proyek freelance.": "Ouvert aux collaborations, recherches et projets freelance.",
    "Rating pengunjung": "Avis des visiteurs",
    "Bukti pengalaman orang yang pernah mampir.": "Preuves d'experience de personnes passees ici.",
    "Bukti dokumentasi": "Preuve documentaire",
    "Lihat bukti": "Voir la preuve",
    "Kasih masukan": "Donner un avis",
    "Kritik dan saran yang kamu kirim langsung ditampilkan.": "Vos retours et suggestions sont affiches directement.",
    "Mengirim...": "Envoi...",
    "Kirim masukan": "Envoyer l'avis",
    "Rating terkirim. Refresh halaman jika belum langsung terlihat.": "Avis envoye. Actualisez la page s'il n'apparait pas tout de suite.",
    "Pilihan karya visual. Klik kartu untuk membuka preview dan detail desain.": "Selection de travaux visuels. Cliquez sur une carte pour ouvrir l'apercu et les details.",
    "Upload preview dari admin": "Ajoutez l'apercu depuis l'admin",
    "Preview belum diunggah.": "L'apercu n'a pas encore ete ajoute.",
    "Buka karya": "Ouvrir le travail",
    "Tentang Saya": "A propos de moi",
    "Di luar riset, saya membangun produk web dan antarmuka digital: dari company profile, sistem informasi kampus, hingga dashboard IoT.": "En dehors de la recherche, je cree des produits web et interfaces digitales : profils d'entreprise, systemes campus et tableaux de bord IoT.",
    "Sedang ditempuh": "En cours",
    "Mendalami pengembangan perangkat lunak, jaringan komputer, keamanan siber, dan forensik jaringan.": "Etude du developpement logiciel, des reseaux, de la cybersecurite et de la forensique reseau.",
    "Terlibat dalam kegiatan organisasi mahasiswa, mendukung acara dan program kerja jurusan Teknik Informatika.": "Implique dans les activites d'organisation etudiante, en soutien aux evenements et programmes du departement informatique.",
    "Sertifikat kompetensi dan pembelajaran.": "Certificat de competences et d'apprentissage.",
    "Offline": "Hors ligne",
  },
};

const SHORT_LABELS = {
  en: {
    "Februari": "February",
    "Januari": "January",
    "Kota Bekasi Jawa Barat Indonesia": "Bekasi City, West Java, Indonesia",
    "Bekasi, Indonesia": "Bekasi, Indonesia",
    "Teknik Informatika": "Informatics Engineering",
    "Himpunan Mahasiswa": "Student Association",
    "Publikasi Dekorasi & Dokumentasi": "Publication, Decoration & Documentation",
    "Sistem Operasi": "Operating Systems",
    "Teks Section": "Section Text",
    "Galeri": "Gallery",
    "Penerbit": "Issuer",
    "Deskripsi": "Description",
    "Judul": "Title",
    "Lokasi": "Location",
    "Periode": "Period",
    "Mulai": "Start",
    "Selesai": "End",
    "Ringkasan": "Summary",
    "Gambar": "Image",
    "Tambah": "Add",
    "Hapus": "Delete",
    "Simpan": "Save",
  },
  ja: {
    "Februari": "2月",
    "Januari": "1月",
    "Kota Bekasi Jawa Barat Indonesia": "インドネシア 西ジャワ州 ブカシ市",
    "Bekasi, Indonesia": "インドネシア・ブカシ",
    "Teknik Informatika": "情報工学",
    "Himpunan Mahasiswa": "学生会",
    "Publikasi Dekorasi & Dokumentasi": "広報・装飾・記録",
    "Sistem Operasi": "OS",
    "Teks Section": "セクション文言",
    "Galeri": "ギャラリー",
    "Penerbit": "発行者",
    "Deskripsi": "説明",
    "Judul": "タイトル",
    "Lokasi": "場所",
    "Periode": "期間",
    "Mulai": "開始",
    "Selesai": "終了",
    "Ringkasan": "概要",
    "Gambar": "画像",
    "Tambah": "追加",
    "Hapus": "削除",
    "Simpan": "保存",
  },
  fr: {
    "Februari": "fevrier",
    "Januari": "janvier",
    "Kota Bekasi Jawa Barat Indonesia": "Ville de Bekasi, Java occidental, Indonesie",
    "Bekasi, Indonesia": "Bekasi, Indonesie",
    "Teknik Informatika": "Ingenierie informatique",
    "Himpunan Mahasiswa": "Association etudiante",
    "Publikasi Dekorasi & Dokumentasi": "Publication, decoration et documentation",
    "Sistem Operasi": "Systemes d'exploitation",
    "Teks Section": "Textes de section",
    "Galeri": "Galerie",
    "Penerbit": "Emetteur",
    "Deskripsi": "Description",
    "Judul": "Titre",
    "Lokasi": "Lieu",
    "Periode": "Periode",
    "Mulai": "Debut",
    "Selesai": "Fin",
    "Ringkasan": "Resume",
    "Gambar": "Image",
    "Tambah": "Ajouter",
    "Hapus": "Supprimer",
    "Simpan": "Enregistrer",
  },
};

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE"]);
const ATTRIBUTES = ["title", "aria-label", "placeholder"];
const AUTO_TRANSLATE_ENDPOINT = "https://translate.googleapis.com/translate_a/single";
const AUTO_TRANSLATE_MAX_LENGTH = 1400;
const catalogs = {};
const catalogLoads = {};
const lastApplied = new WeakMap();
const pendingTranslations = new Map();
let activeRequests = 0;
const requestQueue = [];

function loadCatalog(language) {
  if (!["ja", "fr"].includes(language)) return Promise.resolve();
  if (!catalogLoads[language]) catalogLoads[language] = (language === "ja" ? import("@/frontend/locales/ja.json") : import("@/frontend/locales/fr.json"))
    .then((module) => { catalogs[language] = module.default; })
    .catch(() => { delete catalogLoads[language]; });
  return catalogLoads[language];
}

async function limitRequest(task) {
  if (activeRequests >= 4) await new Promise((resolve) => requestQueue.push(resolve));
  activeRequests += 1;
  try { return await task(); }
  finally { activeRequests -= 1; requestQueue.shift()?.(); }
}

function originalText(node, originals) {
  if (!originals.has(node) || (lastApplied.has(node) && node.nodeValue !== lastApplied.get(node))) originals.set(node, node.nodeValue || "");
  return originals.get(node);
}

function applyText(node, value) {
  lastApplied.set(node, value);
  if (node.nodeValue !== value) node.nodeValue = value;
}

function normalize(text) {
  return text.replace(/\s+/g, " ").trim();
}

function withOriginalSpacing(original, translated) {
  const start = original.match(/^\s*/)?.[0] || "";
  const end = original.match(/\s*$/)?.[0] || "";
  return `${start}${translated}${end}`;
}

function translateText(text, language) {
  if (language === "id") return text;
  const trimmed = normalize(text);
  if (!trimmed) return text;

  const dictionary = DICTIONARY[language] || {};
  const exact = dictionary[trimmed] || catalogs[language]?.[trimmed] || SHORT_LABELS[language]?.[trimmed];
  if (exact) return withOriginalSpacing(text, exact);

  const heroPhoto = trimmed.match(/^Tampilkan foto hero (\d+)$/);
  if (heroPhoto) {
    const base = dictionary["Tampilkan foto hero"] || "Show hero photo";
    return withOriginalSpacing(text, `${base} ${heroPhoto[1]}`);
  }

  // Partial word replacement must never count as a translated paragraph.
  return text;
}

function translateTextCached(text, language, cache) {
  const translated = translateText(text, language);
  return translated !== text || language === "id" ? translated : cache.get(`auto\u0000${language}\u0000${text}`) || text;
}

function shouldAutoTranslate(text) {
  const trimmed = normalize(text);
  if (trimmed.length < 4) return false;
  if (/^https?:\/\//i.test(trimmed) || /^[\w.+-]+@[\w.-]+\.\w+$/.test(trimmed)) return false;
  if (!/[A-Za-zÀ-ÿ\u0100-\uFFFF]/.test(trimmed)) return false;
  if (/^[\d\s.,:/()[\]#+-]+$/.test(trimmed)) return false;
  return true;
}

async function translateTextAuto(text, language, cache) {
  if (language === "id" || !shouldAutoTranslate(text)) return text;

  const cacheKey = `auto\u0000${language}\u0000${text}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const trimmed = normalize(text);
  const pendingKey = `${language}\u0000${trimmed}`;
  if (!pendingTranslations.has(pendingKey)) {
    const request = (async () => {
      const chunks = trimmed.match(new RegExp(`.{1,${AUTO_TRANSLATE_MAX_LENGTH - 100}}(?:\\s|$)|\\S{1,${AUTO_TRANSLATE_MAX_LENGTH - 100}}`, "g")) || [trimmed];
      const translated = [];
      for (const chunk of chunks) {
        translated.push(await limitRequest(async () => {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 9000);
          try {
            const url = `${AUTO_TRANSLATE_ENDPOINT}?client=gtx&sl=auto&tl=${encodeURIComponent(language)}&dt=t&q=${encodeURIComponent(chunk.trim())}`;
            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok) throw new Error("Translation unavailable");
            const data = await response.json();
            const result = data?.[0]?.map((part) => part?.[0] || "").join("").trim();
            if (!result) throw new Error("Empty translation");
            return result;
          } finally { clearTimeout(timeout); }
        }));
      }
      return translated.join(" ");
    })().finally(() => pendingTranslations.delete(pendingKey));
    pendingTranslations.set(pendingKey, request);
  }
  try {
    const result = withOriginalSpacing(text, await pendingTranslations.get(pendingKey));
    cache.set(cacheKey, result);
    return result;
  } catch { return text; }
}

function shouldSkipNode(node) {
  const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  return !element || SKIP_TAGS.has(element.tagName) || Boolean(element.closest("[data-no-translate]"));
}

function removeGoogleArtifacts() {
  document.querySelectorAll(".goog-te-banner-frame, .goog-te-menu-frame, #goog-gt-tt, iframe.skiptranslate, script[data-google-translate], #google_translate_element")
    .forEach((node) => node.remove());
  document.documentElement.style.marginTop = "0";
  document.body.style.top = "0";
  document.cookie = "googtrans=; Max-Age=0; path=/";
  document.cookie = "googtrans=; Max-Age=0; path=/; domain=.jayszrs.vercel.app";
}

function translateAttributes(root, language, cache) {
  const elements = root.nodeType === Node.ELEMENT_NODE ? [root, ...root.querySelectorAll("*")] : [];
  elements.forEach((element) => {
    if (shouldSkipNode(element)) return;
    ATTRIBUTES.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const originalKey = `i18nOriginal${attribute.replace(/(^|-)([a-z])/g, (_, __, char) => char.toUpperCase())}`;
      if (!element.dataset[originalKey]) {
        element.dataset[originalKey] = element.getAttribute(attribute) || "";
      }
      element.setAttribute(attribute, translateTextCached(element.dataset[originalKey], language, cache));
    });
  });
}

function translateTextNode(node, language, originals, cache) {
  if (shouldSkipNode(node) || !normalize(node.nodeValue || "")) return;
  applyText(node, translateTextCached(originalText(node, originals), language, cache));
}

function collectTranslatableTextNodes(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    return shouldSkipNode(root) || !normalize(root.nodeValue || "") ? [] : [root];
  }

  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return [];

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!shouldSkipNode(node) && normalize(node.nodeValue || "")) textNodes.push(node);
  }

  return textNodes;
}

async function translateTreeAuto(root, language, originals, cache, isCurrent) {
  if (language === "id") return;
  const nodes = collectTranslatableTextNodes(root);

  let cursor = 0;
  const worker = async () => { while (cursor < nodes.length) {
    const node = nodes[cursor++];
    if (!isCurrent()) return;
    if (shouldSkipNode(node)) continue;
    const original = originalText(node, originals);
    const staticTranslation = translateTextCached(original, language, cache);
    if (staticTranslation !== original || !shouldAutoTranslate(original)) continue;

    const translated = await translateTextAuto(original, language, cache);
    if (!isCurrent()) return;
    if (!node.isConnected || originalText(node, originals) !== original) continue;
    applyText(node, translated);
  } };
  await Promise.all(Array.from({ length: Math.min(nodes.length, 4) }, worker));
}

function translateTree(root, language, originals, cache) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root, language, originals, cache);
    return;
  }

  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!shouldSkipNode(node) && normalize(node.nodeValue || "")) textNodes.push(node);
  }

  textNodes.forEach((node) => translateTextNode(node, language, originals, cache));

  translateAttributes(root, language, cache);
}

export default function LanguageSwitcher() {
  const [active, setActive] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const originals = useRef(new WeakMap());
  const translationCache = useRef(new Map());
  const applying = useRef(false);
  const activeRef = useRef("id");
  const pathname = usePathname();
  const [host, setHost] = useState(null);
  useEffect(() => {
    setHost(document.getElementById("language-control"));
    setMenuOpen(false);
  }, [pathname]);
  const switcherRef = useRef(null);
  const idleRef = useRef(null);
  const autoRunRef = useRef(0);
  const mutationIdleRef = useRef(null);

  const translateDynamicContent = (roots, language) => {
    if (language === "id") return;
    const runId = autoRunRef.current;
    roots.forEach((root) => {
      translateTreeAuto(
        root,
        language,
        originals.current,
        translationCache.current,
        () => activeRef.current === language && autoRunRef.current === runId,
      );
    });
  };

  useEffect(() => {
    removeGoogleArtifacts();

    const saved = window.localStorage.getItem("portfolio-language") || "id";
    setActive(saved);
    activeRef.current = saved;
    document.documentElement.lang = saved;
    document.documentElement.dataset.language = saved;

    const applyLanguage = async () => {
      await loadCatalog(saved);
      if (activeRef.current !== saved) return;
      applying.current = true;
      translateTree(document.body, activeRef.current, originals.current, translationCache.current);
      applying.current = false;
      translateDynamicContent([document.body], activeRef.current);
    };

    if (saved !== "id") applyLanguage();

    return () => {
      if (idleRef.current && "cancelIdleCallback" in window) window.cancelIdleCallback(idleRef.current);
      if (mutationIdleRef.current && "cancelIdleCallback" in window) window.cancelIdleCallback(mutationIdleRef.current);
    };
  }, []);

  useEffect(() => {
    const scheduleNewContentTranslation = (roots) => {
      const language = activeRef.current;
      if (language === "id" || applying.current || !roots.length) return;

      const run = async () => {
        await loadCatalog(language);
        if (activeRef.current !== language) return;
        applying.current = true;
        roots.forEach((root) => translateTree(root, language, originals.current, translationCache.current));
        applying.current = false;
        translateDynamicContent(roots, language);
      };

      if ("requestIdleCallback" in window) {
        mutationIdleRef.current = window.requestIdleCallback(run, { timeout: 500 });
      } else {
        window.setTimeout(run, 64);
      }
    };

    const observer = new MutationObserver((mutations) => {
      const roots = new Set();
      mutations.forEach((mutation) => {
        if (mutation.type === "characterData" && mutation.target.nodeValue !== lastApplied.get(mutation.target) && !shouldSkipNode(mutation.target)) roots.add(mutation.target);
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE || node.nodeType === Node.ELEMENT_NODE) {
            if (!shouldSkipNode(node)) roots.add(node);
          }
        });
      });
      scheduleNewContentTranslation([...roots]);
    });

    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => {
      observer.disconnect();
      if (mutationIdleRef.current && "cancelIdleCallback" in window) window.cancelIdleCallback(mutationIdleRef.current);
    };
  }, []);

  useEffect(() => {
    const closeMenu = (event) => {
      if (!switcherRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeMenu);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeMenu);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const chooseLanguage = async (code) => {
    if (idleRef.current && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(idleRef.current);
      idleRef.current = null;
    }

    window.localStorage.setItem("portfolio-language", code);
    setActive(code);
    setMenuOpen(false);
    activeRef.current = code;
    autoRunRef.current += 1;
    document.documentElement.lang = code;
    document.documentElement.dataset.language = code;
    removeGoogleArtifacts();
    await loadCatalog(code);
    if (activeRef.current !== code) return;

    applying.current = true;
    const roots = [document.body];
    roots.forEach((root) => translateTree(root, code, originals.current, translationCache.current));
    applying.current = false;
    translateDynamicContent(roots, code);

    const translateRest = () => {
      applying.current = true;
      translateTree(document.body, code, originals.current, translationCache.current);
      applying.current = false;
      translateDynamicContent([document.body], code);
    };

    if (code === "id") return;
    if ("requestIdleCallback" in window) {
      idleRef.current = window.requestIdleCallback(translateRest, { timeout: 350 });
    } else {
      window.setTimeout(translateRest, 32);
    }
  };

  const activeLanguage = LANGUAGES.find((language) => language.code === active) || LANGUAGES[0];

  if (!host) return null;
  return createPortal(
    <div
      ref={switcherRef}
      data-no-translate
      className="site-language relative z-[1]"
    >
      <div className="relative">
        {menuOpen && (
          <div className="glass-strong glass-float absolute right-0 top-full mt-2 w-40 overflow-hidden rounded-2xl p-1.5 sm:w-44">
            {LANGUAGES.map((language) => {
              const selected = active === language.code;
              return (
                <button
                  key={language.code}
                  type="button"
                  onClick={() => chooseLanguage(language.code)}
                  aria-label={`Switch language to ${language.name}`}
                  aria-pressed={selected}
                  className={`flex h-11 w-full items-center justify-between gap-3 rounded-xl px-3 text-left text-sm font-semibold transition ${
                    selected ? "bg-ink text-paper" : "text-ink hover:bg-paper"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className={`flex h-7 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      selected ? "bg-paper/15 text-paper" : "bg-paper text-muted"
                    }`}>
                      {language.label}
                    </span>
                    <span className="truncate">{language.name}</span>
                  </span>
                  {selected && <Check size={15} />}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Pilih bahasa"
          aria-expanded={menuOpen}
          className="glass-pill flex min-h-11 items-center gap-1.5 rounded-full px-2 text-ink transition hover:border-emerald/30"
        >
          <ActionIcon icon={Languages} small />
          <span className="min-w-6 text-xs font-extrabold">{activeLanguage.label}</span>
          <ChevronDown size={13} className={`hidden text-muted transition 2xl:block ${menuOpen ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>,
    host
  );
}
