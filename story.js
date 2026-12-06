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
    time: "12.45",
    dateWeather: "Thu 12, 31°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Messages",
        title: "Tahu Bulat 500-an",
        body: "Manggala: Jogja lagi rame banget kayaknya, takut penuh di mana-mana",
        time: "now"
      },
      {
        app: "Calendar",
        title: "Calendar",
        body: "Libur Akhir Semester 3",
        time: "10m ago"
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
        time: "12:45",
        unread: 1,
        preview: "Manggala: Jogja lagi rame banget kayaknya, takut penuh di mana-mana",
        messages: [
          { type: "date", text: "Today 12:40" },
          { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Akhirnya UAS selesai", time: "12:40" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "GASS, RENCANAIN LIBURAN!", time: "12:40" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Wacana mulu lu Dav, kemarin-kemarin juga bilangnya gass ujung-ujungnya molor di kosan", time: "12:41" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Kali ini beneran anjir, otak gua udah ngebul banget ini butuh udara segar", time: "12:41" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Magic Art 3D Museum", time: "12:41" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Ya ampun Sar, jauh-jauh libur semester malah ke Kotu", time: "12:42" },
          { sender: "them", senderName: "Aksara", pfp: "pfpAksara", text: "Kan deket, tinggal naik KRL doang, hemat ongkos", time: "12:42" },
          { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Luar kota saja", time: "12:42" },
          { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Bosen gua liat gedung-gedung Jakarta mulu, berasa masih mau berangkat ngampus", time: "12:42" },
          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Setuju sama Kavi, masa semester 3 liburan cuma muter-muter Jakarta doang", time: "12:43" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Ke mana?", time: "12:43" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Bandung", time: "12:43" },
          { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Bandung macetnya sebelas dua belas sama Sudirman jam pulang kerja, Ren", time: "12:44" },
          { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Ya kan nyari ademnya doang, ngopi di Lembang", time: "12:44" },
          { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Jogja", time: "12:44" },
          { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Jogja lagi rame banget kayaknya, takut penuh di mana-mana", time: "12:45" }
        ],
        script: [
          {
            text: "SOLO",
            time: "12:45",
            replies: [
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Nah, Solo menarik tuh", time: "12:45" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Boleh juga, deket dari Jogja tapi lebih santai suasananya", time: "12:46" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Toko Roti Aren 🤤", time: "12:46" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "SUMPAH. KALIAN BENER-BENER WAJIB COBA.", time: "12:46" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Buset langsung ngegas, emang lu udah pernah ke Solo Cat?", time: "12:46" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Udah dong, waktu itu numpang lewat doang sih tapi sempet mampir ke situ", time: "12:47" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Rotinya gila enak banget, gua sampe nyesel kemaren cuma beli dikit", time: "12:47" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Boleh, tuh", time: "12:47" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Aku juga penasaran sih sama kuliner Solo, katanya murah-murah ya?", time: "12:47" },
              { sender: "them", senderName: "Yasa", pfp: "pfpYasa", text: "Murah banget Vez, aman buat kantong mahasiswa", time: "12:48" }
            ]
          },
          {
            text: "Jangan lupa TFP Warung Kopi 🤤",
            time: "12:48",
            replies: []
          },
          {
            text: "Waktu itu lu belum sempet ke sana kan Cat? Fix harus mampir sih kalau jadi ke Solo",
            time: "12:48",
            replies: [
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Belum anjir, kemaren waktunya mepet banget cuma keburu bungkus roti aren doang", time: "12:49" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "🤤🤤🤤", time: "12:49" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Sial, udah ngiler gua", time: "12:49" },
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Ini fix jadinya ke Solo nih? Naik kereta apa bawa mobil?", time: "12:49" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Kereta aja lah biar nggak capek nyetir, tinggal tidur tau-tau nyampe", time: "12:50" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Kapan?", time: "12:50" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Weekend besok", time: "12:50" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Lama", time: "12:50" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Ini baru hari Kamis woi, masa nunggu Sabtu kelamaan", time: "12:51" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Besok saja", time: "12:51" },
              { sender: "them", senderName: "Catra", pfp: "pfpCatra", text: "Jumat pagi kita cabut, biar puas kelilingnya", time: "12:51" }
            ]
          },
          {
            text: "Hari ini saja langsung",
            time: "12:51",
            replies: [
              { sender: "them", senderName: "Manggala", pfp: "pfpManggala", text: "Gila lu Ki, sekarang udah siang mana sempet pesan tiket", time: "12:52" }
            ]
          },
          {
            text: "Ya tiket kereta malem lah, tinggal pesen di aplikasi sekarang juga beres",
            time: "12:52",
            replies: [
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "GASS", time: "12:52" },
              { sender: "them", senderName: "Kavi", pfp: "pfpKavi", text: "Gua siap-siap beresin baju sekarang nih", time: "12:52" },
              { sender: "them", senderName: "Davka", pfp: "pfpDavka", text: "Anjir beneran hari ini?? Bentar gua cek tiket kereta dulu", time: "12:53" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Ayo, dah, selesai packing, nih gua", time: "12:53" },
              { sender: "them", senderName: "Varen", pfp: "pfpVaren", text: "Lah kok lu udah kelar aja Ka?! Niat banget anjir", time: "12:53" },
              { sender: "them", senderName: "Caraka", pfp: "pfpCaraka", text: "Udah gua siapin dari semalem, tinggal angkut koper doang ini mah", time: "12:54" },
              { sender: "them", senderName: "Parvez", pfp: "pfpParvez", text: "Eh, sabarlah, tak minta uang sama Papa Mama dulu", time: "12:54" }
            ]
          }
        ]
      },
      {
        id: "caraka",
        name: "Caraka",
        isGroup: false,
        pfp: "pfpCaraka",
        time: "11:20",
        unread: 0,
        preview: "Aman Ki, tinggal kumpul lembar jawaban doang ini",
        messages: [
          { type: "date", text: "Today 11:18" },
          { sender: "me", text: "Ka, ruang ujian lu udah beres?", time: "11:18" },
          { sender: "them", text: "Aman Ki, tinggal kumpul lembar jawaban doang ini", time: "11:20" }
        ],
        script: []
      },
      {
        id: "davka",
        name: "Davka",
        isGroup: false,
        pfp: "pfpDavka",
        time: "10:05",
        unread: 0,
        preview: "Abis UAS pokoknya wajib cabut dari Jakarta",
        messages: [
          { type: "date", text: "Today 10:02" },
          { sender: "them", text: "Ki, kepala gua mau meledak baca materi semalem", time: "10:02" },
          { sender: "me", text: "Sama Dav, tahan dikit lagi kelar kok", time: "10:04" },
          { sender: "them", text: "Abis UAS pokoknya wajib cabut dari Jakarta", time: "10:05" }
        ],
        script: []
      },
      {
        id: "kavi",
        name: "Kavi",
        isGroup: false,
        pfp: "pfpKavi",
        time: "Yesterday",
        unread: 0,
        preview: "Besok siang abis kelar langsung ramein grup aja",
        messages: [
          { type: "date", text: "Yesterday 20:15" },
          { sender: "me", text: "Kav, jadwal kereta malem ke Jawa Tengah biasanya jam berapa aja?", time: "20:12" },
          { sender: "them", text: "Banyak yang jam 8 atau 9 malem dari Gambir sama Senen. Besok siang abis kelar langsung ramein grup aja", time: "20:15" }
        ],
        script: []
      },
      {
        id: "catra",
        name: "Catra",
        isGroup: false,
        pfp: "pfpCatra",
        time: "Yesterday",
        unread: 0,
        preview: "Asli lu harus nyobain sih kalau mampir ke sana",
        messages: [
          { type: "date", text: "Yesterday 18:40" },
          { sender: "them", text: "Ki, tempat kopi yang lu ceritain di Solo kemaren namanya apa?", time: "18:38" },
          { sender: "me", text: "TFP Warung Kopi di Pasar Gede, Cat", time: "18:39" },
          { sender: "them", text: "Asli lu harus nyobain sih kalau mampir ke sana", time: "18:40" }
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
        preview: "Oke sip, ketemu besok siang",
        messages: [
          { type: "date", text: "Yesterday 16:10" },
          { sender: "them", text: "Besok sesi terakhir lu jam berapa Ki?", time: "16:08" },
          { sender: "me", text: "Jam setengah 12 udah kelar harusnya", time: "16:09" },
          { sender: "them", text: "Oke sip, ketemu besok siang", time: "16:10" }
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
        preview: "Iya, dari Jogja naik KRL cuma sejam nyampe",
        messages: [
          { type: "date", text: "Yesterday 14:22" },
          { sender: "me", text: "Yas, jalur KRL Jogja–Solo sekarang masih gampang kan?", time: "14:20" },
          { sender: "them", text: "Iya, dari Jogja naik KRL cuma sejam nyampe", time: "14:22" }
        ],
        script: []
      },
      {
        id: "manggala",
        name: "Manggala",
        isGroup: false,
        pfp: "pfpManggala",
        time: "Wednesday",
        unread: 0,
        preview: "Jangan lupa bawa jaket tebel kalau jadi berangkat",
        messages: [
          { type: "date", text: "Wednesday 21:05" },
          { sender: "them", text: "Jangan lupa bawa jaket tebel kalau jadi berangkat", time: "21:05" }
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
        preview: "Padahal Kotu juga seru tau buat foto-foto",
        messages: [
          { type: "date", text: "Wednesday 17:30" },
          { sender: "them", text: "Padahal Kotu juga seru tau buat foto-foto", time: "17:30" }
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
        preview: "Kabari ya Ki kalau anak-anak udah fix tujuannya",
        messages: [
          { type: "date", text: "Tuesday 19:14" },
          { sender: "them", text: "Kabari ya Ki kalau anak-anak udah fix tujuannya", time: "19:14" }
        ],
        script: []
      }
    ]
  }
};
