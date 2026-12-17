(() => {
  const IMG = "linux/";
  const CHAPTERS = [
    {
      title: "The Old Laptop",
      body: [
        "Perjalanan dimulai pada tahun 2025 menggunakan laptop lama milik ayahku.",
        ["Intel Celeron N2840", "RAM 2GB", "HDD 500GB", "Windows 8"],
        "Laptop ini terasa lambat untuk penggunaan sehari-hari. Bahkan membuka browser seperti Chrome saja cukup berat.",
        "Awalnya aku hanya mencari cara agar laptop tersebut bisa berjalan lebih ringan. Dari situlah aku mulai mengenal Linux."
      ],
      imgs: [["ch1-old-laptop.jpg", "Laptop lama (ASUS X453M)"]]
    },
    {
      title: "My First Distro",
      body: [
        "Distro Linux pertamaku adalah AntiX, distro berbasis Debian.",
        "Saat itu aku masih sangat awam tentang Linux. Aku mulai mencari tutorial, mempelajari distro, membuat bootable USB, dan mencoba menginstal sistem operasi sendiri.",
        "Tutorial berbahasa Indonesia masih cukup sulit ditemukan, sehingga aku juga banyak belajar dari kreator luar negeri.",
        "Aku mulai memahami proses instalasi Linux, meskipun awalnya masih kebingungan ketika membagi partisi."
      ],
      imgs: [
        ["ch2-antix-desktop.jpg", "Desktop AntiX pertamaku"],
        ["ch2-antix-neofetch.jpg", "neofetch & Ventoy di AntiX"]
      ]
    },
    {
      title: "A New Machine",
      body: [
        "Kemudian aku mendapatkan laptop baru.",
        ["AMD Ryzen 5 7430U", "RAM 8GB DDR4", "NVMe SSD 256GB", "Windows 11 Pro"],
        "Pada hari kedua, aku langsung mencoba dual-boot Windows 11 dan Pop!_OS.",
        "Pengalaman menggunakan Linux di perangkat baru terasa jauh lebih nyaman dan lancar."
      ],
      imgs: [
        ["ch3-new-laptop.jpg", "Laptop baruku"],
        ["ch3-popos-install.jpg", "Menginstal Pop!_OS"],
        ["ch3-first-dualboot.jpg", "Menu dual-boot pertama"]
      ]
    },
    {
      title: "The Windows Incident",
      body: [
        "Setelah sekitar 11 bulan menggunakan dual-boot, terjadi sebuah insiden.",
        "Suatu hari Windows menjalankan update otomatis ketika laptop dimatikan. Karena tidak ingin melakukan update saat itu, aku mematikan laptop secara paksa.",
        "Keesokan harinya Windows mengalami BSOD dan tidak bisa masuk ke sistem.",
        "Aku mencoba memperbaikinya dari Pop!_OS selama kurang lebih dua hari. Hampir berhasil, tetapi kemudian muncul masalah pada konfigurasi boot.",
        "Akhirnya Pop!_OS tidak muncul lagi di menu dual-boot setelah pengaturan boot priority berubah.",
        { joke: "Bisa dibilang, Windows seperti ingin menjadi penguasa tunggal laptopku." }
      ],
      imgs: [
        ["ch4-recovery.jpg", "Layar Recovery Windows"],
        ["ch4-ventoy.jpg", "Menyiapkan Ventoy dari Pop!_OS"],
        ["ch4-woeusb.jpg", "Mencoba WoeUSB-ng"],
        ["ch4-setup-canceled.jpg", "Windows Setup dibatalkan"],
        ["ch4-win11-failed.jpg", "Instalasi Windows 11 gagal"]
      ]
    },
    {
      title: "Finding EndeavourOS",
      body: [
        "Setelah kejadian tersebut, aku sempat sekitar 26 hari tidak menggunakan Linux.",
        "Namun, aku merasa kehilangan dan mulai mencari distro lain.",
        "Akhirnya aku memilih EndeavourOS, distro berbasis Arch Linux.",
        "Aku kembali melakukan instalasi dan dual-boot. Kali ini aku sudah lebih memahami proses pembagian partisi dibandingkan pengalaman pertamaku menggunakan AntiX.",
        "Saat instalasi, aku memilih KDE Plasma sebagai desktop environment."
      ],
      imgs: [["ch5-endeavouros.jpg", "Desktop EndeavourOS pertamaku"]]
    },
    {
      title: "My Linux Life Today",
      body: [
        "Sekarang EndeavourOS menjadi sistem operasi yang kugunakan sehari-hari.",
        "Aku menggunakan KDE Plasma dan mulai bereksperimen dengan desktop customization atau ricing, seperti:",
        ["Panel dan dock", "Widget", "Icon", "Theme", "Desktop layout"],
        "Aku masih terus belajar dan mengeksplorasi berbagai hal di Linux."
      ],
      imgs: [
        ["ch6-first-rice.jpg", "Ricing pertamaku"],
        ["ch6-new-customization.jpg", "Ricing pertama + kustomisasi baru"]
      ],
      end: [
        "\"Awalnya aku hanya ingin memberi nyawa kedua bagi laptop lamaku. Tapi ternyata, dari situlah aku menemukan ketertarikan baru terhadap dunia sistem operasi, Linux, dan teknologi.\"",
        "Who knows? Maybe there's still a lot more to explore. 🐧"
      ]
    }
  ];

  // --- Helper Functions ---
  const $ = (id) => document.getElementById(id);
  const stage = $("bkStage");
  if (!stage) return;

  const mk = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  const pad = (n) => String(n).padStart(2, "0");
  const pages = [];

  function zoom(src, cap) {
    if (typeof openModal !== "function") return window.open(src, "_blank");
    const big = mk("img", "big-img");
    big.src = src;
    big.alt = cap;
    openModal(cap, big);
  }

  // --- Build Chapters ---
  CHAPTERS.forEach((c, ci) => {
    const t = mk("section", "pg text");
    const n = pad(ci + 1);
    t.append(mk("p", "kick", "Chapter " + n), mk("h2", "", c.title));

    c.body.forEach((b) => {
      if (Array.isArray(b)) {
        const ul = mk("ul");
        b.forEach((x) => ul.append(mk("li", "", x)));
        t.append(ul);
      } else if (typeof b === "object") {
        t.append(mk("p", "joke", b.joke));
      } else {
        t.append(mk("p", "", b));
      }
    });
    t.append(mk("span", "num", "— " + pad(ci * 2 + 1) + " —"));

    const p = mk("section", "pg photo");
    const figs = mk("div", "bk-figs");

    c.imgs.forEach(([f, cap]) => {
      const b = mk("button", "bk-fig");
      const i = mk("img");
      i.src = IMG + f;
      i.alt = cap;
      i.loading = "lazy";
      b.type = "button";
      b.title = "Klik untuk memperbesar";
      b.append(i, mk("span", "", cap));
      b.addEventListener("click", () => zoom(i.src, cap));
      figs.append(b);
    });

    p.append(figs);
    if (c.end) {
      const e = mk("div", "end");
      c.end.forEach((x) => e.append(mk("p", "", x)));
      p.append(e);
    }

    [t, p].forEach((el) => {
      el.hidden = true;
      stage.append(el);
      pages.push({ el, ch: ci });
    });
  });

  // --- Navigation Setup ---
  const chs = $("bkChs");
  const chBtns = CHAPTERS.map((_, i) => {
    const b = mk("button", "", String(i + 1));
    b.type = "button";
    b.setAttribute("aria-label", "Chapter " + (i + 1) + ": " + CHAPTERS[i].title);
    b.addEventListener("click", () => show(i * 2));
    chs.append(b);
    return b;
  });

  let p = 0;
  let mode = 0;
  let lastCh = 0;
  let isOpen = false;

  const perView = () => (stage.clientWidth >= 640 ? 2 : 1);
  const linuxOpen = () => $("linux")?.classList.contains("open");

  function show(np, say = true) {
    const m = perView();
    stage.dataset.m = m;
    mode = m;

    np = Math.max(0, Math.min(pages.length - 1, np));
    if (m === 2) np -= np % 2;

    const dir = np >= p ? "in-r" : "in-l";
    p = np;

    pages.forEach((pg, i) => {
      const on = i === p || (m === 2 && i === p + 1);
      const was = !pg.el.hidden;
      pg.el.hidden = !on;
      pg.el.classList.remove("pl", "pr", "in-r", "in-l");

      if (on) {
        pg.el.classList.add(m === 2 && i === p + 1 ? "pr" : "pl");
        pg.el.scrollTop = 0;
        if (!was) {
          void pg.el.offsetWidth;
          pg.el.classList.add(dir);
        }
      }
    });

    const ch = pages[p].ch;
    $("bkInd").textContent = pad(ch + 1) + " / " + pad(CHAPTERS.length);
    $("bkChap").textContent = CHAPTERS[ch].title;

    const pct = Math.round(((p + m) / pages.length) * 100);
    $("bkProg").style.width = pct + "%";
    $("bkProg").parentElement.setAttribute("aria-valuenow", pct);

    chBtns.forEach((b, i) => b.setAttribute("aria-current", String(i === ch)));
    $("bkPrev").disabled = p === 0;
    $("bkNext").disabled = p + m >= pages.length;

    if (say && ch !== lastCh && linuxOpen() && typeof speak === "function") {
      speak(CHAPTERS[ch].tux, 3600);
    }
    lastCh = ch;
  }

  const next = () => show(p + perView());
  const prev = () => show(p - perView());

  $("bkNext").addEventListener("click", next);
  $("bkPrev").addEventListener("click", prev);

  document.addEventListener("keydown", (e) => {
    if (!isOpen || !$("modal").hidden || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  });

  let sx = 0;
  let sy = 0;

  stage.addEventListener("touchstart", (e) => {
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });

  // --- Sampul -> buku terbuka (animasi zoom dari sampul, latar blur) ---
  const ov = $("bkOv");
  const bk = $("bkOpen");
  const cover = $("bkCover");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lock = (on) => {
    document.body.style.overflow = on ? "hidden" : "";
    [".browser", ".banner", ".wrap", ".foot"].forEach((s) => {
      const e = document.querySelector(s);
      if (e) e.inert = on;
    });
  };

  function fromCover(r) {
    const t = bk.getBoundingClientRect();
    const s = Math.min(r.width / t.width, r.height / t.height);
    const dx = r.left + r.width / 2 - (t.left + t.width / 2);
    const dy = r.top + r.height / 2 - (t.top + t.height / 2);
    return [
      { transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(-4deg)`, opacity: 0.3 },
      { transform: "none", opacity: 1 }
    ];
  }

  function openBook() {
    if (isOpen) return;
    isOpen = true;

    const r = cover.getBoundingClientRect();
    ov.hidden = false;
    lock(true);
    show(p, false);
    void ov.offsetWidth;
    ov.classList.add("on");
    cover.classList.add("away");

    if (!reduceMotion) {
      bk.animate(fromCover(r), { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    $("bkClose").focus({ preventScroll: true });
  }

  function closeBook() {
    if (!isOpen) return;
    isOpen = false;
    ov.classList.remove("on");

    const done = () => {
      ov.hidden = true;
      cover.classList.remove("away");
      lock(false);
      cover.focus({ preventScroll: true });
    };

    if (reduceMotion) return done();

    const a = bk.animate(fromCover(cover.getBoundingClientRect()).reverse(), {
      duration: 380,
      easing: "cubic-bezier(.5,0,.8,.4)",
      fill: "forwards"
    });
    a.onfinish = () => {
      done();
      a.cancel();
    };
  }

  // --- Event Listeners untuk Buku ---
  cover.addEventListener("click", openBook);
  $("bkClose").addEventListener("click", closeBook);
  
  ov.addEventListener("click", (e) => {
    if (e.target === ov) closeBook();
  });
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen && $("modal").hidden) closeBook();
  });

  new ResizeObserver(() => {
    if (perView() !== mode) show(p, false);
  }).observe(stage);

  show(0, false);
})();