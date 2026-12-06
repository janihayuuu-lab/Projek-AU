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
    pfpCaraka: "./assets/pfp-caraka.jpg",
    pfpDavka: "./assets/pfp-davka.jpg",
    pfpVaren: "./assets/pfp-varen.jpg",
    pfpAksara: "./assets/pfp-aksara.jpg",
    pfpManggala: "./assets/pfp-manggala.jpg",
    pfpKavi: "./assets/pfp-kavi.jpg",
    pfpYasa: "./assets/pfp-yasa.jpg",
    pfpCatra: "./assets/pfp-catra.jpg",
    pfpParvez: "./assets/pfp-parvez.jpg"
  },

  // ==========================================
  // 2. PENGATURAN LOCK SCREEN & SANDI (HP Alsaki)
  // ==========================================
  phone: {
    owner: "Alsaki",
    time: "21.18",
    dateWeather: "Thu 12, 24°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Messages",
        title: "Tahu Bulat 500-an",
        body: "Varen: Yang otomatis perlahan gua mundur teratur dan langsung kabur ke kamar sebelum dia sadar gua liat",
        time: "now"
      },
      {
        app: "Messages",
        title: "Kavi",
        body: "Ki, lu jadi pulang malem ini apa nginep di tempat temen lu?",
        time: "18m ago"
      }
    ]
  },

  // ==========================================
  // 3. DATA MESSAGES (Grup Tahu Bulat 500-an & Kontak Nama Depan)
  // ==========================================
  messagesApp: {
    threads: [
      {
        id: "tahu-bulat",
        name: "Tahu Bulat 500-an",
        isGroup: true,
        pfp: "pfpGroup",
        time: "21:18",
        unread: 5,
        preview: "Varen: Yang otomatis perlahan gua mundur teratur dan langsung kabur ke kamar sebelum dia sadar gua liat",
        messages: [
          { type: "date", text: "Today 21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Woi, udah pada di kamar masing-masing kan?", time: "21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Gua penasaran deh, selama tinggal di kosan ini, kalian pernah gak sih ngalamin hal aneh atau ganjil?", time: "21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Jujur gua sering ngalamin, cuma selama ini gua tahan cerita karena takut bikin kalian parno", time: "21:05" },

          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Lah, sama anjir, gua kira gua doang yang ngerasa", time: "21:06" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua juga diem-diem aja soalnya takut dikira halu", time: "21:06" },

          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Nah, akhirnya ada temennya. Lu ngalamin apa, Vez?", time: "21:06" },

          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Jadi waktu itu sekitar jam 11 malem, gua baru keluar dari kamar mandi bawah", time: "21:07" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Pas jalan di lorong mau naik tangga, gua papasan tuh sama Davka", time: "21:07" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua sapa kan, tapi dia cuma senyum tipis doang terus jalan lurus ke arah dapur", time: "21:07" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Eh pas gua nyampe lantai atas dan mau masuk kamar, gua kaget setengah mati", time: "21:08" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Davka baru aja buka pintu kamarnya dari dalem sambil bawa handuk", time: "21:08" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua tanya dong, dan dia bilang dia baru mau turun mandi. Merinding seketika gua anjir", time: "21:08" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Terus yang papasan sama gua di lorong tadi siapa?! Gua belom cerita apa-apa sih ke Davka sampe sekarang", time: "21:08" },

          { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Shit! Real merinding gua bacanya", time: "21:09" },

          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "ANJIR VEZ SERIUS LU?!", time: "21:09" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Kenapa baru bilang sekarang gila?!", time: "21:09" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Pantesan malem itu pas gua turun ke dapur, lampu dapurnya kedip-kedip sendiri padahal gak ada orang", time: "21:09" },

          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Gak beres nih kosan, gua juga mau ngaku deh mumpung semuanya lagi buka kartu", time: "21:10" },

          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Gua juga pernah woi, sumpah ini bikin gua susah tidur tiap malem", time: "21:10" },

          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Lu kenapa Yas?", time: "21:10" },

          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Gua sering banget ngerasa kayak ada yang ngawasin dari luar jendela kamar gua", time: "21:10" },
          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Mana gorden kamar gua tipis banget kan tembus pandang kalo lampu kamar nyala", time: "21:10" },
          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Pernah sekali gua nekat ngintip dari balik selimut pas tengah malem, dan beneran ada bayangan item tinggi berdiri persis di depan kaca", time: "21:11" },
          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Damn! Langsung gua tutupin seluruh badan gua pake selimut sampe pagi", time: "21:11" },

          { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Yas, kamar lu kan di lantai bawah paling pojok, sebelahnya langsung kebun belakang yang gelap itu...", time: "21:11" },

          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Anjir kebun belakang kosan kita kan pohonnya rimbun banget, gak ada lampu lagi", time: "21:11" },

          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Justru itu yang bikin gua lemes tiap malem, mana jendela kamar gua ngadep langsung ke kebun itu", time: "21:11" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Kalo gua lebih ke sering diganggu anak kecil sih", time: "21:12" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Dari awal gua pindah ke sini, gua sering banget denger suara bocah lagi main-main gitu", time: "21:12" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Awalnya gua pikir itu cucunya Ibu kos yang kebetulan lagi berkunjung, soalnya suaranya kedengeran dari lantai bawah", time: "21:12" },

          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Oh iya, Ibu kos kan emang punya cucu ya, kadang suka main ke sini", time: "21:12" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nah makanya gua santai aja awalnya, gua kira emang cucunya lagi nginep", time: "21:12" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Tapi lama-lama aneh, tiap gua mau tidur pasti sayup-sayup kedengeran suara anak kecil ketawa. Jelas banget", time: "21:12" },

          { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Tapi kok gua gak pernah denger apa-apa ya Sar? Padahal kamar kita kan sebelahan...", time: "21:13" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Itu dia Vi yang bikin gua mulai mikir macem-macem", time: "21:13" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Puncaknya tuh suatu malem, gua ketiduran dengan posisi tangan terlentang di kasur", time: "21:13" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Gua ngerasa jelas banget ada tangan kecil yang mainin jari-jari gua", time: "21:13" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Waktu itu karena gua ngantuk berat ya gua pikir cuma perasaan gua aja", time: "21:13" },

          { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Anjir merinding gua", time: "21:13" },

          { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Terus terus, lu apain Sar?!", time: "21:13" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Karena gua mulai takut sendirian di kamar, akhirnya gua beli hamster kan yang waktu itu loh", time: "21:14" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Niatnya biar ada temen aja di kamar biar gak sepi-sepi amat", time: "21:14" },

          { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Oh iya gua inget, yang lu taruh di kandang deket meja belajar kan?", time: "21:14" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Iya Ka", time: "21:14" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nah, kalian mau tau gak ke mana hilangnya hamster gua?", time: "21:14" },

          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Ke mana woi?! Bukannya lu kasih ke temen lu?!", time: "21:14" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nggak Dav...", time: "21:15" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Hamster itu cuma bertahan 3 hari di kamar gua", time: "21:15" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Di hari ketiga pas gua cek, gua nemuin hamster gua udah mati dengan keadaan perutnya bolong", time: "21:15" },

          { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "SYOK GUA", time: "21:15" },
          { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "DEMI APA?!", time: "21:15" },

          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gila, dimakan tikus kali Sar?", time: "21:15" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Kandangnya ketutup rapet Vez, gak mungkin tikus bisa masuk", time: "21:16" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Heranlah gua, masa kalian pelakunya, gak mungkin kan. Di situ gua masih coba positif thinking kalau pelakunya pasti hewan liar atau apa, terus gua buanglah bangkai hamster gua", time: "21:16" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Akhirnya gak lama dari situ, pas gua pulang cepet, kejadian lagi", time: "21:16" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Baru aja gua mau masukin kunci ke lubang pintu kamar gua", time: "21:16" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Tiba-tiba ada yang gedor pintu kenceng banget dari dalem kamar gua", time: "21:16" },

          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "HAH?! Padahal kamar lu dikunci dari luar?!", time: "21:16" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Iya Ren, kuncinya jelas-jelas ada di tangan gua! Lah siapa yang masuk kamar gua?!", time: "21:16" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Setelah gedorannya hilang, dengan segenap jiwa gua yang rasanya udah melayang setengah, gua nekat buka kunci pintunya", time: "21:17" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Dan pas kebuka... kosong melompong. Bahkan kamar gua juga rapi banget persis kayak sebelum gua tinggal", time: "21:17" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Asli gua gemeteran banget di depan pintu, antara mau masuk atau kabur", time: "21:17" },

          { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Terus lu jadi masuk Sar?", time: "21:17" },

          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Masuk Ka, soalnya gua bingung mau ke mana lagi. Tapi malem itu gua tidur sambil nyalain lampu sama muter murottal sampe pagi", time: "21:17" },

          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Gila sih, gua kira kamar lantai atas paling aman...", time: "21:17" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Oh iya, lu tadi mau cerita apa Ren?", time: "21:17" },

          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Nah, ini nih yang bikin gua tremor sampe sekarang", time: "21:18" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Gua pernah liat di dapur ada cewek, tapi wujudnya transparan gitu", time: "21:18" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Posisinya lagi berdiri membelakangi gua di depan wastafel", time: "21:18" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Yang otomatis perlahan gua mundur teratur dan langsung kabur ke kamar sebelum dia sadar gua liat", time: "21:18" }
        ],
        script: [
          {
            text: "Stop, please...",
            time: "21:19",
            replies: []
          },
          {
            text: "Gua belum pulang, nih",
            time: "21:19",
            replies: []
          },
          {
            text: "😭😭😭😭",
            time: "21:19",
            replies: []
          },
          {
            text: "Ini masih di rumah temen gua",
            time: "21:19",
            replies: []
          },
          {
            text: "Kayaknya gua nginep di rumah temen gua aja deh malem ini",
            time: "21:19",
            replies: []
          },
          {
            text: "Gua terlanjur parno baca chat kalian semua",
            time: "21:19",
            replies: [
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Yah, kirain lu udah di kamar Ki", time: "21:20" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Gua juga mau cerita sekalian deh biar lega", time: "21:20" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Kalian sadar gak sih plafon lantai atas tuh tipis? Tiap jam 1 malem, gua sering denger suara langkah kaki berat jalan pelan banget di atas plafon kamar gua", time: "21:20" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Awalnya gua kira kucing liar masuk ke atap", time: "21:20" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Tapi masa kucing langkahnya pelan banget, terus selalu berhenti tepat di atas posisi kasur gua tidur", time: "21:21" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Udah woi cukup, gua udah selimutan sampe ubun-ubun ini", time: "21:21" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Satu lagi dari gua, yang paling bikin gua trauma tidur sendirian", time: "21:21" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Waktu itu gua kebangun dari tidur tengah malem, tapi pas mau gerakin badan gak bisa sama sekali", time: "21:21" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Rasanya berat banget dan nafas gua sesek kayak ada yang nyekik leher gua", time: "21:21" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Gua paksa buka mata gua kan, dan di sana tepat di atas muka gua ada...", time: "21:22" }
            ]
          },
          {
            text: "UDAH WOI, TIDUR AJA KALIAN SEKARANG, GUA JUGA MAU TIDUR, PERASAAN GUA GAK ENAK KALO LANJUT CERITA",
            time: "21:22",
            replies: []
          },
          {
            text: "Lanjut besok aja sekalian ketemuan langsung di luar",
            time: "21:22",
            replies: [
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Iya setuju sama Alsaki, udah malem banget ini anjir", time: "21:23" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Oke oke stop bahas setan, gua mau muter lagu kenceng-kenceng biar bisa tidur", time: "21:23" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Eh bentar...", time: "21:23" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Saki, lu seriusan masih di rumah temen lu?", time: "21:23" }
            ]
          },
          {
            text: "Iya Vi, gua baru mau tidur ini di kamar temen gua. Kenapa emangnya?",
            time: "21:24",
            replies: [
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Soalnya barusan banget gua buka pintu kamar mau ngambil paket di teras...", time: "21:25" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Gua liat lu baru aja masuk ke kamar lu sambil nunduk, terus pintu kamar lu langsung dikunci dari dalem.", time: "21:25" }
            ]
          }
        ]
      },
      {
        id: "kavi",
        name: "Kavi",
        isGroup: false,
        pfp: "pfpKavi",
        time: "21:00",
        unread: 0,
        preview: "Aman Vi, kabarin aja kalo butuh apa-apa",
        messages: [
          { type: "date", text: "Today 20:58" },
          { sender: "them", text: "Ki, lu jadi pulang malem ini apa nginep di tempat temen lu?", time: "20:58" },
          { sender: "me", text: "Belum tau nih Vi, masih ngerjain tugas bareng", time: "20:59" },
          { sender: "them", text: "Aman Vi, kabarin aja kalo butuh apa-apa", time: "21:00" }
        ],
        script: []
      },
      {
        id: "caraka",
        name: "Caraka",
        isGroup: false,
        pfp: "pfpCaraka",
        time: "20:32",
        unread: 0,
        preview: "Sip, pintu gerbang depan udah dikunci kok",
        messages: [
          { type: "date", text: "Today 20:30" },
          { sender: "me", text: "Ka, kalo gua balik agak malem gerbang kosan masih dibuka kan?", time: "20:30" },
          { sender: "them", text: "Sip, pintu gerbang depan udah dikunci kok, tinggal pake kunci duplikat lu aja", time: "20:32" }
        ],
        script: []
      },
      {
        id: "davka",
        name: "Davka",
        isGroup: false,
        pfp: "pfpDavka",
        time: "19:45",
        unread: 0,
        preview: "Gua nitip mie goreng ya kalo lu jadi pulang",
        messages: [
          { type: "date", text: "Today 19:42" },
          { sender: "them", text: "Ki lu masih di luar?", time: "19:42" },
          { sender: "me", text: "Iya nih masih di tempat temen", time: "19:44" },
          { sender: "them", text: "Gua nitip mie goreng ya kalo lu jadi pulang", time: "19:45" }
        ],
        script: []
      },
      {
        id: "catra",
        name: "Catra",
        isGroup: false,
        pfp: "pfpCatra",
        time: "18:50",
        unread: 0,
        preview: "Oke hati-hati di jalan nanti malem",
        messages: [
          { type: "date", text: "Today 18:48" },
          { sender: "them", text: "Jadi nugas di rumah temen lu Ki?", time: "18:48" },
          { sender: "me", text: "Jadi Cat, paling agak malem pulangnya", time: "18:49" },
          { sender: "them", text: "Oke hati-hati di jalan nanti malem", time: "18:50" }
        ],
        script: []
      },
      {
        id: "varen",
        name: "Varen",
        isGroup: false,
        pfp: "pfpVaren",
        time: "Yesterday",
        unread: 0,
        preview: "Lampu dapur kosan sering banget kedip-kedip belakangan ini",
        messages: [
          { type: "date", text: "Yesterday 22:10" },
          { sender: "them", text: "Lampu dapur kosan sering banget kedip-kedip belakangan ini", time: "22:10" }
        ],
        script: []
      },
      {
        id: "yasa",
        name: "Yasa",
        isGroup: false,
        pfp: "pfpYasa",
        time: "Yesterday",
        unread: 0,
        preview: "Iya, ntar weekend gua mau beli gorden yang tebelan",
        messages: [
          { type: "date", text: "Yesterday 19:15" },
          { sender: "me", text: "Kamar pojok bawah emang agak gelap sih Yas", time: "19:12" },
          { sender: "them", text: "Iya, ntar weekend gua mau beli gorden yang tebelan", time: "19:15" }
        ],
        script: []
      },
      {
        id: "manggala",
        name: "Manggala",
        isGroup: false,
        pfp: "pfpManggala",
        time: "Yesterday",
        unread: 0,
        preview: "Besok pagi sarapan bareng di depan gang yuk",
        messages: [
          { type: "date", text: "Yesterday 17:40" },
          { sender: "them", text: "Besok pagi sarapan bareng di depan gang yuk", time: "17:40" }
        ],
        script: []
      },
      {
        id: "aksara",
        name: "Aksara",
        isGroup: false,
        pfp: "pfpAksara",
        time: "Wednesday",
        unread: 0,
        preview: "Gua udah beli gembok baru buat pintu kamar",
        messages: [
          { type: "date", text: "Wednesday 20:05" },
          { sender: "them", text: "Gua udah beli gembok baru buat pintu kamar", time: "20:05" }
        ],
        script: []
      },
      {
        id: "parvez",
        name: "Parvez",
        isGroup: false,
        pfp: "pfpParvez",
        time: "Tuesday",
        unread: 0,
        preview: "Kamar mandi bawah airnya kadang suka mati tengah malem",
        messages: [
          { type: "date", text: "Tuesday 21:14" },
          { sender: "them", text: "Kamar mandi bawah airnya kadang suka mati tengah malem", time: "21:14" }
        ],
        script: []
      }
    ]
  }
};
