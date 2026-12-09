document.addEventListener("DOMContentLoaded", () => {
  const data = typeof AU_DATA !== "undefined" ? AU_DATA : {};
  const images = data.images || {};
  const audioMap = data.audio || {};
  const phone = data.phone || {
    time: "21.06",
    dateWeather: "Thu 12, 24°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: []
  };
  const threadsData = (data.messagesApp && data.messagesApp.threads) || [];

  // ============================================================
  // MESIN PEMUTAR MULTI-AUDIO (BGM LOOP, SYSTEM SFX & OVERLAP)
  // ============================================================
  let activeBgm = null;
  let activeBgmKey = null;

  // Pool 5 channel khusus suara ketik cepat agar tidak saling memotong
  const typingPool = [];
  let typingPoolIdx = 0;
  if (audioMap.ketik) {
    for (let i = 0; i < 5; i++) {
      const a = new Audio(audioMap.ketik);
      a.volume = 0.45;
      typingPool.push(a);
    }
  }

  function playTypingSound() {
    if (typingPool.length === 0) return;
    const sound = typingPool[typingPoolIdx];
    typingPoolIdx = (typingPoolIdx + 1) % typingPool.length;
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }

  function playSfxByKey(key, volume = 0.85) {
    const src = audioMap[key];
    if (!src) return;
    const sfx = new Audio(src);
    sfx.volume = volume;
    sfx.play().catch(() => {});
  }

  function startBgm(key, volume = 0.25) {
    if (!key || !audioMap[key]) return;
    if (activeBgmKey === key && activeBgm && !activeBgm.paused) return;
    stopBgm();
    const bgm = new Audio(audioMap[key]);
    bgm.loop = true;
    bgm.volume = volume;
    bgm.play().catch(() => {});
    activeBgm = bgm;
    activeBgmKey = key;
  }

  function stopBgm() {
    if (activeBgm) {
      activeBgm.pause();
      activeBgm.currentTime = 0;
      activeBgm = null;
      activeBgmKey = null;
    }
  }

  function triggerAudioCue(item, isIncomingReply = false) {
    if (!item) return;

    // 1. Backsound (BGM)
    if (item.bgm !== undefined) {
      if (item.bgm === "stop" || item.bgm === false || item.bgm === "") {
        stopBgm();
      } else {
        startBgm(item.bgm, item.bgmVolume !== undefined ? item.bgmVolume : 0.25);
      }
    }

    // 2. Bunyi default pesan masuk di dalam room chat
    if (isIncomingReply && audioMap.pesanMasuk && !item.silent) {
      playSfxByKey("pesanMasuk", 0.65);
    }

    // 3. Efek suara tambahan (bisa tunggal atau array beberapa SFX sekaligus)
    if (item.sfx) {
      const sfxList = Array.isArray(item.sfx) ? item.sfx : [item.sfx];
      const vol = item.sfxVolume !== undefined ? item.sfxVolume : 0.85;
      sfxList.forEach(key => playSfxByKey(key, vol));
    }
  }

  function syncThreadPreview(thread) {
    const msgs = (thread.messages || []).filter(m => m.type !== "date");
    if (msgs.length === 0) return;
    const last = msgs[msgs.length - 1];
    if (last.sender === "me") {
      thread.preview = last.text;
    } else if (thread.isGroup && last.senderName) {
      thread.preview = `${last.senderName}: ${last.text}`;
    } else {
      thread.preview = last.text;
    }
    if (last.time) thread.time = last.time;
  }

  threadsData.forEach(syncThreadPreview);

  const fallbackLock = "https://images.unsplash.com/photo-1509773896068-7fd415d91e2e?auto=format&fit=crop&w=900&q=80";
  const fallbackHome = "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80";
  const fallbackW1 = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80";
  const fallbackW2 = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80";
  const fallbackW3 = "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80";
  const fallbackPfp = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80";

  function bindImageWithFallback(imgEl, primarySrc, fallbackSrc) {
    if (!imgEl) return;
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = fallbackSrc;
    };
    imgEl.src = primarySrc || fallbackSrc;
  }

  function setBgWithFallback(el, primaryUrl, fallbackUrl) {
    if (!el) return;
    if (!primaryUrl) {
      el.style.backgroundImage = `url('${fallbackUrl}')`;
      return;
    }
    const tester = new Image();
    tester.onload = () => { el.style.backgroundImage = `url('${primaryUrl}')`; };
    tester.onerror = () => { el.style.backgroundImage = `url('${fallbackUrl}')`; };
    tester.src = primaryUrl;
  }

  function resolveMemberAvatar(msg) {
    if (msg.avatar) return msg.avatar;
    if (msg.pfp && images[msg.pfp]) return images[msg.pfp];
    if (msg.senderName) {
      const lower = msg.senderName.toLowerCase();
      for (const [key, val] of Object.entries(images)) {
        if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower.split(" ")[0])) {
          return val;
        }
      }
    }
    return fallbackPfp;
  }

  setBgWithFallback(document.getElementById("lockScreen"), images.lockWallpaper, fallbackLock);
  setBgWithFallback(document.getElementById("passScreen"), images.lockWallpaper, fallbackLock);
  setBgWithFallback(document.getElementById("homeScreen"), images.homeWallpaper, fallbackHome);

  bindImageWithFallback(document.getElementById("widgetImg1"), images.widgetPhoto1, fallbackW1);
  bindImageWithFallback(document.getElementById("widgetImg2"), images.widgetPhoto2, fallbackW2);
  bindImageWithFallback(document.getElementById("widgetImg3"), images.widgetPhoto3, fallbackW3);

  const sbTime = document.getElementById("sbTime");
  const lockClock = document.getElementById("lockClock");
  const lockDate = document.getElementById("lockDate");

  function setPhoneTime(t) {
    sbTime.textContent = t.replace(".", ":");
    lockClock.textContent = t;
  }

  setPhoneTime(phone.time);
  lockDate.textContent = phone.dateWeather;
  document.getElementById("passHint").textContent = phone.passwordHint;

  const lockNotifsEl = document.getElementById("lockNotifs");
  lockNotifsEl.innerHTML = "";
  (phone.notifications || []).forEach(n => {
    const iconHtml = n.app === "Calendar"
      ? `<div class="notif-icon"><small style="font-size:8px;color:#ff3b30;letter-spacing:0.3px">THU</small><span style="font-size:17px;font-weight:400;line-height:1">12</span></div>`
      : `<div class="notif-icon notif-msg-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49L4 21l4.75-2.05c1.03.27 2.12.42 3.25.42 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg></div>`;
    lockNotifsEl.innerHTML += `
      <div class="notif-card liquid-glass" data-notif-app="${n.app}">
        ${iconHtml}
        <div class="notif-body">
          <div class="notif-head"><span>${n.title}</span><small>${n.time}</small></div>
          <p>${n.body}</p>
        </div>
      </div>
    `;
  });

  let groupOpenedOnce = false;
  let bannerSoundPlayed = false;
  const iosBanner = document.getElementById("iosBanner");
  const openMessagesBtn = document.getElementById("openMessagesBtn");

  function updateGuidedUI() {
    if (!groupOpenedOnce) {
      openMessagesBtn.classList.add("target-guided");
      iosBanner.classList.remove("hidden");
      if (!bannerSoundPlayed) {
        bannerSoundPlayed = true;
        playSfxByKey("notifImess", 0.8);
      }
    } else {
      openMessagesBtn.classList.remove("target-guided");
      iosBanner.classList.add("hidden");
    }
  }

  iosBanner.addEventListener("click", () => {
    if (lockScreen.classList.contains("active") || passScreen.classList.contains("active")) {
      showScreen(passScreen);
      return;
    }
    showScreen(msgApp, true);
    openThread("tahu-bulat");
  });

  const LAYOUTS = {
    letters: [
      ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
      ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
      ["SHIFT", "z", "x", "c", "v", "b", "n", "m", "DEL"],
      ["123", "SPACE", "OK"]
    ],
    numbers: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
      ["-", "/", ":", ";", "(", ")", "$", "&", "@", "\""],
      ["#+=", ".", ",", "?", "!", "'", "DEL"],
      ["ABC", "SPACE", "OK"]
    ],
    symbols: [
      ["[", "]", "{", "}", "#", "%", "^", "*", "+", "="],
      ["_", "\\", "|", "~", "<", ">", "€", "£", "¥", "•"],
      ["123", ".", ",", "?", "!", "'", "DEL"],
      ["ABC", "SPACE", "OK"]
    ]
  };

  function createUnifiedKeyboard(containerId, onKeyAction) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const state = { mode: "letters", shifted: false };

    function render() {
      container.innerHTML = "";
      const rows = LAYOUTS[state.mode];

      rows.forEach((row, rowIndex) => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "kb-row" + (rowIndex === 1 ? " mid-row" : "");

        row.forEach(rawKey => {
          const key = rawKey.trim();
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "kb-key";

          if (key === "SHIFT") {
            btn.classList.add("special");
            if (state.shifted) btn.classList.add("shift-on");
            btn.dataset.key = "SHIFT";
            btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="${state.shifted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l-8 8h5v8h6v-8h5z"/></svg>`;
          } else if (key === "DEL") {
            btn.classList.add("special");
            btn.dataset.key = "DEL";
            btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>`;
          } else if (key === "123" || key === "ABC" || key === "#+=") {
            btn.classList.add("special");
            btn.dataset.key = key;
            btn.textContent = key;
          } else if (key === "SPACE") {
            btn.classList.add("space");
            btn.dataset.key = "SPACE";
            btn.textContent = "space";
          } else if (key === "OK") {
            btn.classList.add("ok-key");
            btn.dataset.key = "OK";
            btn.textContent = "return";
          } else {
            const displayChar = (state.mode === "letters" && state.shifted) ? key.toUpperCase() : key;
            btn.dataset.key = key.toUpperCase();
            btn.textContent = displayChar;
          }

          btn.addEventListener("click", () => {
            playTypingSound();

            if (key === "SHIFT") {
              state.shifted = !state.shifted;
              render();
              return;
            }
            if (key === "123") {
              state.mode = "numbers";
              state.shifted = false;
              render();
              return;
            }
            if (key === "#+=") {
              state.mode = "symbols";
              render();
              return;
            }
            if (key === "ABC") {
              state.mode = "letters";
              state.shifted = false;
              render();
              return;
            }

            if (onKeyAction) {
              const outChar = (state.mode === "letters" && key.length === 1)
                ? (state.shifted ? key.toUpperCase() : key.toLowerCase())
                : key;
              onKeyAction(outChar);
            }

            if (state.mode === "letters" && state.shifted && key.length === 1) {
              state.shifted = false;
              render();
            }
          });

          rowDiv.appendChild(btn);
        });

        container.appendChild(rowDiv);
      });

      const homeBar = document.createElement("div");
      homeBar.className = "kb-home-bar";
      container.appendChild(homeBar);
    }

    render();
  }

  const lockScreen = document.getElementById("lockScreen");
  const passScreen = document.getElementById("passScreen");
  const homeScreen = document.getElementById("homeScreen");
  const msgApp = document.getElementById("msgApp");
  const statusBar = document.getElementById("statusBar");
  const controlCenter = document.getElementById("controlCenter");
  const passDisplay = document.getElementById("passDisplay");
  const passError = document.getElementById("passError");

  const homePagesTrack = document.getElementById("homePagesTrack");
  const homePageDots = document.querySelectorAll("#homePageDots .page-dot");
  let currentHomePage = 0;

  function setHomePage(pageIndex) {
    currentHomePage = Math.max(0, Math.min(1, pageIndex));
    if (homePagesTrack) {
      homePagesTrack.style.transform = `translateX(-${currentHomePage * 50}%)`;
    }
    homePageDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentHomePage);
    });
  }

  homePageDots.forEach(dot => {
    dot.addEventListener("click", () => setHomePage(Number(dot.dataset.page)));
  });

  function showScreen(target, darkStatus = false) {
    [lockScreen, passScreen, homeScreen, msgApp].forEach(s => s && s.classList.remove("active"));
    if (target) target.classList.add("active");
    statusBar.classList.toggle("dark-text", darkStatus);

    if (target === homeScreen) {
      stopBgm();
      updateGuidedUI();
    } else if (target === msgApp) {
      iosBanner.classList.add("hidden");
    }
  }

  let startX = 0;
  let startY = 0;

  lockScreen.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  lockScreen.addEventListener("touchend", e => {
    if (startY - e.changedTouches[0].clientY > 30) showScreen(passScreen);
  });
  lockScreen.addEventListener("click", e => {
    if (!e.target.closest(".shortcut-btn")) showScreen(passScreen);
  });

  homeScreen.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  homeScreen.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0 && currentHomePage === 0) setHomePage(1);
      else if (dx > 0 && currentHomePage === 1) setHomePage(0);
    }
  });

  const shell = document.getElementById("iphoneShell");
  shell.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  shell.addEventListener("touchend", e => {
    const diffY = e.changedTouches[0].clientY - startY;
    if (startY < 75 && diffY > 50) controlCenter.classList.add("open");
    if (controlCenter.classList.contains("open") && diffY < -50) controlCenter.classList.remove("open");
  });

  document.addEventListener("click", e => {
    if (e.target.closest(".home-indicator") || e.target.closest(".kb-home-bar")) {
      if (lockScreen.classList.contains("active")) showScreen(passScreen);
      else if (homeScreen.classList.contains("active") && currentHomePage === 1) setHomePage(0);
      else if (msgApp.classList.contains("active")) showScreen(homeScreen, false);
      else if (controlCenter.classList.contains("open")) controlCenter.classList.remove("open");
    }
  });

  document.getElementById("cancelPassBtn").addEventListener("click", () => {
    passDisplay.value = "";
    passError.textContent = "";
    showScreen(lockScreen);
  });
  document.getElementById("lockAgainBtn").addEventListener("click", () => {
    passDisplay.value = "";
    controlCenter.classList.remove("open");
    iosBanner.classList.add("hidden");
    stopBgm();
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
        setHomePage(0);
        showScreen(homeScreen);
      } else {
        passError.textContent = "Kata sandi salah. Coba lagi.";
        const box = document.getElementById("passInputBox");
        box.classList.remove("shake");
        void box.offsetWidth;
        box.classList.add("shake");
      }
    } else if (key.length === 1) {
      passDisplay.value += key;
    }
  }

  createUnifiedKeyboard("passKeyboard", handlePassKey);
  createUnifiedKeyboard("chatKeyboard", null);

  statusBar.addEventListener("click", () => controlCenter.classList.toggle("open"));
  document.getElementById("closeCcBtn").addEventListener("click", () => controlCenter.classList.remove("open"));
  document.getElementById("brightnessSlider").addEventListener("input", e => {
    document.getElementById("brightnessOverlay").style.opacity = (100 - Number(e.target.value)) / 100;
  });
  document.getElementById("toggleDarkBtn").addEventListener("click", () => {
    showToast("Menggunakan iOS Sistem Terang");
  });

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

  // ============================================================
  // APLIKASI MESSAGES
  // ============================================================
  const msgThreadList = document.getElementById("msgThreadList");
  const msgSearchBox = document.getElementById("msgSearchBox");
  const msgSearchInput = document.getElementById("msgSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchKeyboard = document.getElementById("searchKeyboard");
  const msgRoom = document.getElementById("msgRoom");
  const msgBubbles = document.getElementById("msgBubbles");
  const msgInputBox = document.getElementById("msgInputBox");
  const msgSendBtn = document.getElementById("msgSendBtn");
  const chatKeyboard = document.getElementById("chatKeyboard");

  function autoResizeComposer() {
    if (!msgInputBox) return;
    msgInputBox.style.height = "auto";
    const nextHeight = Math.min(msgInputBox.scrollHeight, 112);
    msgInputBox.style.height = (nextHeight > 0 ? nextHeight : 22) + "px";
    msgInputBox.scrollTop = msgInputBox.scrollHeight;
    if (msgBubbles) {
      msgBubbles.scrollTop = msgBubbles.scrollHeight;
    }
  }

  function setComposerText(text) {
    msgInputBox.value = text;
    autoResizeComposer();
  }

  function handleSearchKey(key) {
    if (key === "DEL") {
      msgSearchInput.value = msgSearchInput.value.slice(0, -1);
    } else if (key === "SPACE") {
      msgSearchInput.value += " ";
    } else if (key === "OK") {
      searchKeyboard.classList.add("hidden");
      return;
    } else if (key.length === 1) {
      msgSearchInput.value += key;
    }
    clearSearchBtn.classList.toggle("hidden", !msgSearchInput.value);
    renderThreads(msgSearchInput.value.trim().toLowerCase());
  }

  createUnifiedKeyboard("searchKeyboard", handleSearchKey);

  if (msgSearchBox) {
    msgSearchBox.addEventListener("click", e => {
      if (e.target === clearSearchBtn) return;
      searchKeyboard.classList.remove("hidden");
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      msgSearchInput.value = "";
      clearSearchBtn.classList.add("hidden");
      renderThreads("");
    });
  }

  openMessagesBtn.addEventListener("click", () => {
    msgRoom.classList.remove("open");
    showScreen(msgApp, true);
  });

  document.getElementById("exitMsgBtn").addEventListener("click", () => {
    searchKeyboard.classList.add("hidden");
    stopBgm();
    showScreen(homeScreen, false);
  });

  function renderThreads(filterQuery = "") {
    msgThreadList.innerHTML = "";
    let totalUnread = 0;

    threadsData.forEach(t => {
      if (t.unread > 0) totalUnread += t.unread;

      if (filterQuery) {
        const matchName = (t.name || "").toLowerCase().includes(filterQuery);
        const matchPreview = (t.preview || "").toLowerCase().includes(filterQuery);
        if (!matchName && !matchPreview) return;
      }

      const pfpSrc = images[t.pfp] || fallbackPfp;
      const badgeHtml = t.unread > 0
        ? `<span class="thread-unread-pill">${t.unread}</span>`
        : "";

      msgThreadList.innerHTML += `
        <div class="thread-item" data-id="${t.id}">
          <div class="thread-avatar-wrap">
            <img src="${pfpSrc}" onerror="this.src='${fallbackPfp}'" alt="${t.name}" />
          </div>
          <div class="thread-info">
            <div class="thread-row1">
              <b>${t.name}</b>
              <small>${t.time}</small>
            </div>
            <div class="thread-row2">
              <p>${t.preview}</p>
              ${badgeHtml}
            </div>
          </div>
        </div>
      `;
    });

    const msgBadge = document.getElementById("msgBadge");
    if (msgBadge) {
      msgBadge.textContent = totalUnread;
      msgBadge.style.display = totalUnread > 0 ? "grid" : "none";
    }

    document.querySelectorAll(".thread-item").forEach(item => {
      item.addEventListener("click", () => {
        searchKeyboard.classList.add("hidden");
        openThread(item.dataset.id);
      });
    });
  }

  let activeThread = null;
  let scriptIndex = 0;
  let typingTimer = null;
  let replyTimer = null;
  let pendingReplies = [];
  let readyToSend = false;

  function flushPendingReplies() {
    clearTimeout(replyTimer);
    removeTypingIndicator();
    if (activeThread && pendingReplies.length > 0) {
      pendingReplies.forEach(r => {
        activeThread.messages.push(r);
      });
      syncThreadPreview(activeThread);
      if (activeThread.time) setPhoneTime(activeThread.time.replace(":", "."));
      pendingReplies = [];
      renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");
    }
  }

  function openThread(id) {
    flushPendingReplies();
    clearTimeout(typingTimer);

    activeThread = threadsData.find(t => t.id === id);
    if (!activeThread) return;

    if (activeThread.id === "tahu-bulat") {
      groupOpenedOnce = true;
      openMessagesBtn.classList.remove("target-guided");
    }

    activeThread.unread = 0;
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

    document.getElementById("roomName").textContent = activeThread.name;
    bindImageWithFallback(document.getElementById("roomPfp"), images[activeThread.pfp], fallbackPfp);

    renderBubbles();
    msgRoom.classList.add("open");

    scriptIndex = activeThread._progress || 0;

    // Jalankan backsound awal grup jika belum keluar ke parkiran
    if (activeThread.initialBgm && scriptIndex < 9) {
      startBgm(activeThread.initialBgm, 0.25);
    }

    triggerNextAutoType();
  }

  document.getElementById("backToThreadsBtn").addEventListener("click", () => {
    clearTimeout(typingTimer);
    flushPendingReplies();
    stopBgm();
    msgRoom.classList.remove("open");
    chatKeyboard.classList.add("hidden");
  });

  function renderBubbles() {
    msgBubbles.innerHTML = "";
    const msgs = activeThread.messages || [];

    msgs.forEach((m, i) => {
      if (m.type === "date") {
        msgBubbles.innerHTML += `<div class="date-chip">${m.text}</div>`;
        return;
      }

      const prev = msgs[i - 1];
      const next = msgs[i + 1];

      const sameAsPrev = prev && prev.type !== "date" && prev.sender === m.sender &&
        (!activeThread.isGroup || prev.senderName === m.senderName);
      const sameAsNext = next && next.type !== "date" && next.sender === m.sender &&
        (!activeThread.isGroup || next.senderName === m.senderName);

      const isFirstInBlock = !sameAsPrev;
      const isLastInBlock = !sameAsNext;

      if (activeThread.isGroup && m.sender === "them" && isFirstInBlock && m.senderName) {
        msgBubbles.innerHTML += `<div class="bubble-sender-name">${m.senderName}</div>`;
      }

      let avatarHtml = "";
      if (activeThread.isGroup && m.sender === "them") {
        if (isLastInBlock) {
          const avSrc = resolveMemberAvatar(m);
          avatarHtml = `<div class="bubble-avatar-slot"><img src="${avSrc}" onerror="this.src='${fallbackPfp}'" alt="${m.senderName || ''}" /></div>`;
        } else {
          avatarHtml = `<div class="bubble-avatar-slot"></div>`;
        }
      }

      const timeHtml = m.time ? `<span class="bubble-time">${m.time}</span>` : "";
      const tailClass = isLastInBlock ? "tail" : "";
      const blockEndClass = isLastInBlock ? "block-end" : "";

      msgBubbles.innerHTML += `
        <div class="bubble-row ${m.sender} ${blockEndClass}">
          ${avatarHtml}
          <div class="imsg-bubble ${m.sender} ${tailClass}">
            ${m.text}${timeHtml}
          </div>
        </div>
      `;
    });

    msgBubbles.scrollTop = msgBubbles.scrollHeight;
  }

  function removeTypingIndicator() {
    const existingLabel = document.getElementById("typingSenderLabel");
    const existingRow = document.getElementById("typingIndicatorRow");
    if (existingLabel) existingLabel.remove();
    if (existingRow) existingRow.remove();
  }

  function showTypingIndicator(replyMsg) {
    removeTypingIndicator();
    const msgs = activeThread.messages || [];
    const lastMsg = msgs[msgs.length - 1];
    const sameSenderAsLast = lastMsg && lastMsg.type !== "date" && lastMsg.sender === "them" &&
      (!activeThread.isGroup || lastMsg.senderName === replyMsg.senderName);

    if (activeThread.isGroup && replyMsg.senderName && !sameSenderAsLast) {
      const nameDiv = document.createElement("div");
      nameDiv.id = "typingSenderLabel";
      nameDiv.className = "bubble-sender-name";
      nameDiv.textContent = replyMsg.senderName;
      msgBubbles.appendChild(nameDiv);
    }

    const rowDiv = document.createElement("div");
    rowDiv.id = "typingIndicatorRow";
    rowDiv.className = "bubble-row them block-end";

    let avatarHtml = "";
    if (activeThread.isGroup) {
      const avSrc = resolveMemberAvatar(replyMsg);
      avatarHtml = `<div class="bubble-avatar-slot"><img src="${avSrc}" onerror="this.src='${fallbackPfp}'" alt="${replyMsg.senderName || ''}" /></div>`;
    }

    rowDiv.innerHTML = `
      ${avatarHtml}
      <div class="typing-bubble" aria-label="Sedang mengetik">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;

    msgBubbles.appendChild(rowDiv);
    msgBubbles.scrollTop = msgBubbles.scrollHeight;
  }

  function computeMemberTypingDuration(text) {
    const clean = (text || "").trim();
    const chars = Array.from(clean).length;
    const words = clean.split(/\s+/).filter(Boolean).length;
    const duration = 900 + chars * 36 + words * 75;
    return Math.min(4600, Math.max(1150, duration));
  }

  function processNextPendingReply() {
    if (!activeThread || pendingReplies.length === 0) {
      removeTypingIndicator();
      triggerNextAutoType();
      return;
    }

    const nextReply = pendingReplies[0];
    if (nextReply.type === "date") {
      pendingReplies.shift();
      activeThread.messages.push(nextReply);
      renderBubbles();
      processNextPendingReply();
      return;
    }

    showTypingIndicator(nextReply);
    const typingDuration = computeMemberTypingDuration(nextReply.text);

    replyTimer = setTimeout(() => {
      removeTypingIndicator();
      const delivered = pendingReplies.shift();
      if (!delivered || !activeThread) return;

      activeThread.messages.push(delivered);
      syncThreadPreview(activeThread);
      if (delivered.time) setPhoneTime(delivered.time.replace(":", "."));
      renderBubbles();
      renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

      // Bunyikan pesan-masuk.mp3 + SFX adegan jika ada
      triggerAudioCue(delivered, true);

      const pauseBeforeNext = pendingReplies.length > 0 ? 420 : 250;
      replyTimer = setTimeout(() => {
        processNextPendingReply();
      }, pauseBeforeNext);
    }, typingDuration);
  }

  function flashVirtualKey(char) {
    const upper = char === " " ? "SPACE" : char.toUpperCase();
    const keyBtn = chatKeyboard.querySelector(`.kb-key[data-key="${upper}"]`);
    if (keyBtn) {
      keyBtn.classList.add("active-key");
      setTimeout(() => keyBtn.classList.remove("active-key"), 120);
    }
  }

  function computeNextCharDelay(ch, totalChars, totalWords) {
    const baseDelay = totalWords <= 2
      ? 95
      : totalChars > 60
        ? 68
        : 76;

    if (ch === "," || ch === "." || ch === "?" || ch === "!") {
      return baseDelay + 170;
    }
    if (ch === " ") {
      return baseDelay + 35;
    }
    return baseDelay + Math.floor(Math.random() * 20);
  }

  function triggerNextAutoType() {
    clearTimeout(typingTimer);
    readyToSend = false;
    setComposerText("");
    msgSendBtn.classList.remove("ready");

    const step = (activeThread.script || [])[scriptIndex];
    if (!step) {
      chatKeyboard.classList.add("hidden");
      return;
    }

    typingTimer = setTimeout(() => {
      chatKeyboard.classList.remove("hidden");
      autoResizeComposer();

      const chars = Array.from(step.text);
      const totalWords = step.text.trim().split(/\s+/).filter(Boolean).length;
      let idx = 0;

      function typeStepChar() {
        if (!activeThread || !msgRoom.classList.contains("open")) return;

        if (idx < chars.length) {
          const ch = chars[idx];
          setComposerText(msgInputBox.value + ch);
          flashVirtualKey(ch);
          playTypingSound();
          idx++;

          const delay = computeNextCharDelay(ch, chars.length, totalWords);
          typingTimer = setTimeout(typeStepChar, delay);
        } else {
          readyToSend = true;
          msgSendBtn.classList.add("ready");
        }
      }

      typeStepChar();
    }, 650);
  }

  msgSendBtn.addEventListener("click", () => {
    if (!readyToSend || !activeThread) return;
    const step = activeThread.script[scriptIndex];
    if (!step) return;

    activeThread.messages.push({ sender: "me", text: step.text, time: step.time });
    syncThreadPreview(activeThread);
    if (step.time) setPhoneTime(step.time.replace(":", "."));
    renderBubbles();
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

    // Bunyi pesan terkirim + pemicu SFX/BGM pada baris Alsaki
    playSfxByKey("pesanKirim", 0.75);
    triggerAudioCue(step, false);

    readyToSend = false;
    setComposerText("");
    msgSendBtn.classList.remove("ready");
    chatKeyboard.classList.add("hidden");

    scriptIndex++;
    activeThread._progress = scriptIndex;

    if (step.replies && step.replies.length > 0) {
      pendingReplies = [...step.replies];
      replyTimer = setTimeout(() => {
        processNextPendingReply();
      }, 480);
    } else {
      triggerNextAutoType();
    }
  });

  renderThreads();
});
