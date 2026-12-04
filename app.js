document.addEventListener("DOMContentLoaded", () => {
  const { images, phone, whatsapp } = AU_DATA;

  // 1. Terapkan Semua Gambar dari story.js
  document.getElementById("lockScreen").style.backgroundImage = `url('${images.lockWallpaper}')`;
  document.getElementById("passScreen").style.backgroundImage = `url('${images.lockWallpaper}')`;
  document.getElementById("homeScreen").style.backgroundImage = `url('${images.homeWallpaper}')`;
  document.getElementById("widgetPhoto1").style.backgroundImage = `url('${images.widgetPhoto1}')`;
  document.getElementById("widgetPhoto2").style.backgroundImage = `url('${images.widgetPhoto2}')`;
  document.getElementById("waMessages").style.backgroundImage = `url('${images.chatWallpaper}')`;

  // 2. Isi Waktu, Tanggal & Notifikasi Lock Screen
  document.getElementById("sbTime").textContent = phone.time;
  document.getElementById("lockClock").textContent = phone.time;
  document.getElementById("lockDate").textContent = phone.dateWeather;
  document.getElementById("passHint").textContent = phone.passwordHint;

  const lockNotifsEl = document.getElementById("lockNotifs");
  phone.notifications.forEach(n => {
    lockNotifsEl.innerHTML += `
      <div class="notif-card">
        <div class="notif-icon">${n.icon}</div>
        <div class="notif-body">
          <div class="notif-head"><span>${n.title}</span><small>${n.time}</small></div>
          <p>${n.body}</p>
        </div>
      </div>
    `;
  });

  // 3. Bangun iOS Virtual Keyboard (Untuk Sandi & Auto-Typing WA)
  const KB_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["SHIFT", "Z", "X", "C", "V", "B", "N", "M", "DEL"],
    ["123", "SPACE", "OK"]
  ];

  function buildKeyboard(containerId, interactive = false) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    KB_ROWS.forEach(row => {
      const rowDiv = document.createElement("div");
      rowDiv.className = "kb-row";
      row.forEach(key => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "kb-key";
        btn.dataset.key = key;

        if (key === "SHIFT") { btn.textContent = "⇧"; btn.classList.add("special"); }
        else if (key === "DEL") { btn.textContent = "⌫"; btn.classList.add("special"); }
        else if (key === "123") { btn.textContent = "123"; btn.classList.add("special"); }
        else if (key === "SPACE") { btn.textContent = "space"; btn.classList.add("space"); }
        else if (key === "OK") { btn.textContent = "OK"; btn.classList.add("ok-key"); }
        else { btn.textContent = key.toLowerCase(); }

        if (interactive) {
          btn.addEventListener("click", () => handlePassKey(key));
        }
        rowDiv.appendChild(btn);
      });
      container.appendChild(rowDiv);
    });
  }

  buildKeyboard("passKeyboard", true);
  buildKeyboard("chatKeyboard", false);

  // 4. Navigasi Lock Screen -> Sandi -> Home Screen
  const lockScreen = document.getElementById("lockScreen");
  const passScreen = document.getElementById("passScreen");
  const homeScreen = document.getElementById("homeScreen");
  const waApp = document.getElementById("waApp");
  const statusBar = document.getElementById("statusBar");
  const passDisplay = document.getElementById("passDisplay");
  const passError = document.getElementById("passError");

  function showScreen(target, darkStatus = false) {
    [lockScreen, passScreen, homeScreen, waApp].forEach(s => s.classList.remove("active"));
    target.classList.add("active");
    statusBar.classList.toggle("dark-text", darkStatus && !document.body.classList.contains("dark-mode"));
  }

  document.getElementById("unlockTrigger").addEventListener("click", () => showScreen(passScreen));
  document.getElementById("cancelPassBtn").addEventListener("click", () => {
    passDisplay.value = "";
    passError.textContent = "";
    showScreen(lockScreen);
  });
  document.getElementById("lockAgainBtn").addEventListener("click", () => {
    passDisplay.value = "";
    showScreen(lockScreen);
  });

  document.getElementById("togglePassEye").addEventListener("click", () => {
    passDisplay.type = passDisplay.type === "password" ? "text" : "password";
  });

  function handlePassKey(key) {
    passError.textContent = "";
    if (key === "DEL") {
      passDisplay.value = passDisplay.value.slice(0, -1);
    } else if (key === "SPACE") {
      passDisplay.value += " ";
    } else if (key === "OK") {
      if (passDisplay.value.trim().toLowerCase() === phone.password.toLowerCase()) {
        passDisplay.value = "";
        showScreen(homeScreen);
      } else {
        passError.textContent = "Kata sandi salah. Coba lagi.";
        const box = document.getElementById("passInputBox");
        box.classList.remove("shake");
        void box.offsetWidth;
        box.classList.add("shake");
      }
    } else if (key.length === 1) {
      passDisplay.value += key.toLowerCase();
    }
  }

  // 5. Home Screen Swipe Dots & Control Center
  const homePages = document.getElementById("homePages");
  const dots = document.querySelectorAll(".dot");

  homePages.addEventListener("scroll", () => {
    const pageIndex = Math.round(homePages.scrollLeft / homePages.clientWidth);
    dots.forEach((d, idx) => d.classList.toggle("active", idx === pageIndex));
  });

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.page);
      homePages.scrollTo({ left: idx * homePages.clientWidth, behavior: "smooth" });
    });
  });

  const controlCenter = document.getElementById("controlCenter");
  statusBar.addEventListener("click", () => controlCenter.classList.toggle("open"));
  document.getElementById("closeCcBtn").addEventListener("click", () => controlCenter.classList.remove("open"));

  document.getElementById("brightnessSlider").addEventListener("input", e => {
    const val = Number(e.target.value);
    document.getElementById("brightnessOverlay").style.opacity = (100 - val) / 100;
  });

  document.getElementById("toggleDarkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    showToast("Tema tampilan diubah");
  });

  // Toast untuk aplikasi pelengkap
  function showToast(msg) {
    const t = document.getElementById("iosToast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  document.querySelectorAll("[data-toast]").forEach(el => {
    el.addEventListener("click", () => showToast(el.dataset.toast));
  });

  // 6. WHATSAPP & MESIN AUTO-TYPING
  const waChatList = document.getElementById("waChatList");
  const waCallList = document.getElementById("waCallList");
  const waRoom = document.getElementById("waRoom");
  const waMessages = document.getElementById("waMessages");
  const waInputBox = document.getElementById("waInputBox");
  const waSendBtn = document.getElementById("waSendBtn");
  const chatKeyboard = document.getElementById("chatKeyboard");

  function openWhatsApp() {
    showScreen(waApp, true);
  }

  document.getElementById("openWhatsAppBtn").addEventListener("click", openWhatsApp);
  document.getElementById("dockWaBtn").addEventListener("click", openWhatsApp);
  document.getElementById("exitWaBtn").addEventListener("click", () => showScreen(homeScreen, false));

  // Tab Navigasi WA
  document.querySelectorAll("#waBottomNav button[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#waBottomNav button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".wa-view").forEach(v => v.classList.remove("active"));
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Render Daftar Chat & Calls
  function renderChatList() {
    waChatList.innerHTML = "";
    whatsapp.chats.forEach(c => {
      const pfpSrc = images[c.pfp] || "";
      waChatList.innerHTML += `
        <div class="chat-item" data-id="${c.id}">
          <img src="${pfpSrc}" alt="${c.name}" />
          <div class="chat-info">
            <div class="chat-row1"><b>${c.name}</b><small>${c.time}</small></div>
            <div class="chat-row2">
              <p>${c.preview}</p>
              ${c.unread > 0 ? `<span class="unread-pill">${c.unread}</span>` : ""}
            </div>
          </div>
        </div>
      `;
    });

    document.querySelectorAll(".chat-item").forEach(item => {
      item.addEventListener("click", () => openChatRoom(item.dataset.id));
    });
  }

  whatsapp.calls.forEach(call => {
    waCallList.innerHTML += `
      <div class="call-item">
        <div class="call-avatar">👤</div>
        <div class="chat-info">
          <b style="color:${call.missed ? "#ef4444" : "inherit"}">${call.name}</b>
          <p style="font-size:12px;opacity:0.75">${call.missed ? "↙" : "↗"} ${call.time}</p>
          ${call.note ? `<small style="opacity:0.65">${call.note}</small>` : ""}
        </div>
        <span>📞</span>
      </div>
    `;
  });

  let activeChat = null;
  let scriptIndex = 0;
  let typingTimer = null;
  let readyToSend = false;

  function openChatRoom(chatId) {
    activeChat = whatsapp.chats.find(c => c.id === chatId);
    if (!activeChat) return;

    activeChat.unread = 0;
    renderChatList();

    document.getElementById("roomName").textContent = activeChat.name;
    document.getElementById("roomStatus").textContent = activeChat.status;
    document.getElementById("roomPfp").src = images[activeChat.pfp] || "";

    renderMessages();
    waRoom.classList.add("open");

    scriptIndex = activeChat._progress || 0;
    triggerNextStep();
  }

  document.getElementById("backToChatsBtn").addEventListener("click", () => {
    clearInterval(typingTimer);
    waRoom.classList.remove("open");
    chatKeyboard.classList.add("hidden");
  });

  function renderMessages() {
    waMessages.innerHTML = "";
    activeChat.messages.forEach(m => {
      if (m.type === "date") {
        waMessages.innerHTML += `<div class="date-chip">${m.text}</div>`;
        return;
      }
      if (m.type === "call") {
        waMessages.innerHTML += `
          <div class="msg-row them">
            <div class="bubble call-card">
              <span>📞</span>
              <div><b>${m.label}</b><br><small>${m.sub} • ${m.time}</small></div>
            </div>
          </div>
        `;
        return;
      }

      const isMe = m.sender === "me";
      const showGroupAvatar = !isMe && activeChat.type === "group";
      const avatarHtml = showGroupAvatar
        ? (m.pfp && images[m.pfp]
            ? `<img class="msg-mini-pfp" src="${images[m.pfp]}" alt="" />`
            : `<div class="msg-mini-pfp">${(m.senderName || "?")[0]}</div>`)
        : "";

      waMessages.innerHTML += `
        <div class="msg-row ${isMe ? "me" : "them"}">
          ${avatarHtml}
          <div class="bubble">
            ${showGroupAvatar && m.senderName ? `<span class="sender-label" style="color:${m.senderColor || "#25d366"}">${m.senderName}</span>` : ""}
            <span>${m.text}</span>
            <span class="msg-time">${m.time} ${isMe ? "✓✓" : ""}</span>
            ${m.reaction ? `<span class="msg-reaction">${m.reaction}</span>` : ""}
          </div>
        </div>
      `;
    });
    waMessages.scrollTop = waMessages.scrollHeight;
  }

  function flashVirtualKey(char) {
    const upper = char === " " ? "SPACE" : char.toUpperCase();
    const keyBtn = chatKeyboard.querySelector(`.kb-key[data-key="${upper}"]`);
    if (keyBtn) {
      keyBtn.classList.add("active-key");
      setTimeout(() => keyBtn.classList.remove("active-key"), 110);
    }
  }

  function triggerNextStep() {
    clearInterval(typingTimer);
    readyToSend = false;
    waInputBox.value = "";
    waSendBtn.textContent = "🎤";
    waSendBtn.classList.remove("ready");

    const step = activeChat.script[scriptIndex];
    if (!step) {
      chatKeyboard.classList.add("hidden");
      return;
    }

    // Munculkan keyboard iOS & ketik otomatis setelah jeda 1 detik
    setTimeout(() => {
      chatKeyboard.classList.remove("hidden");
      waSendBtn.textContent = "➤";
      let charIdx = 0;

      typingTimer = setInterval(() => {
        if (charIdx < step.text.length) {
          const ch = step.text[charIdx];
          waInputBox.value += ch;
          flashVirtualKey(ch);
          charIdx++;
        } else {
          clearInterval(typingTimer);
          readyToSend = true;
          waSendBtn.classList.add("ready");
        }
      }, 65);
    }, 900);
  }

  waSendBtn.addEventListener("click", () => {
    if (!readyToSend || !activeChat) return;
    const step = activeChat.script[scriptIndex];
    if (!step) return;

    // Kirim pesan MC ke room
    activeChat.messages.push({
      sender: "me",
      text: step.text,
      time: step.time,
      read: true
    });
    activeChat.preview = step.text;
    activeChat.time = step.time;
    renderMessages();
    renderChatList();

    readyToSend = false;
    waInputBox.value = "";
    waSendBtn.textContent = "🎤";
    waSendBtn.classList.remove("ready");
    chatKeyboard.classList.add("hidden");

    // Simulasikan lawan bicara mengetik & membalas
    if (step.replies && step.replies.length > 0) {
      document.getElementById("roomStatus").textContent = "typing...";
      setTimeout(() => {
        step.replies.forEach(rep => {
          activeChat.messages.push(rep);
          activeChat.preview = rep.text;
          activeChat.time = rep.time;
        });
        document.getElementById("roomStatus").textContent = activeChat.status;
        renderMessages();
        renderChatList();

        scriptIndex++;
        activeChat._progress = scriptIndex;
        triggerNextStep();
      }, 1400);
    } else {
      scriptIndex++;
      activeChat._progress = scriptIndex;
      triggerNextStep();
    }
  });

  renderChatList();
});
