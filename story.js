const AU_DATA = {
  // ==========================================
  // 1. PUSAT FOTO (Folder ./assets/)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lockscreen.jpg",
    homeWallpaper: "./assets/homescreen.jpg",
    widgetPhoto1: "./assets/widget1.jpg",
    widgetPhoto2: "./assets/widget2.jpg",
    widgetPhoto3: "./assets/widget3.jpg",
    pfpGroup: "./assets/pfp-tahubulat.jpg",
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
  // 2. PUSAT AUDIO (Sesuai File di Folder ./audio/)
  // ==========================================
  audio: {
    notifImess: "./audio/notif-imess.mp3",
    ketik: "./audio/ketik.mp3",
    pesanKirim: "./audio/pesan-kirim.mp3",
    pesanMasuk: "./audio/pesan-masuk.mp3",
    ambienceSupermarket: "./audio/ambience-supermarket.mp3",
    beepKasir: "./audio/beep-kasir.mp3",
    footSteps: "./audio/foot-steps.mp3"
  },

  // ==========================================
  // 3. PENGATURAN LOCK SCREEN & SANDI (HP Alsaki)
  // ==========================================
  phone: {
    owner: "Alsaki",
    time: "21.06",
    dateWeather: "Thu 12, 24°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Messages",
        title: "Tahu Bulat 500-an",
        body: "Manggala: Nah, akhirnya ada temennya. Lu ngalamin apa, Vez?",
        time: "now"
      }
    ]
  },

  // ==========================================
  // 4. DATA MESSAGES (Grup Tahu Bulat 500-an)
  // ==========================================
  messagesApp: {
    threads: [
      {
        id: "tahu-bulat",
        name: "Tahu Bulat 500-an",
        isGroup: true,
        pfp: "pfpGroup",
        time: "21:06",
        unread: 1,
        initialBgm: "ambienceSupermarket",
        preview: "Manggala: Nah, akhirnya ada temennya. Lu ngalamin apa, Vez?",
        messages: [
          { type: "date", text: "Today 21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Woi, udah pada di kamar masing-masing kan?", time: "21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Gua penasaran deh, selama tinggal di kosan ini, kalian pernah gak sih ngalamin hal aneh atau ganjil?", time: "21:05" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Jujur gua sering ngalamin, cuma selama ini gua tahan cerita karena takut bikin kalian parno", time: "21:05" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Lah, sama anjir, gua kira gua doang yang ngerasa", time: "21:06" },
          { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua juga diem-diem aja soalnya takut dikira halu", time: "21:06" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Nah, akhirnya ada temennya. Lu ngalamin apa, Vez?", time: "21:06" }
        ],
        script: [
          {
            text: "Apa, nih, rame-rame?!",
            time: "21:06",
            bgm: "ambienceSupermarket",
            replies: []
          },
          {
            text: "Baru aja kelar milih cemilan di supermarket malah disuguhin topik beginian",
            time: "21:06",
            replies: [
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Jadi waktu itu sekitar jam 11 malem, gua baru keluar dari kamar mandi bawah", time: "21:07" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Pas jalan di lorong mau naik tangga, gua papasan tuh sama Davka", time: "21:07", sfx: "footSteps" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua sapa kan, tapi dia cuma senyum tipis doang terus jalan lurus ke arah dapur", time: "21:07" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Eh pas gua nyampe lantai atas dan mau masuk kamar, gua kaget setengah mati", time: "21:08" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Davka baru aja buka pintu kamarnya dari dalem sambil bawa handuk", time: "21:08" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gua tanya dong, dan dia bilang dia baru mau turun mandi. Merinding seketika gua anjir", time: "21:08" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Terus yang papasan sama gua di lorong tadi siapa?! Gua belom cerita apa-apa sih ke Davka sampe sekarang", time: "21:08" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Shit! Real merinding gua bacanya", time: "21:09" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "ANJIR VEZ SERIUS LU?!", time: "21:09" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Kenapa baru bilang sekarang gila?!", time: "21:09" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Pantesan malem itu pas gua turun ke dapur, lampu dapurnya kedip-kedip sendiri padahal gak ada orang", time: "21:09" }
            ]
          },
          {
            text: "Seriusan itu Vez?! Jangan ngadi-ngadi lu malem-malem gini",
            time: "21:10",
            replies: [
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Sumpah demi Tuhan Ki, ngapain gua bohong hal begituan", time: "21:10" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Gak beres nih kosan, gua juga mau ngaku deh mumpung semuanya lagi buka kartu", time: "21:10" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Gua juga pernah woi, sumpah ini bikin gua susah tidur tiap malem", time: "21:10" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Lu kenapa Yas?", time: "21:10" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Gua sering banget ngerasa kayak ada yang ngawasin dari luar jendela kamar gua", time: "21:11" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Mana gorden kamar gua tipis banget kan tembus pandang kalo lampu kamar nyala", time: "21:11" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Pernah sekali gua nekat ngintip dari balik selimut pas tengah malem, dan beneran ada bayangan item tinggi berdiri persis di depan kaca", time: "21:11" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Damn! Langsung gua tutupin seluruh badan gua pake selimut sampe pagi", time: "21:11" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Yas, kamar lu kan di lantai bawah paling pojok, sebelahnya langsung kebun belakang yang gelap itu...", time: "21:11" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Anjir kebun belakang kosan kita kan pohonnya rimbun banget, gak ada lampu lagi", time: "21:12" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Justru itu yang bikin gua lemes tiap malem, mana jendela kamar gua ngadep langsung ke kebun itu", time: "21:12" }
            ]
          },
          {
            text: "Ya Allah Yas, padahal minggu kemaren gua baru aja nongkrong di kamar lu sampe malem...",
            time: "21:12",
            replies: [
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Kalo gua lebih ke sering diganggu anak kecil sih", time: "21:12" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Dari awal gua pindah ke sini, gua sering banget denger suara bocah lagi main-main gitu", time: "21:12" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Awalnya gua pikir itu cucunya Ibu kos yang kebetulan lagi berkunjung, soalnya suaranya kedengeran dari lantai bawah", time: "21:13" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Oh iya, Ibu kos kan emang punya cucu ya, kadang suka main ke sini", time: "21:13" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nah makanya gua santai aja awalnya, gua kira emang cucunya lagi nginep", time: "21:13" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Tapi lama-lama aneh, tiap gua mau tidur pasti sayup-sayup kedengeran suara anak kecil ketawa. Jelas banget", time: "21:13" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Tapi kok gua gak pernah denger apa-apa ya Sar? Padahal kamar kita kan sebelahan...", time: "21:13" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Itu dia Vi yang bikin gua mulai mikir macem-macem", time: "21:14" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Puncaknya tuh suatu malem, gua ketiduran dengan posisi tangan terlentang di kasur", time: "21:14" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Gua ngerasa jelas banget ada tangan kecil yang mainin jari-jari gua", time: "21:14" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Waktu itu karena gua ngantuk berat ya gua pikir cuma perasaan gua aja", time: "21:14" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Anjir merinding gua", time: "21:14" }
            ]
          },
          {
            text: "Bentar-bentar, cucunya Ibu kos kan gak pernah nginep di kosan Sar...",
            time: "21:15",
            replies: [
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Terus terus, lu apain Sar?!", time: "21:15" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Karena gua mulai takut sendirian di kamar, akhirnya gua beli hamster kan yang waktu itu loh", time: "21:15" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Niatnya biar ada temen aja di kamar biar gak sepi-sepi amat", time: "21:15" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Oh iya gua inget, yang lu taruh di kandang deket meja belajar kan?", time: "21:15" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Iya Ka", time: "21:15" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nah, kalian mau tau gak ke mana hilangnya hamster gua?", time: "21:16" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Ke mana woi?! Bukannya lu kasih ke temen lu?!", time: "21:16" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Nggak Dav...", time: "21:16" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Hamster itu cuma bertahan 3 hari di kamar gua", time: "21:16" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Di hari ketiga pas gua cek, gua nemuin hamster gua udah mati dengan keadaan perutnya bolong", time: "21:16" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "SYOK GUA", time: "21:16" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "DEMI APA?!", time: "21:16" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Gila, dimakan tikus kali Sar?", time: "21:17" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Kandangnya ketutup rapet Vez, gak mungkin tikus bisa masuk", time: "21:17" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Heranlah gua, masa kalian pelakunya, gak mungkin kan. Di situ gua masih coba positif thinking kalau pelakunya pasti hewan liar atau apa, terus gua buanglah bangkai hamster gua", time: "21:17" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Akhirnya gak lama dari situ, pas gua pulang cepet, kejadian lagi", time: "21:17" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Baru aja gua mau masukin kunci ke lubang pintu kamar gua", time: "21:17" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Tiba-tiba ada yang gedor pintu kenceng banget dari dalem kamar gua", time: "21:17" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "HAH?! Padahal kamar lu dikunci dari luar?!", time: "21:18" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Iya Ren, kuncinya jelas-jelas ada di tangan gua! Lah siapa yang masuk kamar gua?!", time: "21:18" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Setelah gedorannya hilang, dengan segenap jiwa gua yang rasanya udah melayang setengah, gua nekat buka kunci pintunya", time: "21:18" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Dan pas kebuka... kosong melompong. Bahkan kamar gua juga rapi banget persis kayak sebelum gua tinggal", time: "21:18" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Asli gua gemeteran banget di depan pintu, antara mau masuk atau kabur", time: "21:18" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Terus lu jadi masuk Sar?", time: "21:18" },
              { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Masuk Ka, soalnya gua bingung mau ke mana lagi. Tapi malem itu gua tidur sambil nyalain lampu sama muter murottal sampe pagi", time: "21:19" }
            ]
          },
          {
            text: "Gila sih Sar, gua merinding banget baca cerita lu sampe bulu kuduk gua berdiri semua di kasir ini",
            time: "21:19",
            sfx: "beepKasir",
            replies: [
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Gila sih, gua kira kamar lantai atas paling aman...", time: "21:19" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Oh iya, lu tadi mau cerita apa Ren?", time: "21:19" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Nah, ini nih yang bikin gua tremor sampe sekarang", time: "21:20" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Gua pernah liat di dapur ada cewek, tapi wujudnya transparan gitu", time: "21:20" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Posisinya lagi berdiri membelakangi gua di depan wastafel", time: "21:20" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Yang otomatis perlahan gua mundur teratur dan langsung kabur ke kamar sebelum dia sadar gua liat", time: "21:20" }
            ]
          },
          {
            text: "WOI",
            time: "21:20",
            replies: []
          },
          {
            text: "Gua belum pulang, nih",
            time: "21:20",
            replies: []
          },
          {
            text: "😭😭😭😭",
            time: "21:21",
            replies: []
          },
          {
            text: "Gua baru balik dari rumah ortu, ini masih di parkiran supermarket mau otw pulang ke kosan",
            time: "21:21",
            bgm: "stop",
            sfx: "footSteps",
            replies: []
          },
          {
            text: "Kalian malah bikin gua takut balik anjir!",
            time: "21:21",
            replies: [
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Yah, kirain lu udah di kamar dari tadi sore Ki", time: "21:21" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Hati-hati di jalan Ki, langsung masuk kamar aja pas nyampe kosan, jangan mampir ke dapur dulu", time: "21:22" }
            ]
          },
          {
            text: "Yah, padahal gua mau buat mie",
            time: "21:22",
            replies: []
          },
          {
            text: "Gua laper jir",
            time: "21:22",
            replies: []
          }
        ]
      }
    ]
  }
};
