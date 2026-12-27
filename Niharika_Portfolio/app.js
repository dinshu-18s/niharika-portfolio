/* ==========================================================================
   Paupalli Niharika — Ceramic & Liquid Brass 3D Studio
   - Default Theme: Midnight Dark Blue (#0b192c) + Champagne Brass (#ebd09e)
   - Light Theme:   Cream Linen Light (#f5efe6) + Antique Brass / Terracotta
   - 3D WebGL Scene: Morphing Liquid-Silk Sphere + Tilted Brass Halos + Drag-to-Spin
   - Interactive 3D Revolving Skill Ring (Python, HTML, CSS, SQL, Aptitude)
   ========================================================================== */

(function () {
  const THEME_KEY = "niharika-portfolio-theme-v8";
  const THEMES = {
    dark: { label: "Midnight Blue", mode: "dark" },
    plum: { label: "Royal Plum", mode: "dark" },
    teal: { label: "Botanical Teal", mode: "dark" },
    light: { label: "Cream Linen", mode: "light" },
    arctic: { label: "Arctic Mist", mode: "light" },
  };
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeLabelEl = document.getElementById("theme-label");
  const swatchBtns = Array.from(document.querySelectorAll("[data-theme-pick]"));

  // --------------------------------------------------------------------------
  // 1. Theme Management (Midnight Dark Blue by default + 5 Curated Palettes)
  // --------------------------------------------------------------------------
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && THEMES[saved]) {
        return saved;
      }
    } catch (_) {
      // Ignore storage errors
    }
    return "dark";
  }

  let currentTheme = getInitialTheme();
  let sceneThemeUpdater = null;

  function applyTheme(theme) {
    const safeTheme = THEMES[theme] ? theme : "dark";
    currentTheme = safeTheme;
    htmlEl.setAttribute("data-theme", safeTheme);

    if (themeLabelEl) {
      themeLabelEl.textContent = THEMES[safeTheme].label;
    }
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
    } catch (_) {
      // Ignore storage errors
    }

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
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themePick);
    });
  });

  // --------------------------------------------------------------------------
  // 2. Interactive 3D Revolving Skill Ring (5 Cards in 3D Arc)
  // --------------------------------------------------------------------------
  const ringEl = document.getElementById("skill-ring");
  const ringCards = Array.from(document.querySelectorAll(".ring-card"));
  const ringDots = Array.from(document.querySelectorAll(".ring-dot"));
  const prevBtn = document.getElementById("ring-prev");
  const nextBtn = document.getElementById("ring-next");

  let activeIndex = 0;
  const totalSkills = ringCards.length;

  function layoutSkillRing() {
    if (!ringEl || totalSkills === 0) return;
    const stepDeg = 360 / totalSkills;
    const radius = window.innerWidth < 600 ? 220 : 320;

    ringCards.forEach((card, idx) => {
      const angle = stepDeg * idx;
      card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
      const isActive = idx === activeIndex;
      card.classList.toggle("is-active", isActive);
      card.style.opacity = isActive ? "1" : "0.62";
    });

    ringEl.style.transform = `translateZ(-${radius}px) rotateY(${-activeIndex * stepDeg}deg)`;

    ringDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeIndex);
    });
  }

  function goToSkill(index) {
    activeIndex = ((index % totalSkills) + totalSkills) % totalSkills;
    layoutSkillRing();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => goToSkill(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => goToSkill(activeIndex + 1));
  }
  ringDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSkill(Number(dot.dataset.goto) || 0);
    });
  });
  ringCards.forEach((card) => {
    card.addEventListener("click", () => {
      goToSkill(Number(card.dataset.index) || 0);
    });
  });

  layoutSkillRing();
  window.addEventListener("resize", layoutSkillRing);

  // --------------------------------------------------------------------------
  // 3. Copy Phone & Dynamic WhatsApp Composer (78010 13752)
  // --------------------------------------------------------------------------
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  const toastEl = document.getElementById("toast");
  const waMessageInput = document.getElementById("wa-message");
  const waLinkEl = document.getElementById("whatsapp-link");

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2600);
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      const phone = "78010 13752";
      try {
        await navigator.clipboard.writeText(phone);
        showToast("Copied 78010 13752");
      } catch (_) {
        showToast("Phone: 78010 13752");
      }
    });
  }

  if (waMessageInput && waLinkEl) {
    const defaultWaText =
      "Hi Paupalli Niharika, I visited your 3D portfolio and would like to connect!";
    const updateWaHref = () => {
      const rawText = waMessageInput.value.trim() || defaultWaText;
      waLinkEl.href = `https://wa.me/917801013752?text=${encodeURIComponent(rawText)}`;
    };
    waMessageInput.addEventListener("input", updateWaHref);
  }

  // --------------------------------------------------------------------------
  // 4. Three.js Morphing 3D Liquid Sculpture + Tilted Brass Halos
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof window.THREE === "undefined") {
    return;
  }

  const THREE = window.THREE;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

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
    48,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 16);

  // Warm Ceramic & Brass Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
  scene.add(ambientLight);

  const brassLight = new THREE.PointLight(0xe7c893, 2.2, 60);
  brassLight.position.set(9, 8, 12);
  scene.add(brassLight);

  const emberLight = new THREE.PointLight(0xe06d53, 1.9, 60);
  emberLight.position.set(-10, -7, 10);
  scene.add(emberLight);

  const sageLight = new THREE.DirectionalLight(0x84b59f, 0.9);
  sageLight.position.set(0, 10, -6);
  scene.add(sageLight);

  // Sculpture Group
  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.set(0, 0.3, -2);
  scene.add(sculptureGroup);

  // Morphing Liquid Sphere
  const sphereGeo = new THREE.IcosahedronGeometry(3.2, 4);
  const sphereBase = Float32Array.from(sphereGeo.attributes.position.array);

  const sphereMat = new THREE.MeshStandardMaterial({
    color: 0xe7c893,
    metalness: 0.72,
    roughness: 0.22,
    emissive: 0x3b2814,
    emissiveIntensity: 0.32,
  });
  const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
  sculptureGroup.add(sphereMesh);

  // Delicate Wireframe Veil Around Morphing Sphere
  const veilMat = new THREE.MeshBasicMaterial({
    color: 0xe06d53,
    wireframe: true,
    transparent: true,
    opacity: 0.16,
  });
  const veilMesh = new THREE.Mesh(sphereGeo, veilMat);
  veilMesh.scale.setScalar(1.03);
  sculptureGroup.add(veilMesh);

  // Dual Tilted Orbital Halos
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xe06d53,
    metalness: 0.65,
    roughness: 0.25,
  });
  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.045, 16, 100), haloMat);
  halo1.rotation.x = Math.PI * 0.38;
  halo1.rotation.y = Math.PI * 0.15;
  sculptureGroup.add(halo1);

  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.035, 16, 100), sphereMat);
  halo2.rotation.x = -Math.PI * 0.32;
  halo2.rotation.y = -Math.PI * 0.22;
  sculptureGroup.add(halo2);

  // Floating Ceramic Pearls
  const pearls = [];
  const pearlGeo = new THREE.SphereGeometry(0.24, 20, 20);
  for (let i = 0; i < 6; i++) {
    const pMat = new THREE.MeshStandardMaterial({
      color: i % 2 === 0 ? 0xe7c893 : 0x84b59f,
      metalness: 0.55,
      roughness: 0.2,
    });
    const mesh = new THREE.Mesh(pearlGeo, pMat);
    sculptureGroup.add(mesh);
    pearls.push({
      mesh,
      angle: (i * Math.PI * 2) / 6,
      radius: 4.8 + (i % 2) * 0.7,
      yAmp: 1.2 + (i % 3) * 0.4,
      speed: 0.32 + i * 0.04,
    });
  }

  // Theme Color Sync across all 5 palettes
  const SCENE_PALETTES = {
    dark: {
      sphere: 0xebd09e,
      emissive: 0x3b2814,
      emissiveIntensity: 0.32,
      halo: 0xe4785e,
      veilOpacity: 0.16,
      light1: 0xebd09e,
      light1Int: 2.2,
      light2: 0x7ec4cf,
      light2Int: 1.9,
      pearlA: 0xebd09e,
      pearlB: 0x7ec4cf,
    },
    plum: {
      sphere: 0xf3c98b,
      emissive: 0x3b1c32,
      emissiveIntensity: 0.34,
      halo: 0xff758f,
      veilOpacity: 0.17,
      light1: 0xf3c98b,
      light1Int: 2.2,
      light2: 0xc77dff,
      light2Int: 2.0,
      pearlA: 0xf3c98b,
      pearlB: 0xff758f,
    },
    teal: {
      sphere: 0xebd09e,
      emissive: 0x1b3830,
      emissiveIntensity: 0.3,
      halo: 0xe4785e,
      veilOpacity: 0.16,
      light1: 0xebd09e,
      light1Int: 2.2,
      light2: 0x8fd1b8,
      light2Int: 1.9,
      pearlA: 0xebd09e,
      pearlB: 0x8fd1b8,
    },
    light: {
      sphere: 0xc89d66,
      emissive: 0x2a1b0c,
      emissiveIntensity: 0.15,
      halo: 0xc8523b,
      veilOpacity: 0.12,
      light1: 0xebd09e,
      light1Int: 1.5,
      light2: 0xc8523b,
      light2Int: 1.3,
      pearlA: 0xc89d66,
      pearlB: 0x2d6a4f,
    },
    arctic: {
      sphere: 0x93c5fd,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.18,
      halo: 0x2563eb,
      veilOpacity: 0.14,
      light1: 0x60a5fa,
      light1Int: 1.6,
      light2: 0x0f766e,
      light2Int: 1.4,
      pearlA: 0x2563eb,
      pearlB: 0x0f766e,
    },
  };

  sceneThemeUpdater = function (theme) {
    const p = SCENE_PALETTES[theme] || SCENE_PALETTES.dark;
    sphereMat.color.setHex(p.sphere);
    sphereMat.emissive.setHex(p.emissive);
    sphereMat.emissiveIntensity = p.emissiveIntensity;

    veilMat.color.setHex(p.halo);
    veilMat.opacity = p.veilOpacity;
    haloMat.color.setHex(p.halo);

    brassLight.color.setHex(p.light1);
    brassLight.intensity = p.light1Int;
    emberLight.color.setHex(p.light2);
    emberLight.intensity = p.light2Int;

    pearls.forEach((item, idx) => {
      item.mesh.material.color.setHex(idx % 2 === 0 ? p.pearlA : p.pearlB);
    });
  };
  sceneThemeUpdater(currentTheme);

  // Drag-to-Spin + Pointer Parallax
  let dragRotX = 0;
  let dragRotY = 0;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button, textarea, input, .ring-card")) return;
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;

    if (isDragging) {
      dragRotY += (e.clientX - prevX) * 0.008;
      dragRotX += (e.clientY - prevY) * 0.008;
      prevX = e.clientX;
      prevY = e.clientY;
    }
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Render Loop
  const clock = new THREE.Clock();
  function renderFrame() {
    const dt = clock.getDelta();
    const elapsed = clock.getElapsedTime();

    mouseX += (targetMouseX - mouseX) * 0.04;
    mouseY += (targetMouseY - mouseY) * 0.04;

    const scrollRatio =
      window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1);

    if (!prefersReducedMotion) {
      // Smooth organic liquid morphing on the sphere vertices
      const posAttr = sphereGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = sphereBase[i];
        const by = sphereBase[i + 1];
        const bz = sphereBase[i + 2];
        const offset =
          1 +
          0.11 * Math.sin(bx * 1.4 + elapsed * 1.3) *
            Math.cos(by * 1.3 + elapsed * 1.1) +
          0.07 * Math.sin(bz * 1.6 - elapsed * 0.9);
        arr[i] = bx * offset;
        arr[i + 1] = by * offset;
        arr[i + 2] = bz * offset;
      }
      posAttr.needsUpdate = true;
      sphereGeo.computeVertexNormals();

      sculptureGroup.rotation.y = elapsed * 0.14 + dragRotY;
      sculptureGroup.rotation.x = dragRotX;
      halo1.rotation.z += dt * 0.25;
      halo2.rotation.z -= dt * 0.2;

      pearls.forEach((p) => {
        p.angle += dt * p.speed;
        p.mesh.position.x = Math.cos(p.angle) * p.radius;
        p.mesh.position.z = Math.sin(p.angle) * p.radius;
        p.mesh.position.y = Math.sin(elapsed + p.angle) * p.yAmp;
      });
    }

    camera.position.x = mouseX * 1.1;
    camera.position.y = -mouseY * 0.7 - scrollRatio * 1.8;
    camera.lookAt(0, -scrollRatio * 1.2, -2);

    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      requestAnimationFrame(renderFrame);
    }
  }

  renderFrame();
})();
