const AU_DATA = {
  // ==========================================
  // 1. PUSAT FOTO (Ubah foto widget, wallpaper & profil kontak di sini)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lock-wallpaper.jpg",
    homeWallpaper: "./assets/home-wallpaper.jpg",

    // 3 Widget Foto
    widgetPhoto1: "./assets/widget-1.jpg", // Kotak 2x2 kiri atas
    widgetPhoto2: "./assets/widget-2.jpg", // Persegi panjang lebar 4x2 tengah
    widgetPhoto3: "./assets/widget-3.jpg", // Kotak 2x2 kanan bawah

    // Foto Profil Kontak Messages
    pfpGroup: "./assets/pfp-group.jpg", // Foto grup Partner in Crime
    pfpMama: "./assets/pfp-mama.jpg"    // Foto kontak personal Mama
  },

  // ==========================================
  // 2. PENGATURAN LOCK SCREEN & SANDI
  // ==========================================
  phone: {
    time: "04.22",
    dateWeather: "Thu 7, 18°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Calendar",
        title: "Calendar",
        body: "06.10 - Sarapan di Roti Gempol",
        time: "now"
      },
      {
        app: "Messages",
        title: "Partner in Crime",
        body: "Awas kalau nanti pagi telat lagi ...",
        time: "now"
      }
    ]
  },

  // ==========================================
  // 3. DATA MESSAGES (Grup Partner in Crime & Mama)
  // ==========================================
  messagesApp: {
    threads: [
      {
        id: "partner-in-crime",
        name: "Partner in Crime",
        isGroup: true,
        pfp: "pfpGroup",
        time: "04:22",
        unread: 1,
        preview: "Awas kalau nanti pagi telat lagi",
        messages: [
          { type: "date", text: "Today 04:20" },
          { sender: "them", senderName: "Raka", text: "Udah pada bangun belum?", time: "04:20" },
          { sender: "them", senderName: "Bima", text: "Awas kalau nanti pagi telat lagi ke Roti Gempol", time: "04:22" }
        ],
        script: [
          {
            text: "Udah bangun kok, ini baru siap-siap jalan",
            time: "04:23",
            replies: [
              { sender: "them", senderName: "Raka", text: "Bagus, yang lain udah pada nunggu di depan.", time: "04:23" }
            ]
          },
          {
            text: "Oke 10 menit lagi sampai",
            time: "04:24",
            replies: [
              { sender: "them", senderName: "Bima", text: "Hati-hati di jalan.", time: "04:24" }
            ]
          }
        ]
      },
      {
        id: "mama",
        name: "Mama",
        isGroup: false,
        pfp: "pfpMama",
        time: "Yesterday",
        unread: 0,
        preview: "Jangan lupa bawa kunci cadangan ya",
        messages: [
          { type: "date", text: "Yesterday 21:15" },
          { sender: "them", text: "Jangan lupa bawa kunci cadangan ya", time: "21:15" },
          { sender: "me", text: "Siap Ma, udah dimasukin tas", time: "21:17" }
        ],
        script: []
      }
    ]
  }
};
