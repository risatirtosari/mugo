import type { MagnetShapeId, MaterialCategory, QuizQuestion } from '../types/mpi';

export const TEACHER_DEVELOPER_PROFILE = {
  nama: 'Risa Tikdia Setyowati, S.Pd.Gr',
  instansi: 'SDN Tirtosari 1 Sawangan, Magelang',
  email: 'risasetyowati81@guru.sd.belajar.id',
  mataPelajaran: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)',
  kelasFase: 'Kelas IV SD · Fase B',
  topik: 'Topik 2: Menyelidiki Gaya Magnet',
  riwayatPendidikan: [
    'SD N Ngrajek 2',
    'SMP N 1 Mungkid',
    'SMA N 1 Ngluwar',
    'S1 Universitas Negeri Semarang',
    'PPG Prajabatan Universitas Negeri Yogyakarta',
  ],
  tujuanPembelajaran: [
    'Peserta didik mampu mengidentifikasi benda-benda yang dapat ditarik oleh magnet dengan tepat.',
    'Peserta didik mampu menunjukkan manfaat magnet dalam kehidupan sehari-hari.',
  ],
  uraianMateri: [
    'Pengertian magnet dan gaya magnet dalam kehidupan sehari-hari.',
    'Sifat-sifat magnet (memiliki kutub Utara & Selatan, kutub senama tolak-menolak, kutub tidak senama tarik-menarik, bekerja tanpa bersentuhan langsung).',
    'Klasifikasi benda berdasarkan sifat kemagnetan: Feromagnetik, Paramagnetik, dan Diamagnetik.',
    'Berbagai bentuk magnet (batang, ladam/tapal kuda, jarum, silinder, cakram, dan cincin).',
    'Pemanfaatan magnet dalam alat kehidupan sehari-hari (kulkas, kompas, bel listrik, speaker, dinamo sepeda, kipas angin, dan motor listrik).',
  ],
  referensi: [
    { kategori: 'Materi Pokok', sumber: 'Kurikulum Merdeka IPAS Kelas IV & Ruang Guru' },
    { kategori: 'Ilustrasi & Aset Visual', sumber: 'Desain MPI Interaktif & Canva Edukasi' },
    { kategori: 'Referensi Video Guru', sumber: 'Channel YouTube: R.Tikdia Setyowati' },
    { kategori: 'Referensi Lagu & Pendahuluan', sumber: 'Channel YouTube: BunBun DD & Lagu Nasional RI (Tanah Airku - Cipt. Ibu Soed)' },
  ],
};

export interface MissionMeta {
  id: number;
  pageId: 'mission-1' | 'mission-2' | 'mission-3' | 'mission-4' | 'mission-5' | 'mission-6';
  title: string;
  shortTitle: string;
  stage: 'Memahami' | 'Mengaplikasi' | 'Merefleksi';
  goal: string;
  badgeId: string;
  badgeName: string;
  badgeDesc: string;
  accentColor: string;
}

export const MISSIONS: MissionMeta[] = [
  {
    id: 1,
    pageId: 'mission-1',
    title: 'Misi 1: Mengenal Gaya Magnet',
    shortTitle: 'Gaya Magnet',
    stage: 'Memahami',
    goal: 'Menemukan apa itu gaya magnet lewat eksperimen mendekatkan magnet pada benda sekitar.',
    badgeId: 'badge-1',
    badgeName: 'Penjelajah Magnet',
    badgeDesc: 'Berhasil menyelidiki tarikan gaya magnet pada benda di lab.',
    accentColor: 'sky',
  },
  {
    id: 2,
    pageId: 'mission-2',
    title: 'Misi 2: Sifat-Sifat Magnet',
    shortTitle: 'Sifat & Kutub',
    stage: 'Memahami',
    goal: 'Membuktikan perilaku kutub Utara & Selatan serta gaya magnet menembus penghalang tipis.',
    badgeId: 'badge-2',
    badgeName: 'Ahli Kutub Magnet',
    badgeDesc: 'Menguasai aturan kutub tarik-menarik dan tolak-menolak.',
    accentColor: 'teal',
  },
  {
    id: 3,
    pageId: 'mission-3',
    title: 'Misi 3: Sifat Kemagnetan Benda',
    shortTitle: 'Fero, Para & Dia',
    stage: 'Mengaplikasi',
    goal: 'Mengelompokkan benda feromagnetik, paramagnetik, dan diamagnetik secara tepat.',
    badgeId: 'badge-3',
    badgeName: 'Detektif Benda Magnetik',
    badgeDesc: 'Tepat membedakan logam feromagnetik, paramagnetik, dan diamagnetik.',
    accentColor: 'amber',
  },
  {
    id: 4,
    pageId: 'mission-4',
    title: 'Misi 4: Bentuk-Bentuk Magnet',
    shortTitle: 'Bentuk Magnet',
    stage: 'Memahami',
    goal: 'Mengenal 6 bentuk magnet dan mencocokkan nama serta kegunaannya.',
    badgeId: 'badge-4',
    badgeName: 'Kolektor Bentuk Magnet',
    badgeDesc: 'Mengenali semua bentuk magnet: batang, ladam, jarum, silinder, cakram, dan cincin.',
    accentColor: 'orange',
  },
  {
    id: 5,
    pageId: 'mission-5',
    title: 'Misi 5: Magnet di Kehidupan Sehari-Hari',
    shortTitle: 'Manfaat Magnet',
    stage: 'Mengaplikasi',
    goal: 'Menjelajahi benda di rumah & sekolah yang bekerja memakai gaya magnet.',
    badgeId: 'badge-5',
    badgeName: 'Penemu Manfaat Magnet',
    badgeDesc: 'Memahami cara kerja magnet pada kompas, kulkas, speaker, bel, dan dinamo.',
    accentColor: 'indigo',
  },
  {
    id: 6,
    pageId: 'mission-6',
    title: 'Misi 6: Tantangan Ilmuwan Cilik',
    shortTitle: 'Tantangan Cilik',
    stage: 'Mengaplikasi',
    goal: 'Memecahkan 4 masalah nyata menggunakan seluruh pengetahuan magnetmu.',
    badgeId: 'badge-6',
    badgeName: 'Ilmuwan Cilik Hebat',
    badgeDesc: 'Menuntaskan seluruh misi penyelidikan magnet kelas IV!',
    accentColor: 'emerald',
  },
];

export const NARRATOR_SCRIPTS = {
  opening:
    'Halo anak-anak! Selamat datang di Petualangan Magnet bersama Bu Guru Risa dan robot MAGO! Siap berpetualang menjadi ilmuwan cilik hebat? Yuk tulis namamu sekarang, lalu tekan Mulai Petualangan!',
  apersepsi:
    'Halo anak-anak! Selamat datang di tahap Pendahuluan! Sebelum kita mulai menyelidiki rahasia magnet, yuk kita berdoa bersama terlebih dahulu agar belajar hari ini lancar dan penuh berkah!',
  apersepsiStep2:
    'Pernahkah kalian melihat magnet menarik benda, seperti peniti atau pintu kulkas yang menutup rapat? Kira-kira, apakah semua benda di sekitar kita bisa ditarik oleh magnet? Menarik, bukan? Yuk amati dan tebak dulu jawabannya!',
  apersepsiLagu:
    'Wah, semangat sekali kalian hari ini! Sebelum memasuki Peta Enam Misi, yuk kita nyanyikan lagu nasional Tanah Airku ciptaan Ibu Soed bersama-sama dengan penuh keceriaan dan cinta tanah air!',
  dashboard:
    'Halo anak-anak, selamat datang di Peta Petualangan! Ada enam misi seru yang siap kalian jelajahi bersama MAGO! Mulai dari mengenal gaya magnet, sifat kutub, bentuk magnet, hingga Tantangan Ilmuwan Cilik. Menarik, bukan? Yuk pilih misi yang terbuka sekarang!',
  mission1:
    'Halo anak-anak! Di Misi 1 ini, kita akan menyelidiki apa itu gaya magnet! Magnet memiliki gaya tarik yang mampu menarik benda tertentu, contohnya paku besi dan klip kertas. Penasaran, bukan? Yuk dekatkan setiap benda di meja lab ke magnet dan amati hasilnya!',
  mission2:
    'Wah, hebat sekali! Di Misi 2 ini, ayo buktikan sifat-sifat magnet! Setiap magnet selalu memiliki dua kutub, yaitu Kutub Utara dan Kutub Selatan. Kutub berbeda akan saling tarik-menarik, sedangkan kutub yang sama akan saling tolak-menolak! Menarik, bukan? Ayo uji kutub dan penghalang tipis sekarang!',
  mission3:
    'Halo Detektif Magnet! Tahukah kalian bahwa tidak semua logam dapat ditarik kuat oleh magnet? Ada benda feromagnetik seperti besi, paramagnetik seperti aluminium, dan diamagnetik seperti kayu atau kaca! Sekarang, yuk kelompokkan benda-benda acak ini ke kotak yang tepat!',
  mission4:
    'Wah, seru sekali! Di Misi 4 ini kita akan mengenal enam bentuk magnet, yaitu magnet batang, ladam, jarum, silinder, cakram, dan cincin! Menarik, bukan? Yuk klik setiap bentuk, tekan tombol Uji Tarikan untuk melihat aksinya, lalu selesaikan tantangan mencocokkannya!',
  mission5:
    'Halo anak-anak! Dalam kehidupan sehari-hari, magnet banyak sekali digunakan lho, misalnya pada kompas, pintu kulkas, speaker, bel listrik, kipas angin, dan dinamo sepeda! Sekarang, yuk jelajahi ruangan dan temukan semua benda bermagnet di dalamnya!',
  mission6:
    'Luar biasa, kalian sudah sampai di Misi 6, Tantangan Ilmuwan Cilik! Sekarang waktunya memecahkan empat tantangan seru: memisahkan klip dari pasir, mengangkat logam dengan derek magnet, menyambungkan gerbong kereta, dan menyalakan lampu sepeda listrik! Semangat, kalian pasti bisa!',
  summary:
    'Wah, keren sekali perjalanan belajarmu hari ini! Yuk kita rangkum bersama: gaya magnet menarik benda besi dan baja, kutub berbeda tarik-menarik, kutub sama tolak-menolak, bentuk magnet ada enam, dan manfaatnya ada di sekitar kita. Kamu juga bisa menekan tombol Putar Audio Bu Guru di halaman ini!',
  quiz:
    'Halo anak-anak hebat, waktunya Kuis Ilmuwan Cilik! Baca dua belas pertanyaan dengan cermat dan penuh semangat ya! Ada soal gambar, benar atau salah, mencocokkan, dan studi kasus. Yuk tunjukkan kemampuan terbaikmu!',
  reflection:
    'Terima kasih sudah belajar dengan ceria dan penuh semangat hari ini! Sekarang, yuk ceritakan perasaanmu dan tuliskan penemuan paling menarik yang baru saja kamu dapatkan tentang gaya magnet!',
  awards:
    'Yeay, selamat untukmu, Ilmuwan Cilik Hebat! Kamu telah menyelesaikan seluruh Petualangan Magnet dengan sangat baik! Teruslah semangat mengamati dan bereksperimen dengan benda-benda sains di sekitarmu ya!',
};

export const DOA_BELAJAR = {
  arabic: 'رَبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا وَاجْعَلْنِي مِنَ الصَّالِحِينَ',
  latin: "Robbi zidnii 'ilmaa, warzuqnii fahmaa, waj'alnii minash-shoolihiin.",
  arti: 'Ya Allah, tambahkanlah aku ilmu, berilah aku pemahaman yang baik, dan jadikanlah aku termasuk anak yang saleh dan salehah.',
};

export const LAGU_TANAH_AIRKU = {
  judul: 'Tanah Airku',
  pencipta: 'Ibu Soed',
  youtubeUrl: 'https://www.youtube.com/watch?v=Kw9elZXy1Ow&list=RDKw9elZXy1Ow&start_radio=1',
  youtubeEmbedUrl: 'https://www.youtube.com/embed/Kw9elZXy1Ow?rel=0',
  bait: [
    'Tanah airku tidak kulupakan',
    'Kan terkenang selama hidupku',
    'Biarpun saya pergi jauh',
    'Tidak kan hilang dari kalbu',
    'Tanah ku yang kucintai',
    'Engkau kuhargai',
  ],
};

export interface LabTestObject {
  id: string;
  name: string;
  material: string;
  isMagnetic: boolean;
  iconKey: 'paku' | 'klip' | 'sendok_baja' | 'penghapus' | 'pensil' | 'botol';
  reactionText: string;
}

export const MAGNETIC_TEST_OBJECTS: LabTestObject[] = [
  {
    id: 'paku',
    name: 'Paku Besi',
    material: 'Besi',
    isMagnetic: true,
    iconKey: 'paku',
    reactionText: 'Menempel kuat! Paku terbuat dari besi yang bersifat feromagnetik.',
  },
  {
    id: 'klip',
    name: 'Klip Kertas Baja',
    material: 'Baja',
    isMagnetic: true,
    iconKey: 'klip',
    reactionText: 'Langsung tertarik! Baja mengandung besi sehingga mudah ditarik magnet.',
  },
  {
    id: 'sendok_baja',
    name: 'Sendok Besi/Baja',
    material: 'Baja feritik',
    isMagnetic: true,
    iconKey: 'sendok_baja',
    reactionText: 'Tertarik ke magnet! Sendok baja yang mengandung besi dapat ditarik magnet.',
  },
  {
    id: 'penghapus',
    name: 'Penghapus Karet',
    material: 'Karet',
    isMagnetic: false,
    iconKey: 'penghapus',
    reactionText: 'Tidak bergerak. Karet tidak memiliki sifat kemagnetan untuk ditarik magnet.',
  },
  {
    id: 'pensil',
    name: 'Pensil Kayu',
    material: 'Kayu & Grafit',
    isMagnetic: false,
    iconKey: 'pensil',
    reactionText: 'Tetap diam. Kayu merupakan benda bukan magnetik (diamagnetik).',
  },
  {
    id: 'botol',
    name: 'Botol Plastik',
    material: 'Plastik',
    isMagnetic: false,
    iconKey: 'botol',
    reactionText: 'Tidak tertarik sama sekali. Plastik termasuk bahan diamagnetik.',
  },
];

export interface ClassificationItem {
  id: string;
  name: string;
  materialNote: string;
  category: MaterialCategory;
  feedback: string;
  emojiVisual: string;
}

export const MATERIAL_CLASSIFICATION_ITEMS: ClassificationItem[] = [
  {
    id: 'cls-paku',
    name: 'Paku Besi',
    materialNote: 'Terbuat dari besi',
    category: 'feromagnetik',
    feedback: 'Tepat! Besi adalah bahan feromagnetik yang ditarik sangat kuat oleh magnet.',
    emojiVisual: '🔩',
  },
  {
    id: 'cls-klip',
    name: 'Penjepit Kertas Baja',
    materialNote: 'Terbuat dari baja',
    category: 'feromagnetik',
    feedback: 'Betul! Baja adalah campuran besi sehingga termasuk bahan feromagnetik.',
    emojiVisual: '📎',
  },
  {
    id: 'cls-gunting',
    name: 'Bilah Gunting Besi',
    materialNote: 'Terbuat dari baja/besi',
    category: 'feromagnetik',
    feedback: 'Benar sekali! Bilah gunting dari baja ditarik kuat oleh magnet.',
    emojiVisual: '✂️',
  },
  {
    id: 'cls-jarum',
    name: 'Jarum Jahit',
    materialNote: 'Terbuat dari baja nikel',
    category: 'feromagnetik',
    feedback: 'Hebat! Besi dan nikel termasuk logam feromagnetik yang mudah menempel di magnet.',
    emojiVisual: '🪡',
  },
  {
    id: 'cls-kaleng',
    name: 'Kaleng Aluminium',
    materialNote: 'Logam aluminium',
    category: 'paramagnetik',
    feedback: 'Tepat! Aluminium adalah logam paramagnetik: hanya ditarik sangat lemah oleh magnet kuat dan tidak menempel pada magnet biasa.',
    emojiVisual: '🥫',
  },
  {
    id: 'cls-foil',
    name: 'Aluminium Foil',
    materialNote: 'Lembaran aluminium',
    category: 'paramagnetik',
    feedback: 'Bagus! Ingat ya, tidak semua logam ditarik kuat—aluminium termasuk bahan paramagnetik!',
    emojiVisual: '🧻',
  },
  {
    id: 'cls-platina',
    name: 'Cincin Platina',
    materialNote: 'Logam platina',
    category: 'paramagnetik',
    feedback: 'Benar! Platina tergolong bahan paramagnetik yang tertarik sangat lemah oleh magnet.',
    emojiVisual: '💍',
  },
  {
    id: 'cls-tembaga',
    name: 'Kawat Tembaga',
    materialNote: 'Logam tembaga',
    category: 'diamagnetik',
    feedback: 'Cerdas! Tembaga adalah contoh logam yang bersifat diamagnetik, tidak ditarik oleh magnet.',
    emojiVisual: '🪢',
  },
  {
    id: 'cls-kayu',
    name: 'Penggaris Kayu',
    materialNote: 'Bahan kayu',
    category: 'diamagnetik',
    feedback: 'Tepat! Kayu merupakan benda diamagnetik yang tidak ditarik magnet.',
    emojiVisual: '📏',
  },
  {
    id: 'cls-kaca',
    name: 'Gelas Kaca',
    materialNote: 'Bahan kaca',
    category: 'diamagnetik',
    feedback: 'Benar! Kaca bersifat diamagnetik sehingga tidak tertarik oleh magnet.',
    emojiVisual: '🥛',
  },
];

export interface MagnetShapeInfo {
  id: MagnetShapeId;
  name: string;
  description: string;
  dailyExample: string;
  colorTag: string;
}

export const MAGNET_SHAPES: MagnetShapeInfo[] = [
  {
    id: 'batang',
    name: 'Magnet Batang',
    description: 'Berbentuk persegi panjang seperti balok atau batang. Kutub Utara dan Selatan berada di kedua ujungnya.',
    dailyExample: 'Sering dipakai pada pintu lemari es, kunci lemari, dan percobaan di laboratorium sekolah.',
    colorTag: '#0284C7',
  },
  {
    id: 'ladam',
    name: 'Magnet Ladam (Tapal Kuda)',
    description: 'Melengkung menyerupai huruf U atau tapal kuda sehingga kedua kutubnya berdekatan dan gaya tariknya sangat kuat.',
    dailyExample: 'Dipakai untuk mengangkat benda logam berat di bengkel atau percobaan menarik paku.',
    colorTag: '#DC2626',
  },
  {
    id: 'jarum',
    name: 'Magnet Jarum',
    description: 'Berbentuk pipih dan runcing di kedua ujungnya seperti jarum sehingga mudah berputar bebas.',
    dailyExample: 'Digunakan sebagai penunjuk arah pada alat kompas.',
    colorTag: '#0D9488',
  },
  {
    id: 'silinder',
    name: 'Magnet Silinder',
    description: 'Berbentuk bulat memanjang seperti tabung atau pipa kecil.',
    dailyExample: 'Digunakan pada kunci pintu otomatis, dinamo kecil, dan mainan susun magnet.',
    colorTag: '#D97706',
  },
  {
    id: 'cakram',
    name: 'Magnet Cakram (Keping)',
    description: 'Berbentuk bulat pipih menyerupai uang koin atau kepingan.',
    dailyExample: 'Dipakai pada tempelan papan tulis magnet, tutup tas, dan alat kesehatan.',
    colorTag: '#7C3AED',
  },
  {
    id: 'cincin',
    name: 'Magnet Cincin',
    description: 'Berbentuk bulat pipih dengan lubang di bagian tengah seperti donat atau cincin.',
    dailyExample: 'Banyak dipasang pada bagian belakang speaker (pengeras suara) dan motor listrik.',
    colorTag: '#EA580C',
  },
];

export interface EverydayDevice {
  id: string;
  name: string;
  roomZone: string;
  magnetShapeUsed: string;
  howItWorks: string;
  benefit: string;
  position: { x: number; y: number };
}

export const EVERYDAY_MAGNET_DEVICES: EverydayDevice[] = [
  {
    id: 'kompas',
    name: 'Kompas',
    roomZone: 'Meja Penjelajah',
    magnetShapeUsed: 'Magnet Jarum',
    howItWorks:
      'Jarum magnet di dalam kompas berinteraksi dengan medan magnet Bumi sehingga ujung utaranya selalu mengarah ke kutub utara geografis.',
    benefit: 'Membantu pendaki, pelaut, dan penjelajah menentukan arah mata angin dengan tepat.',
    position: { x: 18, y: 58 },
  },
  {
    id: 'kulkas',
    name: 'Pintu Kulkas',
    roomZone: 'Dapur Pintar',
    magnetShapeUsed: 'Magnet Batang / Strip Karet Bermagnet',
    howItWorks:
      'Di dalam karet pinggiran pintu kulkas tersembunyi magnet yang menarik rangka besi badan kulkas.',
    benefit: 'Menjaga pintu kulkas tertutup rapat agar udara dingin tidak keluar dan makanan tetap segar.',
    position: { x: 82, y: 42 },
  },
  {
    id: 'speaker',
    name: 'Speaker / Pengeras Suara',
    roomZone: 'Sudut Multimedia',
    magnetShapeUsed: 'Magnet Cincin',
    howItWorks:
      'Magnet cincin bekerja sama dengan kumparan listrik untuk menggetarkan membran speaker sehingga menghasilkan gelombang bunyi.',
    benefit: 'Memperkeras suara musik, televisi, dan pengumuman di sekolah.',
    position: { x: 38, y: 30 },
  },
  {
    id: 'bel',
    name: 'Bel Listrik Sekolah',
    roomZone: 'Dinding Kelas',
    magnetShapeUsed: 'Elektromagnet (Kumparan & Besi)',
    howItWorks:
      'Saat tombol ditekan, arus listrik membuat besi menjadi magnet sementara yang menarik pemukul ke arah lonceng secara berulang.',
    benefit: 'Memberi tanda waktu masuk kelas, istirahat, atau tamu datang.',
    position: { x: 64, y: 24 },
  },
  {
    id: 'dinamo',
    name: 'Dinamo Sepeda',
    roomZone: 'Garasi Sains',
    magnetShapeUsed: 'Magnet Silinder / Batang',
    howItWorks:
      'Putaran roda sepeda memutar magnet di dekat kumparan kawat tembaga sehingga menghasilkan listrik untuk menyalakan lampu.',
    benefit: 'Menyalakan lampu sepeda di malam hari tanpa membutuhkan baterai sekali pakai.',
    position: { x: 48, y: 74 },
  },
  {
    id: 'kipas',
    name: 'Kipas Angin (Motor Listrik)',
    roomZone: 'Ruang Belajar',
    magnetShapeUsed: 'Magnet Melengkung / Motor Listrik',
    howItWorks:
      'Gaya tolak-menolak dan tarik-menarik antara magnet tetap dan kumparan berarus membuat poros baling-baling berputar kencang.',
    benefit: 'Mengubah energi listrik menjadi energi gerak untuk menyejukkan ruangan.',
    position: { x: 75, y: 72 },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'image-id',
    difficulty: 'mudah',
    prompt: 'Perhatikan gambar magnet yang sedang menarik paku di bawah ini. Jenis magnet apakah ini?',
    visualType: 'magnet-shape',
    visualValue: 'ladam',
    options: ['Magnet Keping', 'Magnet Batang', 'Magnet Ladam', 'Magnet Jarum'],
    correctAnswerIndex: 2,
    explanationCorrect:
      'Benar sekali! Bentuknya melengkung menyerupai huruf U atau tapal kuda, disebut Magnet Ladam.',
    explanationWrong:
      'Belum tepat. Perhatikan bentuknya yang melengkung seperti huruf U atau tapal kuda — itu adalah Magnet Ladam.',
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    difficulty: 'mudah',
    prompt: 'Apa yang terjadi jika dua magnet dengan kutub sejenis (misalnya Utara bertemu Utara) dipertemukan?',
    visualType: 'poles',
    visualValue: 'U-U',
    options: ['Tarik-menarik', 'Tolak-menolak', 'Saling diam saja', 'Melebur jadi satu'],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Tepat! Kutub yang senama (Utara-Utara atau Selatan-Selatan) akan selalu saling tolak-menolak.',
    explanationWrong:
      'Hampir benar! Ingat sifat magnet: kutub senama saling tolak-menolak, sedangkan kutub tidak senama saling tarik-menarik.',
  },
  {
    id: 'q3',
    type: 'multiple-choice',
    difficulty: 'mudah',
    prompt: 'Manakah benda yang memanfaatkan magnet sebagai penunjuk arah dalam kehidupan sehari-hari?',
    visualType: 'everyday',
    visualValue: 'kompas',
    options: ['Pisau dapur', 'Kompas', 'Termos air panas', 'Penggaris plastik'],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Betul! Kompas menggunakan magnet jarum yang dapat berputar bebas untuk menunjukkan arah Utara dan Selatan.',
    explanationWrong:
      'Belum tepat. Alat penunjuk arah yang di dalamnya terdapat magnet jarum adalah kompas.',
  },
  {
    id: 'q4',
    type: 'true-false',
    difficulty: 'mudah',
    prompt: 'Benar atau Salah: Semua benda yang terbuat dari logam pasti dapat ditarik kuat oleh magnet.',
    options: ['Benar, semua logam ditarik kuat', 'Salah, tidak semua logam ditarik kuat oleh magnet'],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Cerdas! Tidak semua logam ditarik kuat magnet. Besi dan baja ditarik kuat (feromagnetik), sedangkan aluminium (paramagnetik) dan tembaga/emas (diamagnetik) tidak menempel pada magnet biasa.',
    explanationWrong:
      'Hati-hati ya! Pernyataan itu salah karena tidak semua logam ditarik magnet—contohnya tembaga, emas, dan aluminium tidak menempel kuat pada magnet.',
  },
  {
    id: 'q5',
    type: 'multiple-choice',
    difficulty: 'sedang',
    prompt: 'Benda yang dapat ditarik sangat kuat oleh magnet, seperti paku besi dan penjepit kertas baja, digolongkan ke dalam bahan...',
    options: ['Diamagnetik', 'Paramagnetik', 'Feromagnetik', 'Elektrik'],
    correctAnswerIndex: 2,
    explanationCorrect:
      'Tepat sekali! Bahan yang ditarik kuat oleh magnet seperti besi, baja, nikel, dan kobalt disebut feromagnetik.',
    explanationWrong:
      'Yuk ingat lagi Misi 3: Fero = kuat (besi/baja), Para = lemah (aluminium), Dia = tidak ditarik (kayu/kaca/tembaga).',
  },
  {
    id: 'q6',
    type: 'case-study',
    difficulty: 'sedang',
    contextStory:
      'Ibu guru tanpa sengaja menjatuhkan sekotak jarum jahit ke dalam ember berisi pasir halus di taman sekolah.',
    prompt: 'Cara paling cepat dan aman untuk memisahkan jarum jahit dari pasir adalah...',
    options: [
      'Menyaringnya dengan tangan satu per satu',
      'Mengaduk pasir dengan sendok kayu',
      'Mendekatkan magnet batang ke atas pasir agar jarum tertarik',
      'Menyiram ember dengan air dingin',
    ],
    correctAnswerIndex: 2,
    explanationCorrect:
      'Keren! Jarum terbuat dari baja (feromagnetik) sedangkan pasir bersifat diamagnetik, sehingga magnet menarik jarum tanpa mengangkat pasirnya.',
    explanationWrong:
      'Coba pikirkan sifat kemagnetannya! Jarum terbuat dari baja yang ditarik magnet, sementara pasir tidak ditarik magnet.',
  },
  {
    id: 'q7',
    type: 'image-id',
    difficulty: 'sedang',
    prompt: 'Amati bentuk magnet pada gambar berikut. Magnet berbentuk bulat pipih dengan lubang di tengah ini adalah...',
    visualType: 'magnet-shape',
    visualValue: 'cincin',
    options: ['Magnet Jarum', 'Magnet Cincin', 'Magnet Silinder', 'Magnet Batang'],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Bagus! Magnet ini bernama Magnet Cincin karena berlubang di tengah seperti donat/cincin, biasa dipakai pada speaker.',
    explanationWrong:
      'Perhatikan lubang di bagian tengahnya! Bentuk seperti donat atau cincin ini disebut Magnet Cincin.',
  },
  {
    id: 'q8',
    type: 'true-false',
    difficulty: 'sedang',
    prompt: 'Benar atau Salah: Gaya magnet masih dapat bekerja menarik klip kertas meskipun di antara magnet dan klip ada selembar kertas tipis.',
    options: ['Benar, gaya magnet menembus penghalang tipis', 'Salah, magnet harus menempel langsung dulu'],
    correctAnswerIndex: 0,
    explanationCorrect:
      'Hebat! Salah satu sifat magnet adalah gayanya dapat bekerja tanpa bersentuhan langsung dan menembus benda tipis seperti kertas atau kaca.',
    explanationWrong:
      'Ternyata pernyataan itu Benar! Gaya tarik magnet dapat bekerja dari jarak dekat dan menembus penghalang non-magnetik yang tipis.',
  },
  {
    id: 'q9',
    type: 'matching',
    difficulty: 'tantangan',
    prompt: 'Cocokkan setiap benda sehari-hari di sebelah kiri dengan fungsi magnet yang tepat di sebelah kanan!',
    matchPairs: [
      { id: 'm-kulkas', left: 'Pintu Kulkas', right: 'Menutup rapat agar udara dingin terjaga' },
      { id: 'm-kompas', left: 'Kompas', right: 'Menunjukkan arah Utara dan Selatan' },
      { id: 'm-speaker', left: 'Speaker Musik', right: 'Menggetarkan membran penghasil bunyi' },
    ],
    explanationCorrect:
      'Luar biasa! Kamu berhasil menghubungkan setiap alat dengan manfaat magnetnya dengan sempurna.',
    explanationWrong:
      'Ada pasangan yang tertukar. Ingat: kulkas untuk menutup rapat, kompas untuk arah mata angin, dan speaker untuk menghasilkan suara.',
  },
  {
    id: 'q10',
    type: 'case-study',
    difficulty: 'tantangan',
    contextStory:
      'Siti mendekatkan kutub Utara magnet A ke ujung X sebuah magnet B yang tidak bertanda huruf. Ternyata kedua magnet langsung bergerak menempel dengan kuat!',
    prompt: 'Berdasarkan peristiwa tersebut, dapat disimpulkan bahwa ujung X pada magnet B adalah kutub...',
    options: [
      'Kutub Utara',
      'Kutub Selatan',
      'Tidak memiliki kutub',
      'Bukan magnet',
    ],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Analisis ilmiah yang sangat tepat! Karena tertarik kuat oleh kutub Utara, maka ujung X pasti merupakan kutub tidak senama, yaitu kutub Selatan.',
    explanationWrong:
      'Coba analisis lagi! Kutub Utara hanya akan menarik kuat kutub yang berbeda jenisnya, yaitu kutub Selatan.',
  },
  {
    id: 'q11',
    type: 'multiple-choice',
    difficulty: 'sedang',
    prompt: 'Kelompok benda di bawah ini yang seluruhnya bersifat diamagnetik (tidak ditarik magnet) adalah...',
    options: [
      'Paku besi, kertas, penghapus',
      'Pensil kayu, botol plastik, gelas kaca',
      'Klip baja, jarum, sendok besi',
      'Gunting baja, aluminium foil, batu',
    ],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Tepat! Kayu, plastik, dan kaca semuanya termasuk bahan diamagnetik yang tidak ditarik oleh magnet.',
    explanationWrong:
      'Periksa setiap benda di pilihan! Pastikan tidak ada besi, baja, atau jarum di dalamnya.',
  },
  {
    id: 'q12',
    type: 'case-study',
    difficulty: 'tantangan',
    contextStory:
      'Saat bersepeda di sore hari menjelang malam, lampu depan sepeda Edo menyala terang setiap kali roda sepedanya berputar meskipun tanpa baterai.',
    prompt: 'Komponen sepeda Edo yang memanfaatkan putaran magnet untuk menghasilkan listrik disebut...',
    options: ['Rem cakram', 'Dinamo sepeda', 'Rantai besi', 'Bel tangan'],
    correctAnswerIndex: 1,
    explanationCorrect:
      'Mantap, Ilmuwan Cilik! Dinamo sepeda memutar magnet di dekat kumparan kawat untuk menghasilkan arus listrik.',
    explanationWrong:
      'Benda yang menghasilkan listrik saat roda sepeda memutar magnet di dalamnya adalah dinamo sepeda.',
  },
];
