const AU_DATA = {
  // ==========================================
  // 1. PUSAT FOTO (Wallpaper, Widget & Profil - Tetap)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lockscreen.jpg",
    homeWallpaper: "./assets/homescreen.jpg",

    // 3 Widget Foto
    widgetPhoto1: "./assets/widget1.jpg",
    widgetPhoto2: "./assets/widget2.jpg",
    widgetPhoto3: "./assets/widget3.jpg",

    // Foto Profil Grup & Kontak Teman
    pfpGroup: "./assets/pfp-pic.jpg",
    pfpAlexo: "./assets/pfp-alexo.jpg",
    pfpSasha: "./assets/pfp-sasha.jpg",
    pfpEzekiel: "./assets/pfp-ezekiel.jpg",
    pfpNathaniel: "./assets/pfp-nathaniel.jpg"
  },

  // ==========================================
  // 2. PENGATURAN LOCK SCREEN & SANDI (HP Eleazar)
  // ==========================================
  phone: {
    owner: "Eleazar Gabriel Windsor",
    time: "12.30",
    dateWeather: "Thu 7, 24°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Books",
        title: "01. Whispers Under the Noon Sun",
        body: "Buka kunci lalu buka aplikasi Books untuk mulai membaca",
        time: "now"
      },
      {
        app: "Calendar",
        title: "Calendar",
        body: "16.30 - Latihan Sore & Kumpul Asrama Solis",
        time: "15m ago"
      }
    ]
  },

  // ==========================================
  // 3. DATA BAB NARASI (Aplikasi Books)
  // ==========================================
  booksApp: {
    chapters: [
      {
        id: "ch-01",
        num: "01",
        title: "Whispers Under the Noon Sun",
        unlocked: true,
        nextAction: "next-chapter",
        nextChapterId: "ch-02",
        buttonLabel: "Lanjut ke 02 — An Uninvited Roommate",
        paragraphs: [
          "Cahaya matahari tengah hari menembus dinding kaca raksasa di sisi timur kantin Akademi Aethelgard, memantulkan kilau keemasan di atas meja marmer panjang yang ditempati oleh Astral Bloodline. Suasana istirahat kedua siang itu berjalan seperti biasa—riuh rendah percakapan para siswa berpadu dengan denting alat makan yang beradu. Di meja sudut yang menghadap langsung ke taman luar, kelima anggota lingkaran elite tersebut tengah menikmati hidangan makan siang mereka dalam ketenangan yang santai.",
          "Namun, ketenangan itu mendadak terhenti ketika Alexander Tristan Llewellyn meletakkan garpunya dengan gerakan cukup keras. Pemuda berstatus Alpha Dominan itu menatap keempat rekannya satu per satu dengan sorot mata yang tidak biasanya terlihat begitu serius.",
          "\"Kalian harus tahu apa yang aku alami kemarin malam,\" ucapnya dengan penuh kesungguhan, sebelum memasukkan satu butir daging giling yang dibentuk bulat ke dalam mulutnya terlebih dahulu, mengunyahnya perlahan seolah sedang membangun ketegangan.",
          "Belum sempat Alexander melanjutkan kalimatnya, Sasha Dimitri Volkov yang duduk di seberangnya langsung menyela dengan nada datar. \"Kemarin malam, bukankah kau hanya tidur?\"",
          "Sontak Alexander menaikkan sebelah alisnya dan menatap Sasha dengan ekspresi heran. Ia menunjuk dadanya sendiri dengan telunjuk. \"Apa? Aku hanya tidur? Kemarin malam aku pergi ke perpustakaan, tahu!\"",
          "Sasha ikut mengerutkan kening, tampak benar-benar bingung dengan bantahan rekannya itu. \"Tetapi aku bersumpah, kemarin malam aku berpapasan denganmu di koridor asrama. Kau bahkan mengatakan hendak tidur lebih awal, dan aku juga melihatmu masuk ke dalam kamarmu dengan mata kepalaku sendiri.\"",
          "Alexander tentu saja tetap mengelak. Faktanya, ia memang menghabiskan waktu berjam-jam di ruang baca utama hingga larut malam. \"Aku juga sungguh-guh berada di perpustakaan kemarin. Aku belum menyelesaikan pencarian referensi untuk tugas sejarah.\"",
          "\"Lalu, sosok yang kulihat semalam itu siapa?\" tanya Sasha, suaranya mulai merendah.",
          "\"Hentikan dulu pembahasan itu!\" potong Alexander cepat sembari mengangkat sebelah tangannya. \"Sekarang aku ingin menceritakan pengalamanku terlebih dahulu. Malam itu, sekitar pukul sepuluh lebih tiga puluh menit, aku baru saja melangkah keluar dari pintu perpustakaan. Begitu aku keluar, aku merasa suasananya langsung berubah drastis dibandingkan saat di dalam ruangan. Udara tiba-tiba terasa sangat dingin dan sunyi sekali—benar-benar sunyi tanpa suara apa pun.\"",
          "Keempat rekannya kini sepenuhnya memusatkan perhatian kepadanya. Makanan di piring masing-masing seolah terlupakan sejenak.",
          "\"Aku tentu saja tidak ingin ambil pusing,\" lanjut Alexander, suaranya sedikit merendah saat mengingat kembali sensasi tersebut. \"Jadi, aku mempercepat langkah untuk segera kembali ke Asrama Solis. Namun, baru beberapa langkah aku berjalan, aku merasa dari arah belakang ada yang memanggilku, 'Alexo', tetapi suara itu bukan milik salah satu dari kalian. Suaranya pelan dan mendayu-dayu. Lama-kelamaan suara itu terdengar semakin dekat, rasanya seperti bisikan yang berada tepat di sebelah telingaku, padahal aku sama sekali tidak mendengar suara langkah kaki apa pun. Seketika bulu kudukku meremang.\"",
          "Eleazar Gabriel Windsor yang sedari tadi menyimak sambil menyandarkan punggungnya ke kursi, sedikit mencondongkan tubuh ke depan, sementara saudara kembarnya, Ezekiel Raphael Aldridge, hanya diam mengamati perubahan raut wajah Alexander.",
          "\"Dengan segenap jiwaku yang rasanya hampir melayang, aku memberanikan diri untuk menoleh ke belakang dan... tidak ada siapa-siapa di sana,\" tutur Alexander. \"Antara semakin takut atau heran, aku pun kembali melangkah cepat. Akan tetapi, rasanya masih ada sesuatu yang membuntuti dari belakang. Punggungku terasa sangat dingin seolah sedang ditempeli es, sebelum akhirnya sensasi itu menghilang begitu saja.\"",
          "Sasha terdiam beberapa detik mencerna cerita tersebut, lalu bergumam pelan, \"Jadi, sosok yang kulihat masuk ke kamarmu waktu itu juga penampakan.\"",
          "\"Tepat sekali, karena pada jam segitu aku masih berkutat dengan buku-buku di perpustakaan,\" sahut Alexander, sebelum matanya melebar sedikit seolah baru menyadari sebuah keterkaitan yang mengerikan. \"Tunggu dulu... lalu yang masuk ke kamarku semalam itu apa? Jangan-jangan yang menggerakkan gelas tadi dini hari adalah sosok itu!\"",
          "Nathaniel Gideon Pemberton, yang sejak awal lebih banyak mendengarkan dalam diam, menatap Alexander dengan sorot mata tajam namun tenang. \"Ada apa dengan gelas?\"",
          "\"Nah, aku sempat melupakannya karena terlalu mengantuk, tetapi baru saja dini hari tadi—sekitar pukul tiga—aku terbangun karena merasa haus,\" jelas Alexander sambil menghela napas panjang. \"Saat tanganku hendak meraih gelas di atas nakas, gelas itu tiba-tiba jatuh begitu saja, padahal aku yakin sekali belum menyentuhnya sama sekali. Anehnya lagi, gelas kaca itu tidak pecah saat menyentuh lantai, melainkan bergerak-gerak dan berputar sendiri seperti sedang dimainkan oleh seseorang.\"",
          "\"Lalu apa yang kau lakukan?\" tanya Ezekiel, kali ini ikut bersuara dengan nada penasaran.",
          "\"Dalam hati aku hanya membatin, 'Apa lagi ini?'\" jawab Alexander dengan wajah datar. \"Setelah itu, aku langsung memungut gelas tersebut, tidak peduli lagi dengan rasa hausku, lalu segera naik ke tempat tidur dan memejamkan mata, mengabaikan apa pun yang terjadi di sekitarku.\"",
          "Keheningan sejenak menyelimuti meja Astral Bloodline. Di luar dinding kaca, sinar matahari siang bersinar begitu terik, menerangi dedaunan hijau yang bergoyang pelan tertiup angin musim panas. Namun, kontras dengan pemandangan cerah di balik kaca tersebut, hawa dingin seolah merambat pelan di tengkuk mereka masing-masing.",
          "Eleazar menghela napas pelan sambil menggelengkan kepala. \"Entah harus menyebutmu sangat berani atau terlalu pasrah karena bisa kembali tidur setelah melihat gelas bergerak sendiri, Alexo.\"",
          "\"Setidaknya kita tahu satu hal,\" ujar Nathaniel pelan, pandangannya beralih menatap pantulan bayangan mereka di dinding kaca kantin yang terang benderang. \"Di akademi sebesar dan setua ini, tidak semua penghuninya tunduk pada aturan siang ataupun malam.\"",
          "Alexander hanya bergidik pelan, lalu kembali mengambil garpunya, berusaha mengusir sisa merinding yang entah mengapa masih terasa nyata meski matahari berada tepat di atas kepala."
        ]
      },
      {
        id: "ch-02",
        num: "02",
        title: "An Uninvited Roommate",
        unlocked: true,
        nextAction: "trigger-chat",
        buttonLabel: "Selesai Bab 02 & Kembali ke Beranda",
        paragraphs: [
          "Alexander kembali menusuk sepotong daging di piringnya, meski selera makannya tampak sedikit berkurang setelah menceritakan kejadian semalam. Di sampingnya, Ezekiel menatap tajam ke arah tumpukan buku catatan yang tergeletak di ujung meja marmer, tepat di sebelah nampan makan milik Alexander.",
          "\"Setelah ini, apakah kau masih harus mencari referensi lagi?\" tanya Ezekiel dengan nada tenang, namun menyiratkan rasa penasaran.",
          "Alexander menghela napas panjang sembari menyandarkan punggungnya ke sandaran kursi. \"Iya, dan aku terpaksa harus pergi ke perpustakaan pada malam hari lagi, sebab hari ini aku ada kegiatan ekstrakurikuler hingga sore menjelang petang.\"",
          "Mendengar jawaban tersebut, Eleazar yang duduk berdampingan dengan saudara kembarnya langsung menimpali dengan gerakan yang nyaris identik—menopang dagu dengan sebelah tangan. \"Kau tidak takut?\"",
          "\"Tidak takut?\" ulang Alexander dengan nada suara yang sedikit meninggi, menatap Eleazar seolah pertanyaan itu terdengar mustahil. \"Jantungku sudah hampir copot rasanya setiap kali mengingat lorong gelap di depan perpustakaan itu. Namun, jantungku akan sungguhan copot apabila tugas sejarahku tidak selesai tepat waktu.\"",
          "Keempat rekannya hanya bertukar pandang, menahan senyum tipis melihat seorang Alpha Dominan yang biasanya tampak gagah di lapangan justru terlihat begitu tertekan oleh urusan tugas dan makhluk tak kasatmata. Namun, ekspresi Alexander segera berubah menjadi lebih gelisah saat ia mencondongkan tubuh ke tengah meja, merendahkan suaranya agar tidak terdengar oleh siswa dari meja sebelah.",
          "\"Akan tetapi, ada satu hal yang jauh lebih kupikirkan daripada pergi ke perpustakaan,\" ujar Alexander penuh harap sambil menatap keempat temannya secara bergantian. \"Aku masih memikirkan sosok yang berada di dalam kamarku. Bagaimana jika dia terus-terusan berada di sana dan kembali menggangguku malam ini? Tolong kalian usirkan, ya! Masa aku harus berduaan dengannya di dalam kamar? Huh, merinding sekali membayangkannya!\"",
          "Sasha tersedak pelan saat hendak menyesap minumannya, lalu meletakkan gelasnya dengan ekspresi tak percaya. \"Kau meminta kami mengusir penampakan? Alexo, feromon kasta atas sekalipun tidak dirancang untuk mengintimidasi hantu.\"",
          "\"Setidaknya kalian memiliki aura yang jauh lebih mengintimidasi daripada diriku,\" balas Alexander tidak mau kalah, melirik ke arah si kembar Aethel dan Nathaniel secara bergantian. \"Siapa tahu hantu itu segan melihat kalian berempat masuk ke kamarku.\"",
          "Ezekiel dan Eleazar saling melirik sejenak dalam diam—komunikasi tanpa kata yang sudah menjadi kebiasaan alami bagi kedua saudara kembar tersebut—sebelum akhirnya Eleazar mengangguk kecil.",
          "\"Baiklah, sepulang dari kegiatan ekstrakurikuler nanti, kami akan mampir sebentar ke kamarmu untuk memeriksa keadaan,\" ujar Ezekiel datar, meski sudut bibirnya terangkat sedikit menahan tawa.",
          "\"Benarkah? Terima kasih banyak, kalian memang penyelamatku!\" seru Alexander dengan wajah yang seketika kembali cerah, beban di pundaknya terasa jauh lebih ringan.",
          "Nathaniel hanya menggelengkan kepala pelan sambil menutup buku catatannya. \"Pastikan saja nanti malam kau benar-benar pulang ke kamar sendirian, Alexo, bukan versi lain dari dirimu yang sudah lebih dulu tidur di balik selimut.\"",
          "Kalimat tenang dari Nathaniel itu sontak membuat senyum di wajah Alexander kembali luntur, sementara cahaya matahari siang di balik dinding kaca kantin terasa tidak lagi sehangat beberapa menit yang lalu."
        ]
      },
      {
        id: "ch-03",
        num: "03",
        title: "An Unnatural Stillness",
        unlocked: false,
        nextAction: "trigger-chat-2",
        buttonLabel: "Selesai Bab 03 & Kabari Grup",
        paragraphs: [
          "Begitu pesan terakhir terbaca di ruang obrolan grup Astral Bloodline, Eleazar segera mengunci layar ponselnya dan memasukkannya ke dalam saku jas seragam. Tanpa membuang waktu, pemuda berstatus Aethel itu bergegas melangkah keluar dari keramaian koridor gedung kelas menuju sayap timur, tempat Asrama Solis berdiri megah di tengah cahaya langit sore yang mulai merona jingga.",
          "Setibanya di lantai tiga asrama, Sasha dan Nathaniel ternyata sudah berdiri menunggu di depan pintu kamar bernomor 304. Tanpa banyak bicara, Eleazar mengeluarkan kunci cadangan yang memang selalu disimpan oleh anggota lingkaran mereka untuk keadaan darurat, memutarnya di lubang kunci, lalu mendorong daun pintu kayu mahoni itu hingga terbuka lebar.",
          "Ketiganya melangkah masuk secara bersamaan. Suasana di dalam kamar tampak rapi dan normal sebagaimana mestinya kamar seorang siswa tingkat sebelas. Cahaya matahari sore menyelinap masuk melalui celah tirai jendela, menerangi meja belajar yang dipenuhi tumpukan buku sejarah serta sebuah gelas kaca bening yang berdiri tegak di atas nakas di samping tempat tidur.",
          "Sasha berjalan menuju sisi ranjang dan memeriksa bagian kolongnya dengan saksama, sementara Nathaniel membuka pintu lemari pakaian dan melirik ke dalam kamar mandi. Eleazar sendiri berdiri di tengah ruangan, mengedarkan pandangannya ke setiap sudut langit-langit dan jendela yang terkunci rapat.",
          "Tidak ada apa-apa di sana. Tidak ada benda yang berpindah tempat, tidak ada bayangan mencurigakan, dan tidak ada tanda-tanda keberadaan siapa pun selain mereka bertiga.",
          "Namun, seiring berlalunya beberapa detik dalam diam, ketiganya menyadari satu hal yang terasa janggal.",
          "Kamar itu terasa sunyi. Teramat sangat sunyi.",
          "Bukan sekadar hening karena tidak ada orang yang berbicara, melainkan kesunyian yang terasa pekat dan tidak wajar. Suara langkah kaki penghuni asrama lain yang biasanya terdengar samar dari balik dinding koridor seolah lenyap sepenuhnya. Bahkan, deru angin sore yang menggoyangkan pepohonan di luar jendela pun tidak menghasilkan suara sedikit pun di dalam ruangan tersebut—seolah seluruh kamar itu terisolasi dalam ruang hampa udara.",
          "Sasha berdiri tegak kembali, menatap sekeliling ruangan dengan kening berkerut tipis. Sebagai seorang Ultima yang memiliki kepekaan insting di atas rata-rata, ia bisa merasakan atmosfer yang terasa dingin dan berat, meskipun tidak ada ancaman nyata yang terlihat oleh mata.",
          "\"Tidak ada apa-apa,\" ujar Nathaniel memecah keheningan yang mencekam itu, suaranya terdengar begitu jelas memantul di dinding kamar.",
          "Eleazar mengangguk pelan, meski ia sempat melirik sekilas ke arah gelas kaca di atas nakas sebelum berbalik menuju pintu keluar. \"Ya, semuanya terlihat bersih dan normal. Sebaiknya kita segera keluar dan mengabari Alexo agar dia tidak terus-terusan gelisah saat rapat.\"",
          "Mereka bertiga pun melangkah keluar dari kamar dan menutup kembali pintunya dengan rapat. Begitu pintu terkunci, suara riuh rendah aktivitas siswa dari lantai bawah kembali terdengar jelas di telinga mereka, menghapus seketika rasa sunyi yang aneh tadi. Meskipun tidak terjadi peristiwa apa pun di dalam sana, kesan hening yang ganjil itu masih menyisakan tanda tanya kecil di benak ketiganya saat mereka beranjak meninggalkan koridor tersebut."
        ]
      }
    ]
  },

  // ==========================================
  // 4. DATA MESSAGES (Grup Astral Bloodline & Kontak Nama Depan)
  // ==========================================
  messagesApp: {
    threads: [
      {
        id: "astral-bloodline",
        name: "Astral Bloodline",
        isGroup: true,
        pfp: "pfpGroup",
        time: "12:30",
        unread: 0,
        preview: "Alexander: Nanti sore jangan lupa mampir ke kamar 304 ya",
        messages: [
          { type: "date", text: "Today 12:28" },
          { sender: "them", senderName: "Sasha", pfp: "pfpSasha", text: "Referensi sejarahmu sudah ketemu sebagian?", time: "12:28" },
          { sender: "them", senderName: "Alexander", pfp: "pfpAlexo", text: "Baru setengah, sisanya harus kuambil malam ini di ruang baca utama.", time: "12:29" },
          { sender: "them", senderName: "Alexander", pfp: "pfpAlexo", text: "Nanti sore jangan lupa mampir ke kamar 304 ya", time: "12:30" }
        ],
        // Pemicu Stage 2 (Setelah Bab 02)
        incomingOnStage2: [
          { type: "date", text: "Today 16:45" },
          {
            sender: "them",
            senderName: "Alexander",
            pfp: "pfpAlexo",
            text: "Teman-timun, kalian saja, ya, yang mengecek kamarku, soalnya aku dan Ezekiel ada rapat MPK dadakan.",
            time: "16:45"
          }
        ],
        // Pembatas adegan Stage 4 (Setelah Bab 03 — The Unfiltered Report)
        incomingOnStage4: [
          { type: "date", text: "Today 17:25 • The Unfiltered Report" }
        ],
        script: [
          // --- STAGE 2: Sebelum mengecek Kamar 304 ---
          {
            stage: 2,
            text: "Baiklah, kebetulan aku juga tidak ada jadwal latihan sore ini. Aku akan menyusul ke Asrama Solis bersama kalian.",
            time: "16:46",
            preReplies: [
              {
                sender: "them",
                senderName: "Sasha",
                pfp: "pfpSasha",
                text: "Teman-timun? Kau bahkan masih sempat membuat plesetan di saat seperti ini.",
                time: "16:46"
              }
            ],
            replies: [
              {
                sender: "them",
                senderName: "Nathaniel",
                pfp: "pfpNathaniel",
                text: "Aku sudah berada di lobi asrama. Kutunggu di depan pintu kamar Alexo.",
                time: "16:47"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Terima kasih banyak! Jangan lupa periksa bagian kolong meja dan lemari pakaiannya.",
                time: "16:47"
              }
            ]
          },

          // --- STAGE 4: Setelah Bab 03 (The Unfiltered Report) ---
          {
            stage: 4,
            text: "Kami baru saja selesai memeriksa kamarmu. Tidak ada siapa-siapa di sana, kolong tempat tidur maupun lemari pakaian semuanya kosong. Gelas di atas nakas juga berada di tempatnya dengan aman.",
            time: "17:25",
            replies: [
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Benarkah?! Syukurlah kalau begitu. Aku benar-benar lega mendengarnya. Terima kasih banyak, kawan-kawan.",
                time: "17:25"
              }
            ]
          },
          {
            stage: 4,
            text: "Sama-sama. Namun, sejujurnya suasananya sangat sunyi. Sunyi sekali hingga terasa tidak wajar. Suara langkah kaki di koridor maupun embusan angin di luar jendela sama sekali tidak terdengar dari dalam, seolah kamarmu terisolasi dalam ruang hampa.",
            time: "17:26",
            replies: [
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "...",
                time: "17:26"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Eleazar, apakah kau memang harus sejujur itu?!",
                time: "17:26"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Aku tidak jadi bersyukur sekarang! Rasa legaku langsung menguap begitu saja!",
                time: "17:26"
              },
              {
                sender: "them",
                senderName: "Sasha",
                pfp: "pfpSasha",
                text: "Dia hanya menyampaikan fakta di lapangan, Alexo. Memang hening sekali tadi di dalam, bahkan hawa dinginnya terasa cukup pekat.",
                time: "17:27"
              },
              {
                sender: "them",
                senderName: "Nathaniel",
                pfp: "pfpNathaniel",
                text: "Benar. Begitu kami menutup pintu dari luar, suara keramaian asrama baru terdengar kembali. Seakan-akan ada sesuatu di dalam sana yang meredam seluruh suara dari luar.",
                time: "17:27"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Kalian berdua bukannya menenangkanku malah memperkeruh suasana! Bagaimana aku bisa fokus mengikuti rapat MPK kalau pikiranku terus tertuju pada kamar yang terisolasi dalam ruang hampa?!",
                time: "17:28"
              },
              {
                sender: "them",
                senderName: "Ezekiel",
                pfp: "pfpEzekiel",
                text: "Pantas saja sejak tadi kau mengetuk-ngetuk pulpen ke meja dengan wajah pucat. Fokuslah terlebih dahulu pada pembahasan anggaran acara, Alexo. Ketua MPK sudah melirik ke arah kita.",
                time: "17:28"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Bagaimana aku bisa fokus jika saudara kembarmu sendiri baru saja merusak ketenangan batinku?!",
                time: "17:28"
              }
            ]
          },
          {
            stage: 4,
            text: "Maaf, aku hanya tidak ingin berbohong kepadamu. Lagipula, tidak terjadi hal aneh apa pun selama kami berada di sana.",
            time: "17:29",
            replies: [
              {
                sender: "them",
                senderName: "Sasha",
                pfp: "pfpSasha",
                text: "Ya, setidaknya sosok itu tidak menampakkan diri di hadapan kami. Mungkin dia hanya menyukaimu saja, Alexo.",
                time: "17:29"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Diamlah, Sasha! Jangan membuatku semakin merinding di tengah ruang rapat!",
                time: "17:29"
              },
              {
                sender: "them",
                senderName: "Nathaniel",
                pfp: "pfpNathaniel",
                text: "Anggap saja kamarmu memiliki sistem kedap suara yang sangat baik. Bukankah itu justru menguntungkan agar kau bisa tidur nyenyak malam ini?",
                time: "17:30"
              },
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Tidur nyenyak apanya?! Aku bahkan mulai mempertimbangkan untuk menginap di kamar salah satu dari kalian malam ini!",
                time: "17:30"
              },
              {
                sender: "them",
                senderName: "Ezekiel",
                pfp: "pfpEzekiel",
                text: "Kamar kami penuh. Selesaikan rapat ini dulu, baru kita bicarakan lagi nanti.",
                time: "17:30"
              }
            ]
          },
          {
            stage: 4,
            text: "Semangat rapatnya, Alexo. Jangan lupa setelah ini kau masih harus ke perpustakaan.",
            time: "17:31",
            replies: [
              {
                sender: "them",
                senderName: "Alexander",
                pfp: "pfpAlexo",
                text: "Kalian semua benar-benar tidak punya empati!",
                time: "17:31"
              }
            ]
          }
        ]
      },
      {
        id: "alexander",
        name: "Alexander",
        isGroup: false,
        pfp: "pfpAlexo",
        time: "11:45",
        unread: 0,
        preview: "Nanti di kantin duduk di meja sudut biasa ya",
        messages: [
          { type: "date", text: "Today 11:42" },
          { sender: "them", text: "Eleazar, kau sudah selesai kelas pagi?", time: "11:42" },
          { sender: "me", text: "Baru keluar kelas. Aku langsung ke kantin timur.", time: "11:44" },
          { sender: "them", text: "Nanti di kantin duduk di meja sudut biasa ya", time: "11:45" }
        ],
        script: []
      },
      {
        id: "ezekiel",
        name: "Ezekiel",
        isGroup: false,
        pfp: "pfpEzekiel",
        time: "10:15",
        unread: 0,
        preview: "Hanya memastikan untuk berjaga-jaga.",
        messages: [
          { type: "date", text: "Today 10:12" },
          { sender: "them", text: "Kunci cadangan kamar 304 masih di saku jasmu?", time: "10:12" },
          { sender: "me", text: "Masih kusimpan. Kenapa memangnya?", time: "10:14" },
          { sender: "them", text: "Hanya memastikan untuk berjaga-jaga.", time: "10:15" }
        ],
        script: []
      },
      {
        id: "sasha",
        name: "Sasha",
        isGroup: false,
        pfp: "pfpSasha",
        time: "Yesterday",
        unread: 0,
        preview: "Tumben sekali, bukannya tugas sejarahnya belum selesai?",
        messages: [
          { type: "date", text: "Yesterday 22:34" },
          { sender: "them", text: "Aku baru saja berpapasan dengan Alexo di koridor asrama", time: "22:34" },
          { sender: "them", text: "Dia bilang mau tidur lebih awal malam ini.", time: "22:35" },
          { sender: "me", text: "Tumben sekali, bukannya tugas sejarahnya belum selesai?", time: "22:38" }
        ],
        script: []
      },
      {
        id: "nathaniel",
        name: "Nathaniel",
        isGroup: false,
        pfp: "pfpNathaniel",
        time: "Yesterday",
        unread: 0,
        preview: "Sudah, bagian kita hari Kamis sore. Catatan arsip sayap timur juga sudah kurangkum.",
        messages: [
          { type: "date", text: "Yesterday 19:20" },
          { sender: "me", text: "Nath, jadwal piket asrama minggu ini sudah keluar?", time: "19:18" },
          { sender: "them", text: "Sudah, bagian kita hari Kamis sore. Catatan arsip sayap timur juga sudah kurangkum.", time: "19:20" }
        ],
        script: []
      }
    ]
  }
};
