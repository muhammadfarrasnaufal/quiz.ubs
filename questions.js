/**
 * Dataset 30 Pertanyaan Quiz Calon Mahasiswa Baru Universitas Bani Saleh (UBS)
 * Terbagi ke dalam 6 Level dengan format bervariasi (Knowledge, Meme, Speed, Personality, Final Boss).
 */

const QUIZ_LEVELS = [
  {
    id: 1,
    name: "LEVEL 1 — PEMANASAN",
    badge: "🟢",
    description: "Icebreaker santai untuk menguji insting awal calon mahasiswa!",
    color: "#10B981"
  },
  {
    id: 2,
    name: "LEVEL 2 — UBS KNOWLEDGE",
    badge: "🟡",
    description: "Uji seberapa kenal kamu dengan kampus masa depanmu: Universitas Bani Saleh!",
    color: "#F59E0B"
  },
  {
    id: 3,
    name: "LEVEL 3 — GEN Z MOMENT",
    badge: "🔵",
    description: "Pemeriksaan mental & situasi paling relatable di dunia perkuliahan.",
    color: "#3B82F6"
  },
  {
    id: 4,
    name: "LEVEL 4 — KAMU COCOK JADI MAHASISWA?",
    badge: "🔥",
    description: "Eksplorasi role tugas kelompok, skill penting & cara kamu bertahan hidup.",
    color: "#EC4899"
  },
  {
    id: 5,
    name: "LEVEL 5 — FUTURE STUDENT",
    badge: "🚀",
    description: "Mindset inovator, organisasi, networking & problem solving di era modern.",
    color: "#8B5CF6"
  },
  {
    id: 6,
    name: "LEVEL MAESTRO — THE FINAL BOSS",
    badge: "👑",
    description: "Situasi darurat, tes kecepatan refleks, dosen online, dan pembuktian akhir!",
    color: "#EF4444"
  }
];

const QUESTIONS_DATA = [
  // ==================== LEVEL 1: PEMANASAN ====================
  {
    id: 1,
    levelId: 1,
    type: "personality",
    question: "Kalau kamu datang ke kampus tapi belum kenal siapa-siapa, mode kamu adalah…",
    options: [
      { key: "A", text: "Senyum ke semua orang, siapa tahu dapat teman 😎", trait: "social", reaction: "Bagus! Senyum itu modal utama networking kampus." },
      { key: "B", text: "Langsung cari Wi-Fi 📶", trait: "tech", reaction: "Prioritas nomor 1: Koneksi internet stabil. Valid!" },
      { key: "C", text: "Duduk sendiri sambil scroll TikTok", trait: "introvert", reaction: "Mode silent observer. Scroll FYP sambil pantau keadaan sekitar." },
      { key: "D", text: "Pulang karena “belum siap secara mental” 😭", trait: "meme", reaction: "Waduh, baru hari pertama udah mau balik ke kasur!" }
    ],
    correct: "A",
    isFreeform: false,
    quote: "“Tenang, kuliah itu bukan survival game. Teman bisa dicari.”",
    points: 100,
    category: "Social Skill"
  },
  {
    id: 2,
    levelId: 1,
    type: "personality",
    question: "Hari pertama kuliah, barang yang PALING wajib dibawa adalah…",
    options: [
      { key: "A", text: "Buku + alat tulis", trait: "studious", reaction: "Mahasiswa teladan terdeteksi sejak hari pertama!" },
      { key: "B", text: "Laptop/HP", trait: "tech", reaction: "Senjata tempur utama era digital!" },
      { key: "C", text: "Semangat", trait: "spiritual", reaction: "Semangat membara di awal semester itu penting." },
      { key: "D", text: "Powerbank karena hidup tanpa baterai adalah horor", trait: "survival", reaction: "Realistis! Baterai habis di kampus adalah malapetaka." }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Baterai 1% lebih menegangkan daripada ujian.” 😂",
    points: 100,
    category: "Campus Survival"
  },
  {
    id: 3,
    levelId: 1,
    type: "meme",
    question: "Kalau dosen bilang “minggu depan kita presentasi”, respons Gen Z biasanya…",
    options: [
      { key: "A", text: "Siap, Pak/Bu!", trait: "studious", reaction: "Mental baja! Dosen pasti bangga sama kamu." },
      { key: "B", text: "Langsung bikin PPT", trait: "proactive", reaction: "Gercep abis! template Canva langsung dibuka." },
      { key: "C", text: "“Kelompoknya siapa aja?” 👀", trait: "strategist", reaction: "Insting pertama: Memastikan beban kelompok tidak dipikul sendirian!" },
      { key: "D", text: "Screenshot kalender sambil berharap lupa", trait: "deadliner", reaction: "Doa Gen Z: Semoga dosennya ada agenda lain minggu depan." }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Yang terpenting bukan presentasinya, tapi siapa yang diajak kerjasama!”",
    points: 100,
    category: "Gen Z Instinct"
  },
  {
    id: 4,
    levelId: 1,
    type: "personality",
    question: "Kamu telat masuk kelas 5 menit. Apa yang dilakukan?",
    options: [
      { key: "A", text: "Masuk dengan percaya diri 😎", trait: "confident", reaction: "Confidence is key! Masuk seperti pembicara tamu." },
      { key: "B", text: "Menunggu sampai jam berikutnya", trait: "shy", reaction: "Sabar menanti di lorong sambil ngumpulin keberanian." },
      { key: "C", text: "Jalan pelan-pelan seolah tidak terjadi apa-apa", trait: "stealth", reaction: "Mode ninja diaktifkan, meluncur mulus ke kursi belakang." },
      { key: "D", text: "Kirim chat: “Pak/Bu, izin terlambat karena…” mikir alasan 10 menit", trait: "overthinking", reaction: "Mikir alasan 10 menit, padahal telatnya cuma 5 menit." }
    ],
    correct: "A",
    isFreeform: false,
    quote: "“Masuk dengan percaya diri adalah separuh dari kesuksesan.” 😎",
    points: 100,
    category: "Confidence Check"
  },
  {
    id: 5,
    levelId: 1,
    type: "personality",
    question: "Ketika tugas deadline malam ini, kamu biasanya…",
    options: [
      { key: "A", text: "Kerjakan dari jauh-jauh hari", trait: "disciplined", reaction: "Spesies langka yang hidupnya tenang dan damai!" },
      { key: "B", text: "Kerjakan sore", trait: "balanced", reaction: "Masih dalam batas aman dan waras." },
      { key: "C", text: "Kerjakan jam 22.00", trait: "adrenaline", reaction: "Mulai merasakan hembusan adrenalin deadline." },
      { key: "D", text: "Jam 23.58 baru berkata: “BISMILLAH”", trait: "deadliner", reaction: "Kecepatan mengetik 200 WPM bertenaga doa!" }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Yang penting tugas masuk. Jangan ditiru kalau mau hidup tenang.” 😂",
    points: 100,
    category: "Time Management"
  },

  // ==================== LEVEL 2: UBS KNOWLEDGE ====================
  {
    id: 6,
    levelId: 2,
    type: "knowledge",
    question: "Universitas Bani Saleh (UBS) berada di kota mana?",
    options: [
      { key: "A", text: "Bekasi", trait: "knowledge", reaction: "Tepat sekali! Kampus kebanggaan di Kota Bekasi dan sekitarnya." },
      { key: "B", text: "Bandung", trait: "lost", reaction: "Kejauhan sampai ke Kota Kembang!" },
      { key: "C", text: "Bogor", trait: "lost", reaction: "Salah kota nih, itu kota hujan." },
      { key: "D", text: "Depok", trait: "lost", reaction: "Bukan di Depok ya!" }
    ],
    correct: "A",
    isFreeform: false,
    quote: "“Kalau jawab Bandung, mungkin GPS kamu perlu update.” 😂",
    points: 120,
    category: "UBS Knowledge"
  },
  {
    id: 7,
    levelId: 2,
    type: "knowledge",
    question: "Kalau kamu ingin mengetahui informasi resmi tentang UBS, sumber paling aman adalah…",
    options: [
      { key: "A", text: "Katanya teman", trait: "rumor", reaction: "Teman kamu juga dengar dari orang lain!" },
      { key: "B", text: "Komentar TikTok random", trait: "rumor", reaction: "Algoritma TikTok tidak menjamin kebenaran prodi." },
      { key: "C", text: "Website resmi UBS & PMB", trait: "knowledge", reaction: "100% Akurat! Info prodi, beasiswa, dan pendaftaran lengkap di website resmi." },
      { key: "D", text: "Grup WhatsApp keluarga", trait: "rumor", reaction: "Isinya link hoax dan ucapan selamat pagi." }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Omongan grup WA: 50% informasi, 50% ‘katanya’.” 😭",
    points: 120,
    category: "Information Literacy"
  },
  {
    id: 8,
    levelId: 2,
    type: "knowledge",
    question: "Mau memilih program studi di UBS. Langkah paling bijak adalah…",
    options: [
      { key: "A", text: "Pilih berdasarkan nama yang paling keren", trait: "impulsive", reaction: "Nama keren belum tentu cocok dengan bakatmu!" },
      { key: "B", text: "Ikut teman", trait: "follower", reaction: "Jangan ikut-ikutan teman, masa depanmu kamu yang tentukan." },
      { key: "C", text: "Cek informasi prodi dan sesuaikan dengan minat", trait: "smart", reaction: "Langkah cerdas! Belajar sesuai passion bikin kuliah menyenangkan." },
      { key: "D", text: "Pilih yang katanya tugasnya sedikit", trait: "myth", reaction: "Mana ada kuliah tanpa tugas!" }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Plot twist: semua prodi tetap ada tugas.” 😭",
    points: 120,
    category: "Career Planning"
  },
  {
    id: 9,
    levelId: 2,
    type: "knowledge",
    question: "Kamu belum tahu mau masuk prodi apa. Yang sebaiknya dilakukan?",
    options: [
      { key: "A", text: "Panik", trait: "panic", reaction: "Tarik napas dalam-dalam, jangan panik dulu!" },
      { key: "B", text: "Tanya teman", trait: "follower", reaction: "Tanya teman boleh, tapi kenali diri sendiri dulu." },
      { key: "C", text: "Cari informasi prodi dan kenali minat diri", trait: "smart", reaction: "Mantap! Konsultasikan juga dengan tim PMB UBS untuk rekomendasi jurusan." },
      { key: "D", text: "Pilih secara random seperti spin wheel", trait: "gambler", reaction: "Kuliah 4 tahun kok dipasrahkan ke roda keberuntungan!" }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Masa depan bukan undian gacha, kenali potensi terbaikmu!” ✨",
    points: 120,
    category: "Self Discovery"
  },
  {
    id: 10,
    levelId: 2,
    type: "knowledge",
    question: "Kalau kamu tertarik dunia teknologi, langkah pertama adalah…",
    options: [
      { key: "A", text: "Langsung beli robot 🤖", trait: "unrealistic", reaction: "Beli robotnya gampang, ilmunya yang harus dipelajari!" },
      { key: "B", text: "Cari program studi yang relevan di UBS (Fakultas Sains & Teknologi / TI)", trait: "tech", reaction: "Tepat! Masuk ke prodi IT/Teknologi UBS untuk dapat kurikulum terstruktur & fasilitas lab modern." },
      { key: "C", text: "Nonton tutorial 5 menit lalu tidur", trait: "sloth", reaction: "Tutorial 5 menit, mimpi jadi hacker 8 jam." },
      { key: "D", text: "Bilang “aku anak IT” tanpa belajar coding", trait: "posers", reaction: "Gelar anak IT baru sah kalau udah pusing debug kode." }
    ],
    correct: "B",
    isFreeform: false,
    quote: "“Mengaku anak IT ≠ otomatis bisa memperbaiki Wi-Fi.” 😂",
    points: 120,
    category: "Technology Path"
  },

  // ==================== LEVEL 3: GEN Z MOMENT ====================
  {
    id: 11,
    levelId: 3,
    type: "personality",
    question: "Dosen: “Ada yang mau bertanya?”\n\nKamu:",
    options: [
      { key: "A", text: "Angkat tangan", trait: "active", reaction: "Keberanian luar biasa! Dosen langsung ingat namamu." },
      { key: "B", text: "Menunduk sambil pura-pura mencatat", trait: "stealth", reaction: "Jurus kamuflase legendaris seluruh mahasiswa Indonesia." },
      { key: "C", text: "Tatap teman berharap dia bertanya", trait: "telepathy", reaction: "Komunikasi batin: 'Bro, cepetan tanya biar kita boleh pulang!'" },
      { key: "D", text: "Tiba-tiba ingin menghilang dari muka bumi", trait: "drama", reaction: "Mendadak ingin punya pintu ke mana saja milik Doraemon." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Tidak ada jawaban salah. Ini hanya pemeriksaan mental.” 😂",
    points: 100,
    category: "Classroom Dynamics"
  },
  {
    id: 12,
    levelId: 3,
    type: "meme",
    question: "Ketika dosen bilang “tugas ini mudah kok”...",
    options: [
      { key: "A", text: "Tenang", trait: "naive", reaction: "Kepolosan yang patut diapresiasi." },
      { key: "B", text: "Optimis", trait: "positive", reaction: "Sikap positif selalu membawa berkah." },
      { key: "C", text: "Curiga", trait: "critical", reaction: "Insting tajam! 'Mudah' menurut dosen berpotensi bikin begadang." },
      { key: "D", text: "Langsung buka ChatGPT", trait: "ai_user", reaction: "AI asisten setia Gen Z langsung standby di tab browser!" }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Kata 'mudah' dari dosen adalah misteri terbesar di dunia kampus.” 😂",
    points: 100,
    category: "Dosen Logic"
  },
  {
    id: 13,
    levelId: 3,
    type: "meme",
    question: "Ketika Wi-Fi kampus tiba-tiba mati saat tugas belum tersimpan…",
    options: [
      { key: "A", text: "Tetap tenang", trait: "zen", reaction: "Ketenangan tingkat dewa." },
      { key: "B", text: "Restart laptop", trait: "tech", reaction: "Solusi klasik: kalau rusak, matikan lalu nyalakan lagi." },
      { key: "C", text: "Cek Wi-Fi", trait: "practical", reaction: "Langsung ganti ke tethering HP pribadi." },
      { key: "D", text: "Mengucapkan: “YA ALLAH JANGAN SAMPAI…”", trait: "panic", reaction: "Detak jantung naik 300 BPM secara mendadak!" }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Ctrl + S adalah penyelamat hidup nomor satu mahasiswa.” 💾",
    points: 100,
    category: "Digital Panic"
  },
  {
    id: 14,
    levelId: 3,
    type: "meme",
    question: "Teman bilang: “Bro, tugas udah?”\n\nKamu:",
    options: [
      { key: "A", text: "“Udah.”", trait: "disciplined", reaction: "Jawaban yang membuat temanmu langsung insecure." },
      { key: "B", text: "“Belum.”", trait: "honest", reaction: "Jujur dan mencari teman seperjuangan." },
      { key: "C", text: "“Tugas apa?” 💀", trait: "clueless", reaction: "Kengerian sejati! Jantung langsung melompat keluar." },
      { key: "D", text: "Langsung mode pesawat", trait: "escapist", reaction: "Menghindari kenyataan dengan memutus sinyal dunia luar." }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Kalimat terseram di kampus bukan cerita hantu, tapi: 'Tugas apa?'” 💀",
    points: 100,
    category: "Student Horror"
  },
  {
    id: 15,
    levelId: 3,
    type: "personality",
    question: "Kalau masuk kelas pagi jam 07.30, kamu adalah tipe…",
    options: [
      { key: "A", text: "Bangun jam 05.00", trait: "early_bird", reaction: "Mandiri, segar, dan siap menyerap ilmu!" },
      { key: "B", text: "Bangun jam 06.00", trait: "normal", reaction: "Ritme normal dengan estimasi perjalanan matang." },
      { key: "C", text: "Alarm bunyi → snooze → snooze → snooze", trait: "snoozer", reaction: "Pertarungan abadi antara niat kuliah vs kasur empuk." },
      { key: "D", text: "“Hadir secara spiritual”", trait: "astral", reaction: "Raga di kursi kelas, tapi nyawa masih di alam mimpi." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Yang penting jangan cuma hadir secara spiritual.” 😭",
    points: 100,
    category: "Morning Routine"
  },

  // ==================== LEVEL 4: KAMU COCOK JADI MAHASISWA? ====================
  {
    id: 16,
    levelId: 4,
    type: "personality",
    question: "Kalau mendapat tugas kelompok, kamu biasanya menjadi…",
    options: [
      { key: "A", text: "Ketua (pembagi tugas & koordinator)", trait: "leader", reaction: "Jiwa kepemimpinan yang tangguh dan siap mengarahkan tim!" },
      { key: "B", text: "Desainer (bikin PPT cantik & visual keren)", trait: "designer", reaction: "Estetika slide presentasi ada di tangan ahlinya!" },
      { key: "C", text: "Presenter (jago ngomong & public speaking)", trait: "presenter", reaction: "Bintang panggung yang siap memukau dosen dan audiens!" },
      { key: "D", text: "Orang yang muncul saat deadline 💀", trait: "ghost", reaction: "Si 'pemberi semangat moral' dan tukang beli konsumsi." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Setiap kelompok butuh sinergi. Asal jangan jadi beban kelompok!” 🤝",
    points: 100,
    category: "Team Role"
  },
  {
    id: 17,
    levelId: 4,
    type: "personality",
    question: "Kalau presentasi di depan kelas…",
    options: [
      { key: "A", text: "Santai, sudah menguasai materi", trait: "confident", reaction: "Bagus! Public speaking terlatih bikin nilai A meluncur." },
      { key: "B", text: "Sedikit nervous tapi tetap jalan", trait: "normal", reaction: "Manusiawi! Nervous wajar, yang penting tetap tampil maksimal." },
      { key: "C", text: "Tangan dingin & keringat dingin", trait: "anxious", reaction: "Sensasi AC ruangan terasa 10x lebih beku!" },
      { key: "D", text: "PPT tiba-tiba terlihat seperti bahasa alien 👽", trait: "blackout", reaction: "Mendadak lupa semua materi yang semalam dibaca." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Latihan dan jam terbang di UBS bakal bikin public speaking kamu makin gacor!” 🎤",
    points: 100,
    category: "Public Speaking"
  },
  {
    id: 18,
    levelId: 4,
    type: "personality",
    question: "Skill mahasiswa yang paling penting menurutmu?",
    options: [
      { key: "A", text: "Public speaking", trait: "communication", reaction: "Skill komunikasi membuka banyak peluang karier!" },
      { key: "B", text: "Problem solving", trait: "analytical", reaction: "Kemampuan mencari solusi kreatif adalah pondasi sarjana." },
      { key: "C", text: "Time management", trait: "organization", reaction: "Mengatur waktu antara tugas, organisasi, dan nongkrong." },
      { key: "D", text: "Bisa bertahan hidup sampai akhir semester 😭", trait: "survival", reaction: "Skill bertahan hidup (survival) jangan disepelekan!" }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Semua benar. Yang terakhir jangan disepelekan.” 😂",
    points: 100,
    category: "Essential Skills"
  },
  {
    id: 19,
    levelId: 4,
    type: "personality",
    question: "Kalau mendapat nilai bagus setelah belajar semalaman…",
    options: [
      { key: "A", text: "Bersyukur", trait: "grateful", reaction: "Alhamdulillah! Rasa syukur melapangkan dada." },
      { key: "B", text: "Senang dan makin semangat", trait: "motivated", reaction: "Validasi bahwa usaha keras selalu terbayar lunas!" },
      { key: "C", text: "Screenshot nilai untuk kenang-kenangan", trait: "archivist", reaction: "Disimpan rapi di galeri album pencapaian hidup." },
      { key: "D", text: "Upload story: “Alhamdulillah, hasil tidak mengkhianati begadang.”", trait: "flexer", reaction: "Flexing positif untuk membakar motivasi followers!" }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Usaha keras + doa tidak akan pernah mengkhianati hasil!” 🌟",
    points: 100,
    category: "Achievement"
  },
  {
    id: 20,
    levelId: 4,
    type: "personality",
    question: "Kalau mendapat nilai kurang bagus…",
    options: [
      { key: "A", text: "Evaluasi diri dan cari tahu letak kesalahan", trait: "growth", reaction: "Mindset mahasiswa jempolan! Terus berkembang." },
      { key: "B", text: "Belajar lagi lebih giat", trait: "resilient", reaction: "Bangkit kembali dengan persiapan yang lebih matang." },
      { key: "C", text: "Tanya dosen untuk perbaikan/remedial", trait: "proactive", reaction: "Komunikasi proaktif dengan dosen itu kunci sukses." },
      { key: "D", text: "“Sistemnya yang salah.” 😭", trait: "coping", reaction: "Menyalahkan algoritma semesta sebagai mekanisme pertahanan diri." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Evaluasi dulu, menyalahkan sistem belakangan.” 😂",
    points: 100,
    category: "Resilience"
  },

  // ==================== LEVEL 5: FUTURE STUDENT ====================
  {
    id: 21,
    levelId: 5,
    type: "knowledge",
    question: "Kuliah bukan hanya soal nilai. Salah satu hal penting yang bisa dikembangkan adalah…",
    options: [
      { key: "A", text: "Networking (koneksi & relasi)", trait: "social", reaction: "Relasi kampus sering jadi pintu gerbang karier masa depan!" },
      { key: "B", text: "Hard skill & soft skill", trait: "growth", reaction: "Keahlian nyata yang dicari industri kerja modern." },
      { key: "C", text: "Pengalaman organisasi & kepemimpinan", trait: "leader", reaction: "Asah mental dan manajemen tim lewat kegiatan kampus." },
      { key: "D", text: "Semuanya benar", trait: "mastery", reaction: "Tepat sekali! Universitas Bani Saleh mendukung pengembangan holistik mahasiswa." }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Kampus adalah laboratorium terbaik untuk mengasah potensi 360 derajat!” 🚀",
    points: 150,
    category: "Holistic Development"
  },
  {
    id: 22,
    levelId: 5,
    type: "knowledge",
    question: "Kalau kamu ingin aktif dan berprestasi di kampus, kamu bisa mencoba…",
    options: [
      { key: "A", text: "Organisasi mahasiswa (BEM, Hima, dll)", trait: "leader", reaction: "Wadah menyuarakan aspirasi dan manajemen organisasi." },
      { key: "B", text: "Kepanitiaan acara kampus", trait: "teamwork", reaction: "Serunya bikin event besar bareng rekan-rekan mahasiswa." },
      { key: "C", text: "Komunitas minat & bakat / UKM", trait: "hobby", reaction: "Salurkan bakat seni, olahraga, dan teknologi." },
      { key: "D", text: "Semuanya", trait: "mastery", reaction: "Sempurna! Ekosistem kegiatan di UBS sangat terbuka untuk kamu yang aktif." }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Jadilah mahasiswa aktif yang memberi dampak positif bagi sekitar!” ✨",
    points: 150,
    category: "Campus Life"
  },
  {
    id: 23,
    levelId: 5,
    type: "knowledge",
    question: "Kamu punya ide teknologi atau inovasi yang keren. Apa yang sebaiknya dilakukan?",
    options: [
      { key: "A", text: "Simpan di Notes HP sampai terlupakan", trait: "passive", reaction: "Sayang banget kalau cuma numpuk di memo!" },
      { key: "B", text: "Ceritakan ke teman tanpa eksekusi", trait: "talker", reaction: "Ide tanpa eksekusi cuma jadi wacana ngopi." },
      { key: "C", text: "Kembangkan menjadi project / prototype bersama dosen & teman", trait: "innovator", reaction: "Brilian! Di UBS kamu bisa kolaborasi bikin project nyata dan karya ilmiah." },
      { key: "D", text: "Tunggu sampai orang lain membuatnya 😭", trait: "regret", reaction: "Nanti nyesel pas lihat ide kamu viral dibikin orang lain." }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Ide terbaik adalah ide yang dieksekusi dan memberi manfaat.” 💡",
    points: 150,
    category: "Innovation"
  },
  {
    id: 24,
    levelId: 5,
    type: "knowledge",
    question: "Kalau kamu menemukan masalah di sekitarmu, mindset mahasiswa yang bagus adalah…",
    options: [
      { key: "A", text: "“Yaudah.”", trait: "apathetic", reaction: "Pasrah tanpa usaha perubahan." },
      { key: "B", text: "“Bukan urusan gue.”", trait: "individualist", reaction: "Cuek dengan kondisi lingkungan." },
      { key: "C", text: "“Bisa nggak ya dibuat solusi / solutif?”", trait: "solution_maker", reaction: "Luar biasa! Ini adalah DNA mahasiswa sejati sebagai agent of change." },
      { key: "D", text: "“Upload dulu ke story.”", trait: "viral_seeker", reaction: "Viral nomor satu, solusi nomor sekian." }
    ],
    correct: "C",
    isFreeform: false,
    quote: "“Mahasiswa adalah penggerak perubahan dan pencipta solusi nyata!” 🏆",
    points: 150,
    category: "Problem Solver"
  },

  // ==================== LEVEL MAESTRO (BOSS MODE) ====================
  {
    id: 25,
    levelId: 6,
    type: "speed",
    isTimed: true,
    timeLimit: 10,
    question: "🚨 SITUASI DARURAT\n\nLaptop tinggal 2%.\nCharger tertinggal.\nDosen bilang:\n“Presentasi kelompok kamu berikutnya.”\n\nApa responsmu?",
    options: [
      { key: "A", text: "Pinjam charger teman secepat kilat", trait: "resourceful", reaction: "Manuver lincah! Selalu ada teman baik dengan charger yang pas." },
      { key: "B", text: "Cari colokan terdekat", trait: "tactical", reaction: "Mata langsung menyeken setiap sudut dinding kelas!" },
      { key: "C", text: "Berdoa semoga baterai tahan 5 menit", trait: "spiritual", reaction: "Mode hemat baterai + tingkat kecerahan 0% + jalur langit." },
      { key: "D", text: "“Ya Allah, kalau ini ujian, saya siap.”", trait: "dramatic", reaction: "Menyerahkan diri pada takdir semesta dengan pasrah." }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Yang penting jangan D doang! Usaha dulu sampai titik 1% terakhir.” 😂",
    points: 200,
    category: "Emergency Reflex"
  },
  {
    id: 26,
    levelId: 6,
    type: "speed",
    isTimed: true,
    timeLimit: 8,
    question: "🧠 TES KECEPATAN (SPEED CHALLENGE)\n\nDosen mengatakan:\n“Tugas dikumpulkan HARI INI.”\n\nOtak kamu:\nLoading...",
    options: [
      { key: "A", text: "10%", trait: "slow", reaction: "Masih memproses kata-kata dosen..." },
      { key: "B", text: "50%", trait: "half", reaction: "Separuh sadar, separuh kaget." },
      { key: "C", text: "99%", trait: "hyper", reaction: "Hampir meledak tapi siap tancap gas!" },
      { key: "D", text: "ERROR 404: MOTIVATION NOT FOUND 🤣", trait: "meme", reaction: "Sistem mengalami restart darurat akibat lonjakan deadline!" }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Otak: 'Error 404', tapi tangan tetap ngetik secepat kilat!” ⚡",
    points: 200,
    category: "Speed Reflex"
  },
  {
    id: 27,
    levelId: 6,
    type: "meme",
    question: "📱 NOTIFIKASI MISTERIUS\n\nKamu sedang tidur nyenyak.\nTiba-tiba HP berbunyi:\n“Grup Kelas — 47 pesan baru.”\n\nHal pertama yang kamu pikirkan:",
    options: [
      { key: "A", text: "Ada tugas baru yang mendadak", trait: "anxious", reaction: "Ketakutan klasik mahasiswa di tengah malam." },
      { key: "B", text: "Ada perubahan jadwal kuliah", trait: "practical", reaction: "Harapan: semoga kelas pagi diganti siang." },
      { key: "C", text: "Ada drama antar mahasiswa", trait: "spill_tea", reaction: "Jiwa detektif kepo langsung terbangun 100%!" },
      { key: "D", text: "“Semoga bukan semuanya penting.” 😂", trait: "optimist", reaction: "Membuka grup sambil berdoa isinya cuma stiker dan meme." }
    ],
    correct: "D",
    isFreeform: false,
    quote: "“Biasanya 45 chat isinya stiker, 2 chat sisanya info penting.” 😂",
    points: 150,
    category: "Midnight Thrill"
  },
  {
    id: 28,
    levelId: 6,
    type: "speed",
    isTimed: true,
    timeLimit: 8,
    question: "👀 DOSEN ONLINE (QUICK CALLOUT)\n\nKamera Zoom/Meet kamu mati.\nDosen:\n“Coba kameranya dinyalakan sekarang.”\n\nKamu:",
    options: [
      { key: "A", text: "Langsung nyalakan dengan senyum siap kuliah", trait: "ready", reaction: "Keren! Siap sedia dalam segala situasi kuliah online." },
      { key: "B", text: "Pura-pura koneksi bermasalah: 'Halo Pak putus-putus'", trait: "stealth", reaction: "Trik akting legendaris era kuliah daring!" },
      { key: "C", text: "Panik mencari kemeja/jilbab terdekat", trait: "panic", reaction: "Gerakan kilat memakai pakaian rapi dalam 3 detik!" },
      { key: "D", text: "Berharap dosen salah sebut nama", trait: "escapist", reaction: "Duduk mematung berharap invisible mode menyala." }
    ],
    correct: "A",
    isFreeform: false,
    quote: "“Kuliah online: Atas kemeja rapi, bawah celana tidur santai.” 😭",
    points: 200,
    category: "Online Class Reflex"
  },
  {
    id: 29,
    levelId: 6,
    type: "boss",
    question: "💀 FINAL BOSS: THE ULTIMATE SCHEDULE\n\nBesok:\n- Ujian Semester\n- Presentasi Kelompok\n- Pengumpulan Tugas Akhir\n- Rapat Organisasi\n\nHari ini kamu:",
    options: [
      { key: "A", text: "Membuat jadwal prioritas & timeline eksekusi", trait: "strategist", reaction: "Taktik jitu! Mengatur strategi manajemen waktu level maestro." },
      { key: "B", text: "Mengerjakan satu-satu dengan fokus penuh", trait: "focused", reaction: "Fokus adalah kekuatan super! Step by step sampai tuntas." },
      { key: "C", text: "Panik berputar-putar di kamar", trait: "panic", reaction: "Energi habis terpakai untuk panik daripada ngerjain." },
      { key: "D", text: "Rebahan dulu untuk mengumpulkan energi kosmik", trait: "sloth", reaction: "Rebahan 5 menit berlanjut mimpi 5 jam!" }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“Selamat datang di kehidupan mahasiswa. Tenang, kamu pasti bisa melewatinya!” 💪",
    points: 250,
    category: "Boss Management"
  },
  {
    id: 30,
    levelId: 6,
    type: "final",
    question: "🏆 FINAL QUESTION\n\nSetelah melihat semua pertanyaan tadi...\nApakah kamu siap menjadi mahasiswa Universitas Bani Saleh (UBS)?",
    options: [
      { key: "A", text: "SIAP BANGET! Let's Go! 🔥", trait: "champion", reaction: "LUAR BIASA! Semangat membara calon mahasiswa sukses!" },
      { key: "B", text: "Siap, tapi agak nervous 😭", trait: "humble", reaction: "Wajar banget! Di UBS kamu akan dibimbing bersama dosen & teman suportif." },
      { key: "C", text: "Masih mikir & eksplor prodi", trait: "thinker", reaction: "Bagus! Cek info prodi dan konsultasikan dengan tim PMB UBS sekarang." },
      { key: "D", text: "Aku cuma datang karena quiz-nya seru 😂", trait: "entertainer", reaction: "Terima kasih sudah main! Tapi siapa tahu UBS adalah jodoh kampusmu!" }
    ],
    correct: "any",
    isFreeform: true,
    quote: "“WELCOME TO YOUR FUTURE 🚀 Universitas Bani Saleh Siap Menyambutmu!”",
    points: 300,
    category: "Final Destination"
  }
];

const STUDENT_ARCHETYPES = {
  maestro: {
    id: "maestro",
    title: "👑 The Maestro All-Rounder",
    tagline: "Kandidat Mahasiswa Legenda UBS",
    badgeIcon: "👑",
    desc: "Kamu punya keseimbangan sempurna antara kecerdasan akademik, adaptasi sosial, dan kesiapan mental menghadapi tantangan kuliah. Calon pemimpin organisasi dan mahasiswa berprestasi!",
    color: "#F59E0B",
    stats: { knowledge: 98, survival: 95, social: 92, innovation: 96 }
  },
  tech_visionary: {
    id: "tech_visionary",
    title: "⚡ The Tech Visionary & Problem Solver",
    tagline: "Inovator Masa Depan",
    badgeIcon: "⚡",
    desc: "Otakmu selalu berputar mencari solusi digital dan inovasi teknologi. Sangat cocok mendalami sains, teknologi informasi, atau sistem kesehatan modern di UBS!",
    color: "#06B6D4",
    stats: { knowledge: 92, survival: 88, social: 84, innovation: 99 }
  },
  deadline_master: {
    id: "deadline_master",
    title: "🎯 The Clutch Deadliner Pro",
    tagline: "Penyintas Adrenalin 23:58",
    badgeIcon: "🎯",
    desc: "Baterai 1%, deadline 2 menit lagi, laptop panas? Kamu tetap tenang dan berhasil submit tugas tepat waktu dengan bismillah! Adaptif dan punya mental baja.",
    color: "#EC4899",
    stats: { knowledge: 86, survival: 100, social: 90, innovation: 85 }
  },
  social_influencer: {
    id: "social_influencer",
    title: "🤝 The Campus Influencer & Connector",
    tagline: "Magnet Relasi & Public Speaking",
    badgeIcon: "🤝",
    desc: "Baru masuk kampus langsung kenal satu fakultas. Kemampuan komunikasi dan networking kamu luar biasa, siap jadi ketua panitia acara besar kampus!",
    color: "#10B981",
    stats: { knowledge: 88, survival: 90, social: 99, innovation: 88 }
  },
  strategic_scholar: {
    id: "strategic_scholar",
    title: "🧠 The Strategic UBS Scholar",
    tagline: "Perencana Masa Depan yang Matang",
    badgeIcon: "🧠",
    desc: "Kamu teliti, suka riset resmi, dan punya visi jelas untuk masa depan. Kuliah di UBS akan menjadi batu loncatan terhebat untuk karier profesionalmu!",
    color: "#8B5CF6",
    stats: { knowledge: 96, survival: 85, social: 87, innovation: 91 }
  }
};
