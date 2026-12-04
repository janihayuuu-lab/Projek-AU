const AU_DATA = {
  // ==========================================
  // 1. PUSAT FOTO (Ubah 3 foto widget & wallpaper di sini)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lock-wallpaper.jpg",
    homeWallpaper: "./assets/home-wallpaper.jpg",

    // 3 Widget Foto sesuai tata letak referensi:
    widgetPhoto1: "./assets/widget-1.jpg", // Kotak 2x2 kiri atas
    widgetPhoto2: "./assets/widget-2.jpg", // Persegi panjang lebar 4x2 tengah
    widgetPhoto3: "./assets/widget-3.jpg", // Kotak 2x2 kanan bawah

    // Foto Profil Kontak Messages
    pfpUjang: "./assets/pfp-ujang.jpg",
    pfpMamskist: "./assets/pfp-mamskist.jpg"
  },

  // ==========================================
  // 2. PENGATURAN LOCK SCREEN & SANDI
  // ==========================================
  phone: {
    time: "04.22",
    dateWeather: "Thu 7, 18°",
    password: "senja", // Sandi untuk membuka layar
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
        title: "Messages",
        body: "Ujang Kedu💙: Jeo: Awas kalau nanti pagi ...",
        time: "now"
      }
    ]
  },

  // ==========================================
  // 3. DATA MESSAGES (Klik ikon Messages untuk masuk)
  // ==========================================
  messagesApp: {
    threads: [
      {
        id: "ujang",
        name: "Ujang Kedu💙",
        pfp: "pfpUjang",
        time: "04:22",
        unread: 2,
        preview: "Jeo: Awas kalau nanti pagi telat lagi",
        messages: [
          { type: "date", text: "Today 04:20" },
          { sender: "them", text: "Jeo udah bangun belum?", time: "04:20" },
          { sender: "them", text: "Awas kalau nanti pagi telat lagi ke Roti Gempol", time: "04:22" }
        ],
        script: [
          {
            text: "Udah bangun kok, ini baru siap-siap jalan",
            time: "04:23",
            replies: [
              { sender: "them", text: "Bagus, yang lain udah pada nunggu di depan.", time: "04:23" }
            ]
          },
          {
            text: "Oke 10 menit lagi sampai",
            time: "04:24",
            replies: [
              { sender: "them", text: "Hati-hati di jalan.", time: "04:24" }
            ]
          }
        ]
      },
      {
        id: "mamskist",
        name: "Mamskist",
        pfp: "pfpMamskist",
        time: "Yesterday",
        unread: 0,
        preview: "Jangan lupa bawa kunci cadangan ya",
        messages: [
          { type: "date", text: "Yesterday 21:15" },
          { sender: "them", text: "Jangan lupa bawa kunci cadangan ya", time: "21:15" },
          { sender: "me", text: "Siap, udah dimasukin tas", time: "21:17" }
        ],
        script: []
      }
    ]
  }
};
