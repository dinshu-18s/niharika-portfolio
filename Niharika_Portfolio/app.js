/* ==========================================================================
   Parupalli Niharika — Cosmic Engineering Dossier 3D Portfolio Controller
   - Default Theme: Midnight Aurora Dark (#060b16) + Warm Paper Light + Presets
   - Scroll-Spy Floating Nav + IntersectionObserver Section Reveals
   - Live Typewriter Role Pill + Interactive Skills Category Filter
   - 3D Card Tilt + Three.js Wireframe Polyhedra & Particle Field
   - Dedicated Call & WhatsApp (78010 13752)
   ========================================================================== */

(function () {
  const THEME_KEY = "niharika-portfolio-theme-v9";
  const THEMES = {
    dark: { mode: "dark" },
    plum: { mode: "dark" },
    teal: { mode: "dark" },
    light: { mode: "light" },
  };
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const swatchBtns = Array.from(document.querySelectorAll("[data-theme-pick]"));

  // --------------------------------------------------------------------------
  // 1. Theme Switcher (Dark by default)
  // --------------------------------------------------------------------------
  let currentTheme = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && THEMES[saved]) currentTheme = saved;
  } catch (_) {}

  let sceneThemeUpdater = null;

  function applyTheme(theme) {
    const safeTheme = THEMES[theme] ? theme : "dark";
    currentTheme = safeTheme;
    htmlEl.setAttribute("data-theme", safeTheme);

    if (themeToggleBtn) {
      const isDark = THEMES[safeTheme].mode === "dark";
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    swatchBtns.forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.themePick === safeTheme);
    });

    try {
      localStorage.setItem(THEME_KEY, safeTheme);
    } catch (_) {}

    if (typeof sceneThemeUpdater === "function") {
      sceneThemeUpdater(safeTheme);
    }
  }

  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = THEMES[currentTheme].mode === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themePick));
  });

  // --------------------------------------------------------------------------
  // 2. Mobile Menu & Scroll-Spy Floating Nav
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navPills = Array.from(document.querySelectorAll(".floating-nav .nav-pill"));
  const sections = navPills
    .map((pill) => document.getElementById(pill.dataset.section))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;
    let activeId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });
    navPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.section === activeId);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // --------------------------------------------------------------------------
  // 3. Scroll Reveal Observer
  // --------------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // --------------------------------------------------------------------------
  // 4. Live Typewriter Role Animation
  // --------------------------------------------------------------------------
  const typingEl = document.getElementById("typing-role");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (typingEl && !prefersReducedMotion) {
    const roles = [
      "Software / Frontend Developer",
      "Python & SQL Problem Solver",
      "HTML & CSS 3D Crafter",
      "Analytical Aptitude Thinker",
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      }
    };
    setTimeout(tick, 1800);
  }

  // --------------------------------------------------------------------------
  // 5. Skills Category Filter
  // --------------------------------------------------------------------------
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const skillModules = Array.from(document.querySelectorAll(".skill-module"));

  filterPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterPills.forEach((p) => p.classList.toggle("is-active", p === btn));
      skillModules.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // --------------------------------------------------------------------------
  // 6. 3D Perspective Card Tilt + Medallion Tilt
  // --------------------------------------------------------------------------
  if (!prefersReducedMotion) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    const medallion = document.getElementById("orbital-medallion");
    const medallionCore = medallion ? medallion.querySelector(".medallion-core") : null;
    if (medallion && medallionCore) {
      medallion.addEventListener("pointermove", (e) => {
        const rect = medallion.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        medallionCore.style.transform = `rotateX(${(-y * 22).toFixed(2)}deg) rotateY(${(x * 22).toFixed(2)}deg)`;
      });
      medallion.addEventListener("pointerleave", () => {
        medallionCore.style.transform = "";
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. Copy Phone & Dynamic WhatsApp Composer (78010 13752)
  // --------------------------------------------------------------------------
  const copyBtn = document.getElementById("copy-phone-btn");
  const toastEl = document.getElementById("toast");
  const waInput = document.getElementById("wa-message");
  const waLink = document.getElementById("whatsapp-link");

  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2500);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("78010 13752");
        showToast("Copied 78010 13752");
      } catch (_) {
        showToast("Phone: 78010 13752");
      }
    });
  }

  if (waInput && waLink) {
    const fallback =
      "Hi Parupalli Niharika, I visited your 3D portfolio and would like to connect!";
    waInput.addEventListener("input", () => {
      const txt = waInput.value.trim() || fallback;
      waLink.href = `https://wa.me/917801013752?text=${encodeURIComponent(txt)}`;
    });
  }

  // --------------------------------------------------------------------------
  // 8. Three.js Wireframe Polyhedra & Starfield Canvas
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof window.THREE === "undefined") return;

  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0, 20);

  // Floating Wireframe Polyhedra
  const polyhedra = [];
  const geos = [
    new THREE.IcosahedronGeometry(2.6, 0),
    new THREE.OctahedronGeometry(1.9, 0),
    new THREE.DodecahedronGeometry(2.1, 0),
    new THREE.IcosahedronGeometry(1.5, 0),
  ];
  const placements = [
    [-9.5, 4.5, -6],
    [10.2, 3.8, -5],
    [-8.2, -5.0, -7],
    [9.0, -4.5, -6],
  ];

  geos.forEach((geo, idx) => {
    const wire = new THREE.WireframeGeometry(geo);
    const mat = new THREE.LineBasicMaterial({
      color: idx % 2 === 0 ? 0x14f1d9 : 0x3b82f6,
      transparent: true,
      opacity: 0.24,
    });
    const mesh = new THREE.LineSegments(wire, mat);
    mesh.position.set(...placements[idx]);
    scene.add(mesh);
    polyhedra.push({
      mesh,
      baseY: placements[idx][1],
      speedX: 0.14 + idx * 0.04,
      speedY: 0.2 + idx * 0.05,
    });
  });

  // Particle Constellation Field
  const count = 420;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 44;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 32;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 26 - 6;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x38bdf8,
    size: 0.085,
    transparent: true,
    opacity: 0.65,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  const CANVAS_PALETTES = {
    dark: { lineA: 0x14f1d9, lineB: 0x3b82f6, op: 0.24, pts: 0x38bdf8, ptsOp: 0.65 },
    plum: { lineA: 0xf3c98b, lineB: 0xff758f, op: 0.24, pts: 0xc77dff, ptsOp: 0.6 },
    teal: { lineA: 0x2dd4bf, lineB: 0xebd09e, op: 0.24, pts: 0x5eead4, ptsOp: 0.6 },
    light: { lineA: 0x0284c7, lineB: 0x4f46e5, op: 0.16, pts: 0x2563eb, ptsOp: 0.35 },
  };

  sceneThemeUpdater = function (theme) {
    const pal = CANVAS_PALETTES[theme] || CANVAS_PALETTES.dark;
    polyhedra.forEach((item, idx) => {
      item.mesh.material.color.setHex(idx % 2 === 0 ? pal.lineA : pal.lineB);
      item.mesh.material.opacity = pal.op;
    });
    pMat.color.setHex(pal.pts);
    pMat.opacity = pal.ptsOp;
  };
  sceneThemeUpdater(currentTheme);

  let targetMX = 0;
  let targetMY = 0;
  let mx = 0;
  let my = 0;

  window.addEventListener("pointermove", (e) => {
    targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    mx += (targetMX - mx) * 0.04;
    my += (targetMY - my) * 0.04;

    if (!prefersReducedMotion) {
      polyhedra.forEach((p, idx) => {
        p.mesh.rotation.x += dt * p.speedX;
        p.mesh.rotation.y += dt * p.speedY;
        p.mesh.position.y = p.baseY + Math.sin(elapsed * 0.8 + idx) * 0.6;
      });
      particles.rotation.y = elapsed * 0.02 + mx * 0.08;
      particles.rotation.x = my * 0.05;
    }

    camera.position.x = mx * 0.9;
    camera.position.y = -my * 0.6;
    camera.lookAt(0, 0, -4);

    renderer.render(scene, camera);
    if (!prefersReducedMotion) requestAnimationFrame(animate);
  }
  animate();
})();
