document.addEventListener("DOMContentLoaded", () => {
  const data = typeof AU_DATA !== "undefined" ? AU_DATA : {};
  const images = data.images || {};
  const phone = data.phone || {
    time: "12.30",
    dateWeather: "Thu 7, 24°",
    password: "senja",
    passwordHint: "Ketik sandi untuk membuka iPhone",
    notifications: []
  };
  const chapters = (data.booksApp && data.booksApp.chapters) || [];
  const threadsData = (data.messagesApp && data.messagesApp.threads) || [];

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

  const fallbackLock = "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80";
  const fallbackHome = "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80";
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
      if (lower.includes("alexander") || lower.includes("alexo")) {
        return images.pfpAlexo || fallbackPfp;
      }
      for (const [key, val] of Object.entries(images)) {
        if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower.split(" ")[0])) {
          return val;
        }
      }
    }
    return fallbackPfp;
  }

  // Terapkan Wallpaper & Widget Foto (Tetap seperti semula)
  setBgWithFallback(document.getElementById("lockScreen"), images.lockWallpaper, fallbackLock);
  setBgWithFallback(document.getElementById("passScreen"), images.lockWallpaper, fallbackLock);
  setBgWithFallback(document.getElementById("homeScreen"), images.homeWallpaper, fallbackHome);

  bindImageWithFallback(document.getElementById("widgetImg1"), images.widgetPhoto1, fallbackW1);
  bindImageWithFallback(document.getElementById("widgetImg2"), images.widgetPhoto2, fallbackW2);
  bindImageWithFallback(document.getElementById("widgetImg3"), images.widgetPhoto3, fallbackW3);

  // Waktu, Tanggal & Notifikasi Lock Screen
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
    let iconHtml = "";
    if (n.app === "Calendar") {
      iconHtml = `<div class="notif-icon"><small style="font-size:8px;color:#ff3b30;letter-spacing:0.3px">WED</small><span style="font-size:17px;font-weight:400;line-height:1">28</span></div>`;
    } else if (n.app === "Books") {
      iconHtml = `<div class="notif-icon notif-book-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M4 6c3-1 6-.5 8 1 2-1.5 5-2 8-1v12c-3-1-6-.5-8 1-2-1.5-5-2-8-1V6z"/></svg></div>`;
    } else {
      iconHtml = `<div class="notif-icon notif-msg-icon"><svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49L4 21l4.75-2.05c1.03.27 2.12.42 3.25.42 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg></div>`;
    }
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

  // ============================================================
  // SISTEM ALUR CERITA BERTAHAP (NOTIFIKASI + EFEK MEREDUP APP)
  // ============================================================
  // Stage 1: Books (Bab 01 & 02)
  // Stage 2: Messages Astral Bloodline (Sebelum cek kamar 304)
  // Stage 3: Books (Bab 03 — An Unnatural Stillness)
  // Stage 4: Messages Astral Bloodline (04 — The Unfiltered Report)
  // Stage 5: Selesai
  let storyStage = 1;
  let currentChapterIndex = 0;

  const iosBanner = document.getElementById("iosBanner");
  const bannerIcon = document.getElementById("bannerIcon");
  const bannerApp = document.getElementById("bannerApp");
  const bannerTitle = document.getElementById("bannerTitle");
  const bannerBody = document.getElementById("bannerBody");

  const openBooksBtn = document.getElementById("openBooksBtn");
  const openMessagesBtn = document.getElementById("openMessagesBtn");
  const booksBadge = document.getElementById("booksBadge");
  const pageDot2 = document.querySelector('#homePageDots .page-dot[data-page="1"]');

  function updateGuidedUI() {
    openBooksBtn.classList.remove("target-guided");
    openMessagesBtn.classList.remove("target-guided");
    if (pageDot2) pageDot2.classList.remove("target-dot");

    if (storyStage === 1) {
      openBooksBtn.classList.add("target-guided");
      if (pageDot2) pageDot2.classList.add("target-dot");
      booksBadge.textContent = "1";
      booksBadge.style.display = "grid";

      showTopBanner(
        "books",
        "Books",
        "01. Whispers Under the Noon Sun",
        "Geser ke halaman 2 & ketuk Books untuk mulai membaca"
      );
    } else if (storyStage === 2) {
      openMessagesBtn.classList.add("target-guided");
      booksBadge.style.display = "none";

      showTopBanner(
        "messages",
        "Messages • Astral Bloodline",
        "Alexander",
        "Teman-timun, kalian saja, ya, yang mengecek kamarku, soalnya aku dan Ezekiel ada rapat MPK dadakan."
      );
    } else if (storyStage === 3) {
      openBooksBtn.classList.add("target-guided");
      if (pageDot2) pageDot2.classList.add("target-dot");
      booksBadge.textContent = "1";
      booksBadge.style.display = "grid";

      showTopBanner(
        "books",
        "Books",
        "03. An Unnatural Stillness",
        "Bab baru terbuka — ketuk Books untuk melanjutkan cerita"
      );
    } else if (storyStage === 4) {
      openMessagesBtn.classList.add("target-guided");
      booksBadge.style.display = "none";

      showTopBanner(
        "messages",
        "Messages • Astral Bloodline",
        "04. The Unfiltered Report",
        "Ketuk Messages untuk mengabarkan kondisi kamar 304 ke grup"
      );
    } else {
      booksBadge.style.display = "none";
      hideTopBanner();
    }
  }

  function showTopBanner(type, appLabel, title, body) {
    bannerIcon.className = "banner-icon " + type;
    if (type === "books") {
      bannerIcon.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="#ffffff"><path d="M4 6c3-1 6-.5 8 1 2-1.5 5-2 8-1v12c-3-1-6-.5-8 1-2-1.5-5-2-8-1V6z"/></svg>`;
    } else {
      bannerIcon.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="#ffffff"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.13 1.05 4.06 2.75 5.49L4 21l4.75-2.05c1.03.27 2.12.42 3.25.42 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg>`;
    }
    bannerApp.textContent = appLabel;
    bannerTitle.textContent = title;
    bannerBody.textContent = body;
    iosBanner.classList.remove("hidden");
  }

  function hideTopBanner() {
    iosBanner.classList.add("hidden");
  }

  iosBanner.addEventListener("click", () => {
    if (lockScreen.classList.contains("active") || passScreen.classList.contains("active")) {
      showScreen(passScreen);
      return;
    }

    if (storyStage === 1) {
      openBooksApp(0);
    } else if (storyStage === 2 || storyStage === 4) {
      showScreen(msgApp, true);
      openThread("astral-bloodline");
    } else if (storyStage === 3) {
      openBooksApp(2);
    }
  });

  // ============================================================
  // UNIFIED KEYBOARD iOS SISTEM TERANG (Sandi, Chat, & Search)
  // ============================================================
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

  // ============================================================
  // NAVIGASI LAYAR & GESTUR USAP
  // ============================================================
  const lockScreen = document.getElementById("lockScreen");
  const passScreen = document.getElementById("passScreen");
  const homeScreen = document.getElementById("homeScreen");
  const booksApp = document.getElementById("booksApp");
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
    [lockScreen, passScreen, homeScreen, booksApp, msgApp].forEach(s => s && s.classList.remove("active"));
    if (target) target.classList.add("active");
    statusBar.classList.toggle("dark-text", darkStatus);

    if (target === homeScreen) {
      updateGuidedUI();
    } else if (target === booksApp || target === msgApp) {
      hideTopBanner();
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
      else if (booksApp.classList.contains("active") || msgApp.classList.contains("active")) showScreen(homeScreen, false);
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
    hideTopBanner();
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

  // Control Center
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
  // APLIKASI BOOKS (RUANG BACA NARASI BERURUTAN)
  // ============================================================
  const booksReader = document.getElementById("booksReader");
  const booksNavTitle = document.getElementById("booksNavTitle");
  const chapterNumEl = document.getElementById("chapterNum");
  const chapterTitleEl = document.getElementById("chapterTitle");
  const chapterBodyEl = document.getElementById("chapterBody");
  const chapterFooterEl = document.getElementById("chapterFooter");
  const booksTocDrawer = document.getElementById("booksTocDrawer");
  const booksTocList = document.getElementById("booksTocList");

  function renderToc() {
    booksTocList.innerHTML = "";
    chapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-item" + (idx === currentChapterIndex ? " active" : "") + (!ch.unlocked ? " locked" : "");
      btn.innerHTML = `<span>${ch.num} — ${ch.title}</span><small>${ch.unlocked ? "Buka" : "Terkunci"}</small>`;
      btn.addEventListener("click", () => {
        if (!ch.unlocked) {
          showToast("Selesaikan percakapan terlebih dahulu");
          return;
        }
        booksTocDrawer.classList.add("hidden");
        renderChapter(idx);
      });
      booksTocList.appendChild(btn);
    });
  }

  function renderChapter(idx) {
    const ch = chapters[idx];
    if (!ch) return;
    currentChapterIndex = idx;
    booksNavTitle.textContent = `Bab ${ch.num}`;
    chapterNumEl.textContent = ch.num;
    chapterTitleEl.textContent = ch.title;

    chapterBodyEl.innerHTML = "";
    (ch.paragraphs || []).forEach(p => {
      if (typeof p === "object" && p.type === "quote") {
        const q = document.createElement("p");
        q.className = "chat-quote";
        q.innerHTML = p.text.replace(/\n/g, "<br>");
        chapterBodyEl.appendChild(q);
      } else {
        const el = document.createElement("p");
        el.textContent = p;
        chapterBodyEl.appendChild(el);
      }
    });

    chapterFooterEl.innerHTML = "";
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "book-action-btn primary";
    actionBtn.textContent = ch.buttonLabel || "Lanjut";

    actionBtn.addEventListener("click", () => {
      if (ch.nextAction === "next-chapter") {
        const nextIdx = chapters.findIndex(c => c.id === ch.nextChapterId);
        if (nextIdx !== -1) renderChapter(nextIdx);
      } else if (ch.nextAction === "trigger-chat") {
        if (storyStage === 1) {
          storyStage = 2;
          setPhoneTime("16.45");
          activateStage2Messages();
        }
        setHomePage(0);
        showScreen(homeScreen, false);
      } else if (ch.nextAction === "trigger-chat-2") {
        if (storyStage === 3) {
          storyStage = 4;
          setPhoneTime("17.25");
          activateStage4Messages();
        }
        setHomePage(0);
        showScreen(homeScreen, false);
      } else if (ch.nextAction === "finish") {
        storyStage = 5;
        setHomePage(0);
        showScreen(homeScreen, false);
        showToast("Cerita selesai dibaca");
      }
    });

    chapterFooterEl.appendChild(actionBtn);
    booksReader.scrollTop = 0;
    renderToc();
  }

  function openBooksApp(forcedIndex = null) {
    booksTocDrawer.classList.add("hidden");
    if (forcedIndex !== null && chapters[forcedIndex] && chapters[forcedIndex].unlocked) {
      renderChapter(forcedIndex);
    } else if (storyStage === 3 && chapters[2] && chapters[2].unlocked) {
      renderChapter(2);
    } else {
      renderChapter(currentChapterIndex);
    }
    showScreen(booksApp, true);
  }

  openBooksBtn.addEventListener("click", () => openBooksApp());
  document.getElementById("exitBooksBtn").addEventListener("click", () => {
    booksTocDrawer.classList.add("hidden");
    showScreen(homeScreen, false);
  });
  document.getElementById("toggleTocBtn").addEventListener("click", () => {
    booksTocDrawer.classList.toggle("hidden");
  });

  // ============================================================
  // APLIKASI MESSAGES (Astral Bloodline & Kontak Nama Depan)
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

  function activateStage2Messages() {
    const groupThread = threadsData.find(t => t.id === "astral-bloodline");
    if (!groupThread || groupThread._stage2Injected) return;
    groupThread._stage2Injected = true;

    (groupThread.incomingOnStage2 || []).forEach(m => {
      groupThread.messages.push(m);
    });
    groupThread.unread = 1;
    syncThreadPreview(groupThread);
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");
  }

  function activateStage4Messages() {
    const groupThread = threadsData.find(t => t.id === "astral-bloodline");
    if (!groupThread || groupThread._stage4Injected) return;
    groupThread._stage4Injected = true;

    (groupThread.incomingOnStage4 || []).forEach(m => {
      groupThread.messages.push(m);
    });
    groupThread.unread = 1;
    groupThread.time = "17:25";
    groupThread.preview = "04 — The Unfiltered Report";
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");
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
          <img src="${pfpSrc}" onerror="this.src='${fallbackPfp}'" alt="${t.name}" />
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
  let onQueueEmptyCallback = null;
  let readyToSend = false;

  function flushPendingReplies() {
    clearTimeout(replyTimer);
    removeTypingIndicator();
    if (activeThread && pendingReplies.length > 0) {
      pendingReplies.forEach(r => {
        activeThread.messages.push(r);
      });
      syncThreadPreview(activeThread);
      pendingReplies = [];
      renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");
      if (onQueueEmptyCallback) {
        const cb = onQueueEmptyCallback;
        onQueueEmptyCallback = null;
        cb();
      }
    }
  }

  function openThread(id) {
    flushPendingReplies();
    clearInterval(typingTimer);

    activeThread = threadsData.find(t => t.id === id);
    if (!activeThread) return;

    activeThread.unread = 0;
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

    document.getElementById("roomName").textContent = activeThread.name;
    bindImageWithFallback(document.getElementById("roomPfp"), images[activeThread.pfp], fallbackPfp);

    renderBubbles();
    msgRoom.classList.add("open");

    scriptIndex = activeThread._progress || 0;

    if (activeThread.id === "astral-bloodline" && storyStage >= 2) {
      triggerNextAutoType();
    } else {
      chatKeyboard.classList.add("hidden");
      msgInputBox.value = "";
      readyToSend = false;
    }
  }

  document.getElementById("backToThreadsBtn").addEventListener("click", () => {
    clearInterval(typingTimer);
    flushPendingReplies();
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

  function processNextPendingReply() {
    if (!activeThread || pendingReplies.length === 0) {
      removeTypingIndicator();
      if (onQueueEmptyCallback) {
        const cb = onQueueEmptyCallback;
        onQueueEmptyCallback = null;
        cb();
      }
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
    const typingDuration = Math.min(1650, Math.max(700, (nextReply.text || "").length * 26));

    replyTimer = setTimeout(() => {
      removeTypingIndicator();
      const delivered = pendingReplies.shift();
      if (!delivered || !activeThread) return;

      activeThread.messages.push(delivered);
      syncThreadPreview(activeThread);
      renderBubbles();
      renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

      replyTimer = setTimeout(() => {
        processNextPendingReply();
      }, 260);
    }, typingDuration);
  }

  function flashVirtualKey(char) {
    const upper = char === " " ? "SPACE" : char.toUpperCase();
    const keyBtn = chatKeyboard.querySelector(`.kb-key[data-key="${upper}"]`);
    if (keyBtn) {
      keyBtn.classList.add("active-key");
      setTimeout(() => keyBtn.classList.remove("active-key"), 110);
    }
  }

  function startTypingEleazarMessage(step) {
    setTimeout(() => {
      chatKeyboard.classList.remove("hidden");
      let idx = 0;
      const speed = step.text.length > 100 ? 32 : 48;
      typingTimer = setInterval(() => {
        if (idx < step.text.length) {
          const ch = step.text[idx];
          msgInputBox.value += ch;
          flashVirtualKey(ch);
          idx++;
        } else {
          clearInterval(typingTimer);
          readyToSend = true;
          msgSendBtn.classList.add("ready");
        }
      }, speed);
    }, 450);
  }

  function triggerNextAutoType() {
    clearInterval(typingTimer);
    readyToSend = false;
    msgInputBox.value = "";
    msgSendBtn.classList.remove("ready");

    const step = (activeThread.script || [])[scriptIndex];
    if (!step || (step.stage && step.stage > storyStage)) {
      chatKeyboard.classList.add("hidden");
      return;
    }

    if (step.preReplies && step.preReplies.length > 0 && !step._preDone) {
      step._preDone = true;
      pendingReplies = [...step.preReplies];
      onQueueEmptyCallback = () => startTypingEleazarMessage(step);
      replyTimer = setTimeout(() => processNextPendingReply(), 450);
    } else {
      startTypingEleazarMessage(step);
    }
  }

  msgSendBtn.addEventListener("click", () => {
    if (!readyToSend || !activeThread) return;
    const step = activeThread.script[scriptIndex];
    if (!step) return;

    activeThread.messages.push({ sender: "me", text: step.text, time: step.time });
    syncThreadPreview(activeThread);
    renderBubbles();
    renderThreads(msgSearchInput ? msgSearchInput.value.trim().toLowerCase() : "");

    readyToSend = false;
    msgInputBox.value = "";
    msgSendBtn.classList.remove("ready");
    chatKeyboard.classList.add("hidden");

    scriptIndex++;
    activeThread._progress = scriptIndex;

    const finishChatStage = () => {
      if (activeThread && activeThread.id === "astral-bloodline" && storyStage === 2) {
        if (chapters[2]) chapters[2].unlocked = true;
        storyStage = 3;
        setPhoneTime("17.10");
        renderToc();
        setTimeout(() => {
          updateGuidedUI();
        }, 700);
      } else if (
        activeThread &&
        activeThread.id === "astral-bloodline" &&
        storyStage === 4 &&
        scriptIndex >= (activeThread.script || []).length
      ) {
        storyStage = 5;
        setPhoneTime("17.31");
        updateGuidedUI();
        showToast("04 — The Unfiltered Report selesai");
      } else {
        triggerNextAutoType();
      }
    };

    if (step.replies && step.replies.length > 0) {
      pendingReplies = [...step.replies];
      onQueueEmptyCallback = finishChatStage;
      replyTimer = setTimeout(() => {
        processNextPendingReply();
      }, 360);
    } else {
      finishChatStage();
    }
  });

  renderThreads();
  renderToc();
});
