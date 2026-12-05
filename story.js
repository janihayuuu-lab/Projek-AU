const AU_DATA = {
  // ==========================================
  // 1. PUSAT FOTO (Wallpaper, Widget & Profil)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lockscreen.jpg",
    homeWallpaper: "./assets/homescreen.jpg",

    // 3 Widget Foto Halaman 1
    widgetPhoto1: "./assets/widget1.jpg", // Kotak 2x2 kiri atas
    widgetPhoto2: "./assets/widget2.jpg", // Persegi panjang lebar 4x2 tengah
    widgetPhoto3: "./assets/widget3.jpg", // Kotak 2x2 kanan bawah

    // Foto Profil Grup & Anggota
    pfpGroup: "./assets/pfp-pic.jpg",
    pfpAuriga: "./assets/pfp-auriga.jpg",
    pfpKaivan: "./assets/pfp-kaivan.jpg",
    pfpBentala: "./assets/pfp-bentala.jpg"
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
        body: "Auriga: Awas kalau nanti pagi telat lagi ke Roti Gempol",
        time: "now"
      }
    ]
  },

  // ==========================================
  // 3. DATA MESSAGES (Khusus Group Chat)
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
        preview: "Auriga: Awas kalau nanti pagi telat lagi ke Roti Gempol",
        messages: [
          { type: "date", text: "Today 04:20" },
          { sender: "them", senderName: "Kaivan", text: "Udah pada bangun belum?", time: "04:20" },
          { sender: "them", senderName: "Auriga", text: "Awas kalau nanti pagi telat lagi ke Roti Gempol", time: "04:22" }
        ],
        script: [
          {
            text: "Udah bangun kok, ini baru siap-siap jalan",
            time: "04:23",
            replies: [
              { sender: "them", senderName: "Bentala", text: "Bagus, yang lain udah pada nunggu di depan.", time: "04:23" }
            ]
          },
          {
            text: "Oke 10 menit lagi sampai",
            time: "04:24",
            replies: [
              { sender: "them", senderName: "Auriga", text: "Hati-hati di jalan.", time: "04:24" }
            ]
          }
        ]
      }
    ]
  }
};
