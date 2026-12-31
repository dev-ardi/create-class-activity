import type { ActivityTemplate } from "./types.ts";

export const ACTIVITY_CATALOG: ActivityTemplate[] = [
  // ======================== FUN / PLAYFUL ========================
  {
    id: "fun-gesture-check",
    title: "Tebak Isyarat Kilat",
    category: "fun",
    mechanism: "movement-signal",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 5,
    summary:
      "Siswa merespons pertanyaan pemantik tentang {topic} menggunakan isyarat tangan atau pose singkat agar fokus dan energi kelas langsung naik.",
    goal: "Membangun kesiapan belajar dan memetakan pemahaman awal siswa terhadap {topic} secara menyenangkan.",
    materials: "Tidak ada alat khusus",
    steps: [
      {
        instruction:
          "Jelaskan tiga kode isyarat sederhana: acungkan jempol (paham/setuju), tangan terbuka mendatar (ragu-ragu), atau tangan menyilang (belum tahu).",
        minutes: 1,
      },
      {
        instruction:
          "Bacakan 4 sampai 5 pernyataan singkat terkait {topic} pada pelajaran {subject}. Minta seluruh siswa menunjukkan isyarat serentak setelah hitungan ketiga.",
        minutes: 3,
      },
      {
        instruction:
          "Ajak 1 sampai 2 siswa menjelaskan singkat alasan pilihan isyaratnya, lalu kaitkan ke {objective}.",
        minutes: 1,
      },
    ],
    teacherPrompts: [
      "Setelah hitungan ketiga, tunjukkan isyarat untuk pernyataan ini: menurutmu, {topic} sudah sering kita temui di kehidupan sehari-hari.",
      "Yang memilih tangan terbuka, bagian mana dari {topic} yang masih membuatmu penasaran?",
    ],
    expectedOutcome:
      "Seluruh siswa berpartisipasi aktif dan guru memperoleh gambaran cepat kesiapan awal kelas terhadap {topic}.",
  },
  {
    id: "fun-word-chain",
    title: "Estafet Kata Terhubung",
    category: "fun",
    mechanism: "word-association",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 5,
    summary:
      "Siswa menyambung kata kunci yang berhubungan dengan {topic} secara bergiliran dalam tempo cepat seperti permainan estafet.",
    goal: "Mengaktifkan kosakata dan memori awal siswa sebelum masuk ke inti {subject}.",
    materials: "Tidak ada alat khusus",
    materialAlternative: "Opsional: satu spidol atau bola kertas kecil sebagai penanda giliran.",
    steps: [
      {
        instruction:
          "Tulis satu kata pemantik utama dari {topic} di papan tulis sebagai titik awal.",
        minutes: 1,
      },
      {
        instruction:
          "Minta siswa secara bergiliran menyebutkan satu kata yang berkaitan tanpa mengulang kata sebelumnya dalam batas waktu 3 detik per orang.",
        minutes: 3,
      },
      {
        instruction:
          "Catat beberapa kata paling menarik di papan tulis dan tunjukkan hubungannya dengan {objective}.",
        minutes: 1,
      },
    ],
    teacherPrompts: [
      "Kata awal kita adalah {topic}. Siapa yang bisa menyambung satu kata pertama dalam tiga detik?",
      "Dari semua kata yang muncul tadi, mana yang paling sering kita dengar di kelas {subject}?",
    ],
    expectedOutcome:
      "Terkumpul daftar kata kunci awal yang relevan dan siswa mulai terhubung secara mental dengan {topic}.",
  },
  {
    id: "fun-doodle-30",
    title: "Sketsa 30 Detik",
    category: "fun",
    mechanism: "quick-sketch",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Siswa menggambar simbol atau sketsa sederhana tentang apa yang langsung terbayang saat mendengar {topic}, lalu teman sebangku menebak maknanya.",
    goal: "Menstimulasi imajinasi dan asosiasi visual siswa terhadap {topic}.",
    materials: "Kertas catatan/buku tulis dan alat tulis siswa.",
    materialAlternative: "Jika waktu sangat singkat, siswa dapat menggambar cepat di papan tulis mini atau punggung buku.",
    steps: [
      {
        instruction:
          "Minta siswa menyiapkan setengah halaman kertas kosong dan jelaskan bahwa keindahan gambar tidak dinilai.",
        minutes: 1,
      },
      {
        instruction:
          "Beri waktu 30 detik sampai 1 menit bagi siswa menggambar satu simbol atau benda yang menggambarkan {topic}.",
        minutes: 2,
      },
      {
        instruction:
          "Siswa menukar kertas dengan teman sebangku dan menebak makna gambar tersebut secara bergantian.",
        minutes: 4,
      },
      {
        instruction:
          "Minta dua pasangan membagikan simbol paling unik ke kelas, lalu hubungkan ke {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Gambar saja bentuk paling sederhana. Apa satu hal yang langsung muncul di pikiranmu tentang {topic}?",
      "Coba tebak dari gambar temanmu: mengapa ia memilih simbol itu untuk {topic}?",
    ],
    expectedOutcome:
      "Siswa mampu mengaitkan {topic} dengan representasi visual sederhana dan memulai percakapan santai.",
  },
  {
    id: "fun-three-clues",
    title: "Tebak Tiga Petunjuk",
    category: "fun",
    mechanism: "riddle-guess",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Guru memberi tiga petunjuk bertahap dari yang umum hingga spesifik agar siswa menebak konsep kunci dari {topic}.",
    goal: "Membangun rasa ingin tahu sejak menit pertama dan memancing partisipasi spontan.",
    materials: "3 petunjuk singkat yang disiapkan guru (boleh dibacakan atau ditulis di papan).",
    steps: [
      {
        instruction:
          "Sampaikan aturan main: siswa hanya boleh menebak setelah setiap petunjuk selesai dibacakan.",
        minutes: 1,
      },
      {
        instruction:
          "Bacakan petunjuk pertama yang bersifat umum, beri jeda 20 detik, lalu tampung 2 sampai 3 tebakan.",
        minutes: 3,
      },
      {
        instruction:
          "Lanjutkan petunjuk kedua dan ketiga yang makin mengerucut hingga siswa menemukan jawabannya.",
        minutes: 4,
      },
      {
        instruction:
          "Ungkap jawaban akhir dan kaitkan langsung dengan {topic} serta {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Petunjuk pertama: benda atau konsep ini sering kita jumpai saat belajar {subject}. Ada yang berani menebak?",
      "Petunjuk terakhir akan memperjelas segalanya. Siapa yang bisa menyebutkan hubungan tebakan ini dengan {topic}?",
    ],
    expectedOutcome:
      "Suasana kelas hidup dan siswa tertarik menyimak penjelasan lanjutan tentang {topic}.",
  },
  {
    id: "fun-lineup-spectrum",
    title: "Barisan Pendapat",
    category: "fun",
    mechanism: "physical-lineup",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 10,
    summary:
      "Siswa berdiri di sepanjang garis bayangan kelas dari sisi 'sangat setuju' hingga 'kurang setuju' sesuai pandangan awal mereka tentang pernyataan terkait {topic}.",
    goal: "Menggerakkan fisik siswa sambil memunculkan keragaman sudut pandang secara aman.",
    materials: "Tidak ada alat khusus",
    materialAlternative: "Jika ruang kelas sempit, ganti dengan mengangkat angka jari 1 sampai 5.",
    steps: [
      {
        instruction:
          "Tentukan dua ujung ruang kelas sebagai sisi 'sangat setuju' dan 'kurang setuju', dengan bagian tengah sebagai 'netral'.",
        minutes: 1,
      },
      {
        instruction:
          "Bacakan dua pernyataan ringan namun memancing rasa ingin tahu seputar {topic}.",
        minutes: 2,
      },
      {
        instruction:
          "Minta siswa berpindah posisi sesuai pilihan, lalu berdiskusi sebentar dengan teman terdekat di sebelahnya.",
        minutes: 4,
      },
      {
        instruction:
          "Dengarkan alasan singkat dari tiga posisi berbeda dan rangkum sebagai pengantar menuju {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Tidak ada posisi benar atau salah dulu. Berdiri saja di titik yang paling mewakili pikiran awalmu tentang {topic}.",
      "Apa satu hal yang bisa membuatmu bergeser satu langkah ke sisi sebelah?",
    ],
    expectedOutcome:
      "Siswa aktif bergerak dan menyadari adanya beragam sudut pandang sebelum mempelajari {topic}.",
  },
  {
    id: "fun-emoji-math-vocab",
    title: "Tebak Simbol Materi",
    category: "fun",
    mechanism: "riddle-guess",
    levels: ["SD", "SMP"],
    subjects: ["Matematika", "IPA", "Bahasa Indonesia", "Bahasa Inggris"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 5,
    summary:
      "Guru menggambar dua atau tiga simbol sederhana di papan tulis dan siswa menebak istilah {topic} pada pelajaran {subject} yang diwakilinya.",
    goal: "Menghangatkan kelas dengan teka-teki visual yang dekat dengan kosakata {topic}.",
    materials: "Papan tulis dan spidol atau kapur.",
    steps: [
      {
        instruction:
          "Gambar 2 sampai 3 simbol sederhana di papan yang merujuk pada istilah dalam {topic}.",
        minutes: 1,
      },
      {
        instruction:
          "Beri siswa waktu 2 menit untuk mendiskusikan tebakan bersama teman sebangku.",
        minutes: 2,
      },
      {
        instruction:
          "Tampung jawaban kelas, jelaskan istilah yang dimaksud, lalu sambungkan ke {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Kalau dua gambar ini digabung, istilah apa dalam {subject} yang sedang kita bahas?",
      "Bisakah kalian memberi satu contoh sederhana dari istilah ini?",
    ],
    expectedOutcome:
      "Siswa mengenali kembali istilah kunci {topic} dalam suasana santai dan penuh tawa ringan.",
  },
  {
    id: "fun-rapid-motion-sd",
    title: "Tepuk Fokus Topik",
    category: "fun",
    mechanism: "movement-signal",
    levels: ["SD"],
    minDuration: 5,
    maxDuration: 10,
    defaultDuration: 5,
    summary:
      "Kombinasi tepuk tangan berirama dan penyebutan kata kunci {topic} untuk memusatkan perhatian siswa SD di awal jam pelajaran.",
    goal: "Mengembalikan fokus kelas dengan ritme yang ceria dan mudah diikuti semua anak.",
    materials: "Tidak ada alat khusus",
    steps: [
      {
        instruction:
          "Ajarkan pola sederhana: tepuk dua kali, petik jari satu kali, lalu ucapkan satu kata terkait {topic}.",
        minutes: 1,
      },
      {
        instruction:
          "Lakukan bersama dengan kecepatan lambat, sedang, lalu sedikit cepat sebanyak 3 putaran.",
        minutes: 2,
      },
      {
        instruction:
          "Ajak siswa menyebutkan satu kata baru dari {topic} saat putaran terakhir, lalu mulai kegiatan {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Ikuti irama guru dulu: tepuk, tepuk, siap! Siapa yang bisa menambahkan satu kata tentang {topic}?",
      "Sekarang kita ulang lebih kompak supaya semuanya siap belajar {subject}!",
    ],
    expectedOutcome:
      "Konsentrasi siswa kembali terkumpul dengan suasana gembira dan tidak kaku.",
  },
  {
    id: "fun-silent-charades",
    title: "Peraga Tanpa Suara",
    category: "fun",
    mechanism: "quick-sketch",
    levels: ["SD", "SMP", "SMA/SMK"],
    subjects: [
      "Bahasa Indonesia",
      "Bahasa Inggris",
      "Sejarah",
      "Seni Budaya",
      "PJOK",
      "Biologi",
    ],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 10,
    summary:
      "Dua atau tiga sukarelawan memperagakan istilah dari {topic} tanpa berbicara sementara kelas menebak jawabannya.",
    goal: "Memperkuat ingatan konsep melalui ekspresi gerak dan kerja sama antarpengamat.",
    materials: "Potongan kertas kecil berisi 3 sampai 4 istilah {topic}.",
    materialAlternative: "Guru cukup membisikkan istilah kepada sukarelawan tanpa menyiapkan kartu.",
    steps: [
      {
        instruction:
          "Pilih 2 sampai 3 sukarelawan dan jelaskan aturan: tanpa suara, tanpa menunjuk tulisan di kelas.",
        minutes: 2,
      },
      {
        instruction:
          "Setiap sukarelawan memperagakan satu istilah selama maksimal 45 detik hingga kelas berhasil menebak.",
        minutes: 5,
      },
      {
        instruction:
          "Ulas singkat makna setiap istilah yang diperagakan dan kaitkan ke {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Perhatikan gerak tubuh temanmu. Istilah apa dari {topic} yang sedang ia tunjukkan?",
      "Kenapa gerak itu cocok untuk menggambarkan konsep tersebut?",
    ],
    expectedOutcome:
      "Kelas menjadi hidup dan siswa mengingat kembali konsep inti {topic} lewat pengalaman visual.",
  },
  {
    id: "fun-one-minute-taboo",
    title: "Jelaskan Tanpa Kata Terlarang",
    category: "fun",
    mechanism: "word-association",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 10,
    summary:
      "Siswa menjelaskan satu konsep dari {topic} kepada temannya tanpa boleh mengucapkan dua kata kunci yang paling umum.",
    goal: "Melatih keluwesan menjelaskan konsep {subject} dengan bahasa sendiri.",
    materials: "Papan tulis untuk menulis kata kunci dan kata yang tidak boleh diucapkan.",
    steps: [
      {
        instruction:
          "Tulis satu istilah target dari {topic} beserta dua kata terlarang di papan (hanya dilihat oleh penjelas).",
        minutes: 2,
      },
      {
        instruction:
          "Bentuk pasangan. Satu siswa menjelaskan istilah dengan kalimat lain selama 1 menit sambil teman sebangku menebak.",
        minutes: 4,
      },
      {
        instruction:
          "Tukar peran dengan istilah kedua dari {topic} dan ulangi proses selama 1 menit.",
        minutes: 2,
      },
      {
        instruction:
          "Tanyakan kalimat penjelasan paling mudah dipahami dan hubungkan ke {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Bagaimana caramu menjelaskan konsep ini seolah-olah temanmu belum pernah mendengar kata utamanya?",
      "Penjelasan mana yang paling membantu kamu memahami {topic}?",
    ],
    expectedOutcome:
      "Siswa melatih pemahaman makna sebenarnya, bukan sekadar menghafal istilah.",
  },

  // ======================== COLLABORATIVE ========================
  {
    id: "collab-think-pair-share",
    title: "Pikir, Pasang, Bagikan",
    category: "collaborative",
    mechanism: "think-pair-share",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Siswa memikirkan satu pertanyaan tentang {topic} secara mandiri, berdiskusi dengan teman sebangku, lalu membagikan poin terbaiknya ke kelas.",
    goal: "Memberi ruang aman bagi semua siswa untuk menyusun ide sebelum berbicara di forum kelas.",
    materials: "Tidak ada alat khusus",
    steps: [
      {
        instruction:
          "Ajukan satu pertanyaan pemantik terbuka tentang {topic} dan beri waktu 1 menit bagi siswa berpikir sendiri.",
        minutes: 2,
      },
      {
        instruction:
          "Minta siswa berpasangan dengan teman sebangku untuk bertukar pikiran dan memilih satu ide paling kuat.",
        minutes: 4,
      },
      {
        instruction:
          "Undang 3 pasangan membagikan hasil diskusinya secara ringkas, lalu rangkum menuju {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Satu menit pertama, pikirkan jawabanmu sendiri tanpa berdiskusi dulu.",
      "Gabungkan ide kalian berdua: satu kalimat apa yang paling menjawab pertanyaan tentang {topic}?",
    ],
    expectedOutcome:
      "Setiap siswa sempat berbicara setidaknya sekali dan pasangan menghasilkan gagasan awal yang terarah.",
  },
  {
    id: "collab-card-cluster",
    title: "Kelompokkan Kartu Konsep",
    category: "collaborative",
    mechanism: "card-sort",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Kelompok kecil mengelompokkan potongan kata atau contoh singkat yang berkaitan dengan {topic} ke dalam kategori yang mereka tentukan sendiri.",
    goal: "Melatih diskusi kelompok dalam mengenali pola dan hubungan antarkonsep {subject}.",
    materials: "Kertas potong kecil berisi 6 sampai 8 kata kunci {topic} untuk setiap kelompok.",
    materialAlternative: "Tulis daftar kata di papan tulis; kelompok cukup menuliskan pengelompokannya di buku catatan.",
    steps: [
      {
        instruction:
          "Bagi siswa ke dalam kelompok berisi 3 sampai 4 orang dan bagikan set kata kunci atau tampilkan daftar di papan.",
        minutes: 2,
      },
      {
        instruction:
          "Minta setiap kelompok membagi kata-kata tersebut menjadi 2 atau 3 kelompok besar dan memberi judul tiap kelompok.",
        minutes: 6,
      },
      {
        instruction:
          "Dua kelompok memaparkan dasar pengelompokan mereka sambil kelompok lain membandingkan.",
        minutes: 4,
      },
      {
        instruction:
          "Guru menegaskan benang merah yang tepat sebagai jembatan ke {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Apa alasan kelompok kalian menaruh dua istilah itu dalam kelompok yang sama?",
      "Adakah kata yang menurut kalian bisa masuk ke lebih dari satu kategori?",
    ],
    expectedOutcome:
      "Kelompok menghasilkan peta kategori awal dan memahami keterkaitan antarkonsep sebelum materi inti.",
  },
  {
    id: "collab-story-relay",
    title: "Kalimat Sambung Kelompok",
    category: "collaborative",
    mechanism: "story-relay",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 10,
    summary:
      "Setiap anggota kelompok menambahkan satu kalimat yang berkaitan dengan {topic} untuk membentuk cerita singkat atau penjelasan utuh bersama.",
    goal: "Membangun keterampilan mendengarkan aktif dan menyambung gagasan teman secara kolaboratif.",
    materials: "Satu lembar kertas per kelompok dan pulpen/pensil.",
    materialAlternative: "Dapat dilakukan secara lisan dalam lingkaran kelompok kecil tanpa kertas.",
    steps: [
      {
        instruction:
          "Bentuk kelompok 4 orang dan berikan satu kalimat pembuka tentang {topic}.",
        minutes: 2,
      },
      {
        instruction:
          "Secara bergiliran, tiap anggota menambahkan satu kalimat lanjutan yang relevan dan tidak memutus alur teman sebelumnya.",
        minutes: 5,
      },
      {
        instruction:
          "Minta 2 kelompok membacakan hasil akhirnya dan beri apresiasi singkat sebelum mengaitkan ke {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Baca dulu kalimat teman sebelumnya agar tambahanmu menyambung dengan rapi.",
      "Informasi penting apa tentang {topic} yang berhasil muncul dari kerja sama kelompok kalian?",
    ],
    expectedOutcome:
      "Terbentuk rangkaian cerita atau penjelasan bersama yang menuntut partisipasi merata tiap anggota.",
  },
  {
    id: "collab-silent-board",
    title: "Galeri Pendapat Senyap",
    category: "collaborative",
    mechanism: "silent-gallery",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Kelompok menulis respons atas pertanyaan tentang {topic} di kertas besar, lalu berkeliling menambahkan tanggapan atau pertanyaan pada kertas kelompok lain.",
    goal: "Memungkinkan siswa yang pendiam tetap berkontribusi setara dalam diskusi kelas.",
    materials: "3 sampai 4 lembar kertas besar/HVS dan spidol.",
    materialAlternative: "Gunakan area berbeda di papan tulis jika tidak ada kertas besar.",
    steps: [
      {
        instruction:
          "Tempelkan 3 sampai 4 pertanyaan berbeda seputar {topic} di sudut kelas atau area papan.",
        minutes: 2,
      },
      {
        instruction:
          "Bagi kelas menjadi kelompok kecil. Setiap kelompok menulis 2 gagasan di kertas pertama tanpa berbicara keras.",
        minutes: 4,
      },
      {
        instruction:
          "Kelompok berpindah ke kertas berikutnya untuk menambahkan satu tanggapan, tanda setuju, atau pertanyaan lanjutan.",
        minutes: 5,
      },
      {
        instruction:
          "Bacakan beberapa temuan paling menarik dari seluruh kertas dan hubungkan ke {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Gunakan spidol untuk berbicara: tulis tanggapan yang jelas dan santun pada ide temanmu.",
      "Pola atau pertanyaan apa yang paling sering muncul di semua kertas tadi?",
    ],
    expectedOutcome:
      "Terkumpul gagasan tertulis yang beragam dari seluruh kelas dan menjadi bahan diskusi bermakna.",
  },
  {
    id: "collab-mini-scenario",
    title: "Skenario Dua Peran",
    category: "collaborative",
    mechanism: "role-scenario",
    levels: ["SMP", "SMA/SMK"],
    subjects: [
      "Bahasa Indonesia",
      "Bahasa Inggris",
      "PPKn/Pendidikan Pancasila",
      "IPS",
      "Sejarah",
      "Informatika",
    ],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Berpasangan, siswa memerankan dua sudut pandang dalam satu situasi sehari-hari yang berkaitan dengan {topic}.",
    goal: "Melatih komunikasi, empati, dan pemahaman konteks nyata dari materi {subject}.",
    materials: "Satu paragraf skenario singkat yang dibacakan atau ditulis guru.",
    steps: [
      {
        instruction:
          "Bacakan satu situasi singkat terkait {topic} dengan dua peran berbeda (misalnya: pemberi usul dan penanya).",
        minutes: 2,
      },
      {
        instruction:
          "Pasangan siswa menentukan peran masing-masing lalu berdiskusi/berdialog selama 3 menit.",
        minutes: 5,
      },
      {
        instruction:
          "Tukar peran secara singkat agar keduanya merasakan sudut pandang berbeda.",
        minutes: 4,
      },
      {
        instruction:
          "Ajak 2 pasangan membagikan pelajaran yang mereka dapat dan kaitkan ke {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Dalam peranmu sekarang, apa alasan utama atau kebutuhanmu terkait situasi {topic} ini?",
      "Apa yang berubah ketika kalian bertukar peran?",
    ],
    expectedOutcome:
      "Siswa memahami konteks penerapan {topic} secara lebih hidup melalui dialog terarah.",
  },
  {
    id: "collab-quick-consensus",
    title: "Dua Ide Satu Kesepakatan",
    category: "collaborative",
    mechanism: "think-pair-share",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 10,
    defaultDuration: 5,
    summary:
      "Dua siswa bertukar satu ide masing-masing tentang {topic}, lalu menyepakati satu kalimat ringkas bersama.",
    goal: "Melatih negosiasi ide sederhana dalam waktu sangat singkat.",
    materials: "Tidak ada alat khusus",
    steps: [
      {
        instruction:
          "Minta tiap siswa menulis atau memikirkan satu hal yang paling ingin diketahui atau sudah diketahui tentang {topic}.",
        minutes: 1,
      },
      {
        instruction:
          "Pasangan siswa menggabungkan dua ide mereka menjadi satu kalimat singkat yang disepakati bersama.",
        minutes: 3,
      },
      {
        instruction:
          "Dengarkan 2 sampai 3 kalimat hasil kesepakatan dan sambungkan ke {objective}.",
        minutes: 1,
      },
    ],
    teacherPrompts: [
      "Kalian hanya punya satu kalimat bersama. Bagian mana dari kedua ide kalian yang wajib masuk?",
    ],
    expectedOutcome:
      "Siswa belajar mendengarkan, menyaring, dan menyatukan gagasan secara cepat.",
  },
  {
    id: "collab-group-rank",
    title: "Urutkan Prioritas Kelompok",
    category: "collaborative",
    mechanism: "ranking-priority",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Kelompok kecil diberi 4 pilihan pernyataan atau langkah terkait {topic} dan diminta menyepakati urutan dari paling penting hingga kurang mendesak.",
    goal: "Mendorong argumentasi sehat dan pengambilan keputusan bersama dalam kelompok.",
    materials: "Daftar 4 item yang ditulis di papan tulis.",
    steps: [
      {
        instruction:
          "Tulis 4 faktor atau contoh terkait {topic} di papan tulis dan bagi kelas ke dalam kelompok 3 sampai 4 orang.",
        minutes: 2,
      },
      {
        instruction:
          "Minta kelompok berdiskusi untuk menentukan urutan peringkat 1 sampai 4 beserta satu alasan singkat.",
        minutes: 7,
      },
      {
        instruction:
          "Bandingkan peringkat nomor 1 dari setiap kelompok dan dengarkan alasan perbedaannya.",
        minutes: 4,
      },
      {
        instruction:
          "Simpulkan bahwa prioritas dapat berbeda tergantung konteks, lalu masuk ke {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Kalau kelompok kalian hanya boleh mempertahankan satu pilihan teratas untuk {topic}, mana yang dipilih dan mengapa?",
      "Apa yang membedakan alasan kelompok kalian dengan kelompok di sebelah?",
    ],
    expectedOutcome:
      "Siswa berlatih mempertahankan pendapat dengan alasan logis dan menghargai perbedaan argumen.",
  },
  {
    id: "collab-pair-compare-sd",
    title: "Cari Persamaan dan Perbedaan",
    category: "collaborative",
    mechanism: "compare-contrast",
    levels: ["SD", "SMP"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Berpasangan, siswa mengamati dua contoh sederhana terkait {topic} lalu mencatat satu persamaan dan satu perbedaan.",
    goal: "Melatih ketelitian pengamatan dan komunikasi berpasangan sejak dini.",
    materials: "Dua contoh/gambar/kalimat terkait {topic} yang ditampilkan di papan tulis.",
    steps: [
      {
        instruction:
          "Tampilkan dua contoh sederhana yang berhubungan dengan {topic} secara berdampingan di papan tulis.",
        minutes: 2,
      },
      {
        instruction:
          "Minta pasangan siswa mencari minimal satu persamaan dan satu perbedaan di antara keduanya.",
        minutes: 5,
      },
      {
        instruction:
          "Ajak 3 pasangan membacakan temuannya dan catat poin penting menuju {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Lihat baik-baik contoh A dan contoh B. Apa yang sama dari keduanya?",
      "Menurut kalian berdua, perbedaan mana yang paling mudah terlihat?",
    ],
    expectedOutcome:
      "Pasangan siswa mampu mengidentifikasi ciri dasar {topic} melalui pengamatan bersama.",
  },
  {
    id: "collab-question-partners",
    title: "Tukar Pertanyaan Penasaran",
    category: "collaborative",
    mechanism: "question-storm",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Tiap siswa menulis satu pertanyaan yang membuat penasaran tentang {topic}, menukarnya dengan teman, lalu memilih pertanyaan terbaik untuk diajukan ke kelas.",
    goal: "Membangun budaya bertanya aktif sekaligus melibatkan rasa memiliki terhadap topik pelajaran.",
    materials: "Kertas catatan kecil atau sudut buku tulis.",
    steps: [
      {
        instruction:
          "Beri waktu 2 menit bagi tiap siswa menulis satu pertanyaan tentang {topic} yang ingin mereka ketahui jawabannya.",
        minutes: 2,
      },
      {
        instruction:
          "Siswa menukar kertas dengan teman sebangku, membaca pertanyaan temannya, lalu mendiskusikan dugaan jawaban sementara.",
        minutes: 4,
      },
      {
        instruction:
          "Kumpulkan atau bacakan 3 pertanyaan paling menarik di papan untuk dijawab bersama selama pelajaran menuju {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Pertanyaan apa tentang {topic} yang selama ini belum sempat kamu tanyakan?",
      "Menurutmu, bagaimana cara kita bisa mencari tahu jawaban dari pertanyaan temanmu?",
    ],
    expectedOutcome:
      "Daftar pertanyaan autentik siswa menjadi peta rasa ingin tahu untuk kegiatan inti kelas.",
  },

  // ======================== CRITICAL THINKING ========================
  {
    id: "crit-myth-fact",
    title: "Mitos atau Fakta?",
    category: "critical-thinking",
    mechanism: "myth-vs-fact",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Siswa mengevaluasi 3 pernyataan singkat terkait {topic} untuk menilai mana yang didukung bukti dan mana yang perlu diklarifikasi.",
    goal: "Melatih siswa membedakan anggapan umum dari fakta dasar secara kritis.",
    materials: "3 pernyataan singkat yang ditulis guru di papan tulis.",
    steps: [
      {
        instruction:
          "Tampilkan 3 pernyataan tentang {topic}: campuran antara pernyataan benar dan miskonsepsi umum.",
        minutes: 2,
      },
      {
        instruction:
          "Minta siswa menentukan pilihan 'Fakta' atau 'Mitos' sekaligus menyiapkan satu alasan singkat untuk tiap nomor.",
        minutes: 4,
      },
      {
        instruction:
          "Bahas satu per satu secara terbuka, dengarkan alasan siswa, lalu luruskan konsep menuju {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Sebelum kita tentukan benar atau salah, bukti atau pengalaman apa yang mendukung pilihanmu?",
      "Bagian mana dari kalimat ini yang membuatmu curiga?",
    ],
    expectedOutcome:
      "Siswa terbiasa memeriksa alasan di balik suatu pernyataan dan miskonsepsi awal terdeteksi sejak dini.",
  },
  {
    id: "crit-predict-before",
    title: "Tebak Dulu, Uji Kemudian",
    category: "critical-thinking",
    mechanism: "predict-observe",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Siswa membuat dugaan awal terhadap hasil suatu contoh, fenomena, atau kasus sederhana dari {topic} beserta alasannya sebelum guru membahas jawabannya.",
    goal: "Mengasah penalaran sebab-akibat dan membiasakan siswa membandingkan dugaan dengan bukti.",
    materials: "Satu kasus singkat, contoh soal, atau demonstrasi sederhana di papan tulis.",
    steps: [
      {
        instruction:
          "Sajikan satu situasi atau potongan masalah dari {topic} tanpa membocorkan hasil akhirnya.",
        minutes: 2,
      },
      {
        instruction:
          "Minta siswa menulis dugaan hasil akhir dan satu alasan singkat di buku masing-masing.",
        minutes: 3,
      },
      {
        instruction:
          "Tampung beberapa variasi dugaan di papan tulis, lalu bahas cara memverifikasinya sebagai pintu masuk ke {objective}.",
        minutes: 5,
      },
    ],
    teacherPrompts: [
      "Menurutmu apa yang akan terjadi jika bagian ini kita ubah? Tulis alasan logismu dulu.",
      "Informasi tambahan apa yang kita perlukan untuk memastikan dugaanmu benar?",
    ],
    expectedOutcome:
      "Siswa aktif membangun hipotesis sederhana dan siap menguji kebenarannya selama pelajaran.",
  },
  {
    id: "crit-odd-one-out",
    title: "Satu yang Berbeda",
    category: "critical-thinking",
    mechanism: "compare-contrast",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 5,
    summary:
      "Tampilkan 4 kata, angka, atau contoh dari {topic}. Siswa memilih satu yang paling berbeda dan wajib menjelaskan alasannya.",
    goal: "Melatih analisis ciri pembeda dan kemampuan menyusun argumen yang masuk akal.",
    materials: "4 kata/contoh terkait {topic} yang ditulis di papan tulis.",
    steps: [
      {
        instruction:
          "Tulis 4 istilah atau contoh dari {topic} di papan tulis secara jelas.",
        minutes: 1,
      },
      {
        instruction:
          "Beri waktu 1 sampai 2 menit bagi siswa memilih satu item yang berbeda dan merumuskan alasannya.",
        minutes: 2,
      },
      {
        instruction:
          "Minta 3 siswa dengan pilihan berbeda menjelaskan logikanya, lalu hubungkan dengan {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Boleh berbeda pilihan selama alasanmu masuk akal. Mana yang paling tidak cocok dengan tiga lainnya?",
      "Bisakah kamu mencari cara lain untuk mengelompokkan ulang keempat hal ini?",
    ],
    expectedOutcome:
      "Siswa menyadari bahwa analisis bergantung pada kriteria yang jelas dan argumen yang tepat.",
  },
  {
    id: "crit-mystery-clue",
    title: "Pecahkan Kasus Mini",
    category: "critical-thinking",
    mechanism: "mystery-clue",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Siswa membaca satu masalah singkat dan 3 petunjuk fakta seputar {topic}, lalu menyimpulkan penjelasan paling masuk akal.",
    goal: "Melatih penalaran deduktif dan menyaring informasi relevan dari petunjuk terbatas.",
    materials: "Teks kasus mini 3 sampai 4 kalimat di papan tulis.",
    steps: [
      {
        instruction:
          "Tampilkan satu kasus singkat terkait {topic} beserta 3 petunjuk fakta sederhana.",
        minutes: 2,
      },
      {
        instruction:
          "Beri waktu bagi siswa (individu atau berpasangan) menghubungkan ketiga petunjuk untuk merumuskan dugaan utama.",
        minutes: 6,
      },
      {
        instruction:
          "Ajak 3 siswa atau pasangan memaparkan kesimpulannya dan bandingkan kekuatan alasannya.",
        minutes: 4,
      },
      {
        instruction:
          "Tegaskan konsep inti yang membantu memecahkan kasus tersebut sebagai pengantar {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Petunjuk mana yang paling menentukan kesimpulanmu? Adakah petunjuk yang kurang relevan?",
      "Apakah masih ada kemungkinan penjelasan lain selain jawabanmu?",
    ],
    expectedOutcome:
      "Siswa terlatih merangkai fakta menjadi kesimpulan yang terukur dan terbuka pada evaluasi.",
  },
  {
    id: "crit-what-if",
    title: "Pertanyaan Bagaimana Jika",
    category: "critical-thinking",
    mechanism: "question-storm",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Guru mengubah satu kondisi dalam {topic} dan meminta siswa memikirkan minimal dua dampak yang mungkin terjadi.",
    goal: "Memperluas cara berpikir dari sekadar menghafal definisi ke memahami konsekuensi sebab-akibat.",
    materials: "Tidak ada alat khusus",
    steps: [
      {
        instruction:
          "Ajukan satu skenario 'Bagaimana jika...' yang mengubah salah satu unsur penting dari {topic}.",
        minutes: 2,
      },
      {
        instruction:
          "Beri waktu 3 menit bagi siswa mencatat dua kemungkinan dampak (satu dampak dekat dan satu dampak lanjutan).",
        minutes: 3,
      },
      {
        instruction:
          "Undang beberapa siswa menyebutkan skenario terkuatnya dan susun peta sebab-akibat singkat di papan.",
        minutes: 3,
      },
      {
        instruction:
          "Hubungkan hasil diskusi dengan pentingnya mempelajari {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Bagaimana jika bagian terpenting dari {topic} hilang atau dibalik? Apa yang berubah pertama kali?",
      "Menurutmu, mana dampak yang lebih pasti terjadi dan mana yang baru sebatas kemungkinan?",
    ],
    expectedOutcome:
      "Siswa memahami keterkaitan antarelemen dalam {topic} melalui pemikiran sebab-akibat.",
  },
  {
    id: "crit-rank-evidence",
    title: "Pilih Alasan Terkuat",
    category: "critical-thinking",
    mechanism: "ranking-priority",
    levels: ["SMP", "SMA/SMK"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 10,
    summary:
      "Guru menampilkan satu kesimpulan tentang {topic} beserta 3 alasan pendukung dengan kekuatan berbeda. Siswa menentukan alasan mana yang paling kuat.",
    goal: "Melatih kemampuan menilai kualitas argumen dan membedakan alasan kuat dari opini lemah.",
    materials: "1 kesimpulan dan 3 alasan tertulis di papan tulis.",
    steps: [
      {
        instruction:
          "Tulis satu pernyataan utama tentang {topic} beserta tiga pilihan alasan (satu kuat berbasis konsep, dua lemah/terlalu umum).",
        minutes: 2,
      },
      {
        instruction:
          "Siswa membaca dan memilih satu alasan terkuat secara mandiri lalu mencatat kekurangan alasan lainnya.",
        minutes: 4,
      },
      {
        instruction:
          "Bahas pilihan kelas bersama-sama dan tekankan ciri alasan yang kuat sebelum masuk ke {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Dari ketiga alasan ini, mana yang paling tahan jika ditantang dengan pertanyaan 'mengapa'?",
      "Apa yang membuat dua alasan lainnya masih kurang meyakinkan?",
    ],
    expectedOutcome:
      "Siswa mampu mengevaluasi argumen secara objektif berdasarkan kejelasan alasan dan bukti.",
  },
  {
    id: "crit-predict-lab",
    title: "Hipotesis Cepat Fenomena",
    category: "critical-thinking",
    mechanism: "predict-observe",
    levels: ["SMP", "SMA/SMK"],
    subjects: ["IPA", "Fisika", "Kimia", "Biologi", "Geografi", "Matematika"],
    minDuration: 10,
    maxDuration: 20,
    defaultDuration: 15,
    summary:
      "Guru menunjukkan fenomena atau pola angka singkat terkait {topic}, lalu siswa merumuskan satu hipotesis kerja sebelum pembuktian dilakukan.",
    goal: "Menumbuhkan pola pikir ilmiah sejak pembukaan pelajaran.",
    materials: "Satu contoh pola, data mini, atau alat peraga sederhana di depan kelas.",
    materialAlternative: "Gunakan sketsa diagram di papan tulis jika tidak ada alat peraga.",
    steps: [
      {
        instruction:
          "Tunjukkan fenomena singkat atau dua baris data yang berhubungan dengan {topic}.",
        minutes: 3,
      },
      {
        instruction:
          "Minta siswa menulis dugaan polanya dengan format: 'Jika..., maka..., karena...'.",
        minutes: 5,
      },
      {
        instruction:
          "Ajak 3 siswa membacakan hipotesisnya dan kelompokkan kemiripan ide di papan tulis.",
        minutes: 4,
      },
      {
        instruction:
          "Simpan daftar hipotesis tersebut untuk diuji saat masuk ke materi {objective}.",
        minutes: 3,
      },
    ],
    teacherPrompts: [
      "Coba lengkapi kalimat ini: jika kondisi ini berubah, maka hasil yang muncul adalah ..., karena ...",
      "Data apa yang kita butuhkan untuk membuktikan hipotesis kalian?",
    ],
    expectedOutcome:
      "Siswa memiliki dugaan terstruktur yang akan dievaluasi kembali selama proses pembelajaran.",
  },
  {
    id: "crit-two-truths-one-trap",
    title: "Dua Benar, Satu Jebakan",
    category: "critical-thinking",
    mechanism: "myth-vs-fact",
    levels: ["SD", "SMP", "SMA/SMK"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 5,
    summary:
      "Guru menyajikan tiga kalimat pendek seputar {topic}: dua kalimat benar dan satu kalimat jebakan yang mengandung kekeliruan kecil.",
    goal: "Melatih ketelitian membaca dan kepekaan terhadap kesalahan konsep sederhana.",
    materials: "3 kalimat pendek yang ditulis guru di papan tulis.",
    steps: [
      {
        instruction:
          "Tuliskan tiga pernyataan bernomor 1, 2, dan 3 tentang {topic} di papan tulis.",
        minutes: 1,
      },
      {
        instruction:
          "Minta siswa menemukan nomor jebakan serta bagian kata mana yang keliru.",
        minutes: 2,
      },
      {
        instruction:
          "Tampung jawaban siswa, minta salah satu memperbaikinya menjadi kalimat yang tepat, lalu hubungkan ke {objective}.",
        minutes: 2,
      },
    ],
    teacherPrompts: [
      "Hati-hati, salah satu dari tiga kalimat ini punya satu kata yang membuatnya keliru. Nomor berapa itu?",
      "Bagaimana cara memperbaiki kalimat jebakan tersebut supaya menjadi benar?",
    ],
    expectedOutcome:
      "Siswa membaca lebih teliti dan memahami batas konsep yang benar dari {topic}.",
  },
  {
    id: "crit-spot-missing-sd",
    title: "Apa yang Kurang?",
    category: "critical-thinking",
    mechanism: "mystery-clue",
    levels: ["SD"],
    minDuration: 5,
    maxDuration: 15,
    defaultDuration: 10,
    summary:
      "Guru menampilkan urutan langkah, cerita pendek, atau contoh {topic} yang sengaja dihilangkan satu bagian pentingnya. Siswa menemukan apa yang hilang.",
    goal: "Melatih anak SD berpikir runtut dan mengenali bagian penting dari sebuah konsep.",
    materials: "Satu urutan 3 sampai 4 langkah/gambar di papan tulis.",
    steps: [
      {
        instruction:
          "Tulis 3 sampai 4 bagian urutan terkait {topic}, lalu kosongkan satu bagian dengan tanda tanya.",
        minutes: 2,
      },
      {
        instruction:
          "Minta siswa mengamati petunjuk sebelum dan sesudah bagian kosong lalu menebak apa yang hilang.",
        minutes: 4,
      },
      {
        instruction:
          "Ajak siswa menjelaskan alasan tebakannya dan lengkapi papan bersama sebagai pengantar {objective}.",
        minutes: 4,
      },
    ],
    teacherPrompts: [
      "Lihat bagian sebelum dan sesudah tanda tanya. Menurutmu, apa yang harus ada di tengahnya?",
      "Kenapa urutan ini tidak bisa langsung melompat tanpa bagian tersebut?",
    ],
    expectedOutcome:
      "Siswa dapat menjelaskan urutan logis sederhana terkait {topic} dengan bahasa sendiri.",
  },
];
