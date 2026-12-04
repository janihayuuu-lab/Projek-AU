const AU_DATA = {
  // ==========================================
  // 1. PUSAT GAMBAR (Ganti dengan nama file di folder assets/)
  // ==========================================
  images: {
    lockWallpaper: "./assets/lock-wallpaper.jpg",
    homeWallpaper: "./assets/home-wallpaper.jpg",
    chatWallpaper: "./assets/chat-wallpaper.jpg",
    
    // Foto untuk 2 Widget Kotak (2x2) di Home Screen Layar 1
    widgetPhoto1: "./assets/widget-1.jpg",
    widgetPhoto2: "./assets/widget-2.jpg",

    // Foto Profil Karakter & Grup
    pfpUser: "./assets/pfp-mc.jpg",
    pfpMamskist: "./assets/pfp-mamskist.jpg",
    pfpGroup1: "./assets/pfp-grup.jpg",
    pfpBerliana: "./assets/pfp-berliana.jpg",
    pfpFira: "./assets/pfp-fira.jpg"
  },

  // ==========================================
  // 2. PENGATURAN LOCK SCREEN & SANDI
  // ==========================================
  phone: {
    time: "04.22",
    dateWeather: "Thu 7, 18°",
    password: "senja", // Sandi huruf/angka (tidak peduli huruf besar/kecil)
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: [
      {
        app: "Calendar",
        icon: "📅",
        title: "Calendar",
        body: "06.10 - Sarapan di Roti Gempol",
        time: "now"
      },
      {
        app: "Messages",
        icon: "💬",
        title: "Messages",
        body: "Ujang Kedu💙: Jeo: Awas kalau nanti pagi ...",
        time: "now"
      }
    ]
  },

  // ==========================================
  // 3. DATA WHATSAPP (Personal Chat, Group Chat & Calls)
  // ==========================================
  whatsapp: {
    chats: [
      {
        id: "you",
        name: "Jeo (You)",
        type: "personal",
        status: "online",
        pfp: "pfpUser",
        time: "5:19 pm",
        unread: 0,
        pinned: true,
        preview: "Catatan barang besok pagi...",
        messages: [
          { sender: "me", text: "Jangan lupa bawa kunci cadangan loker.", time: "5:19 pm", read: true }
        ],
        script: []
      },
      {
        id: "mamskist",
        name: "Mamskist",
        type: "personal",
        status: "online",
        pfp: "pfpMamskist",
        time: "4:13 pm",
        unread: 2,
        pinned: false,
        preview: "Voice call • 16 secs",
        messages: [
          { type: "date", text: "21 November 2026" },
          { sender: "them", text: "Jadi ketemu jam 6 besok?", time: "7:58 am" },
          { type: "date", text: "22 November 2026" },
          { type: "call", direction: "in", label: "Voice call", sub: "16 secs", time: "6:14 pm" },
          { sender: "them", text: "Posisi di mana sekarang? Kok susah dihubungi?", time: "6:15 pm" }
        ],
        // Alur interaktif: auto-typing MC + balasan otomatis
        script: [
          {
            role: "me_autotype",
            text: "Baru sampai depan gang, tadi HP ke-silent maaf",
            time: "6:16 pm",
            replies: [
              { sender: "them", text: "Yaudah buruan masuk, yang lain udah nunggu dari tadi.", time: "6:16 pm", reaction: "👍" }
            ]
          },
          {
            role: "me_autotype",
            text: "Iya ini langsung jalan ke dalam",
            time: "6:17 pm",
            replies: [
              { sender: "them", text: "Oke hati-hati.", time: "6:17 pm" }
            ]
          }
        ]
      },
      {
        id: "grup_penguasa",
        name: "4 calon penguasa",
        type: "group",
        status: "2 online",
        pfp: "pfpGroup1",
        time: "9:28 am",
        unread: 5,
        pinned: false,
        preview: "Fira: Kalian jadi kumpul di...",
        messages: [
          { type: "date", text: "15 November 2026" },
          {
            sender: "them",
            senderName: "Putri aka Nyai BAYAT",
            senderColor: "#b45309",
            pfp: "",
            text: "Besok jangan ada yang telat ya!",
            time: "9:28 am",
            reaction: "❌"
          },
          { type: "date", text: "Sunday" },
          {
            sender: "them",
            senderName: "Berliana",
            senderColor: "#be185d",
            pfp: "pfpBerliana",
            text: "Aku berangkat agak siangan dikit",
            time: "8:54 am",
            reaction: "❌"
          },
          {
            sender: "them",
            senderName: "Fira",
            senderColor: "#1d4ed8",
            pfp: "pfpFira",
            text: "Kalian jadi kumpul di tempat biasa kan?",
            time: "9:28 am",
            reaction: "🗿"
          }
        ],
        script: [
          {
            role: "me_autotype",
            text: "Jadi kok, aku udah di jalan ini",
            time: "9:29 am",
            replies: [
              {
                sender: "them",
                senderName: "Fira",
                senderColor: "#1d4ed8",
                pfp: "pfpFira",
                text: "Mantap, ditunggu ya!",
                time: "9:29 am"
              }
            ]
          }
        ]
      }
    ],
    calls: [
      { name: "Mamskist", missed: true, time: "25 November, 12:21 pm", note: "Silenced by Do Not Disturb" },
      { name: "Mamskist", missed: false, time: "22 November, 6:14 pm", note: "" },
      { name: "Ujang Kedu💙", missed: true, time: "17 November, 5:33 pm", note: "Silenced by Do Not Disturb" },
      { name: "Fira", missed: false, time: "15 November, 7:29 pm", note: "" }
    ]
  }
};
