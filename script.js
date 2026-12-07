(() => {
  "use strict";
  const body = document.body;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* loader */
  const loader = document.getElementById("loader"),
    count = document.getElementById("loaderCount");
  if (loader && count) {
    if (reduce) {
      body.classList.remove("is-loading");
      body.classList.add("loaded");
      loader.classList.add("done");
    } else {
      let p = 0,
        done = false;
      const finish = () => {
        if (done) return;
        done = true;
        count.textContent = "100";
        body.classList.remove("is-loading");
        body.classList.add("loaded");
        setTimeout(() => loader.classList.add("done"), 300);
        setTimeout(() => loader.remove(), 1700);
      };
      const tick = setInterval(() => {
        p += Math.ceil(Math.random() * 5);
        if (p >= 100) {
          p = 100;
          clearInterval(tick);
          setTimeout(finish, 200);
        }
        count.textContent = String(p).padStart(3, "0");
      }, 32);
      setTimeout(finish, 3200);
      if (!location.hash) {
        if ("scrollRestoration" in history)
          history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
      }
    }
  } else {
    body.classList.remove("is-loading");
    body.classList.add("loaded");
  }

  /* menu */
  const toggle = document.getElementById("menuToggle"),
    menu = document.getElementById("siteMenu");
  if (toggle && menu) {
    const label = toggle.querySelector(".menu-label");
    let open = false;
    const set = (o) => {
      open = o;
      body.classList.toggle("menu-open", o);
      toggle.setAttribute("aria-expanded", String(o));
      menu.setAttribute("aria-hidden", String(!o));
      if (label) label.textContent = o ? "CLOSE" : "EXPLORE";
      if (o) {
        const m = document.querySelector("main");
        if (m) m.inert = true;
        setTimeout(() => {
          const f = menu.querySelector(".menu-links a");
          if (f) f.focus({ preventScroll: true });
        }, 500);
      } else {
        const m = document.querySelector("main");
        if (m) m.inert = false;
        toggle.focus({ preventScroll: true });
      }
    };
    toggle.addEventListener("click", () => set(!open));
    menu.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const t = document.querySelector(a.getAttribute("href"));
        if (!t) return;
        e.preventDefault();
        set(false);
        setTimeout(
          () =>
            t.scrollIntoView({
              behavior: reduce ? "auto" : "smooth",
              block: "start",
            }),
          90,
        );
      }),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) set(false);
    });
  }

  /* reveals */
  document.querySelectorAll(".work,.service").forEach((el, i) => {
    el.classList.add("reveal");
    el.dataset.delay = String(i * 40);
  });
  const items = document.querySelectorAll(".reveal,.reveal-img");
  if ("IntersectionObserver" in window && !reduce) {
    items.forEach((el) => {
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
    });
    const ob = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            o.unobserve(en.target);
            if (en.target.dataset.delay)
              setTimeout(() => (en.target.style.transitionDelay = ""), 1200);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );
    items.forEach((el) => ob.observe(el));
  } else items.forEach((el) => el.classList.add("in"));

  /* hero parallax */
  const hero = document.querySelector(".hero"),
    objs = [...document.querySelectorAll(".obj")];
  if (hero && objs.length && fine && !reduce) {
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0;
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
    });
    hero.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
    });
    const loop = () => {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      objs.forEach((o) => {
        const d = parseFloat(o.style.getPropertyValue("--depth")) || 1,
          rot = parseFloat(o.style.getPropertyValue("--rot")) || 0;
        o.style.transform = `translate3d(${cx * d * 44}px,${cy * d * 34}px,0) rotate(${rot}deg)`;
      });
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* work preview */
  const preview = document.querySelector(".work-preview"),
    works = document.querySelectorAll(".work");
  if (preview && works.length && fine && !reduce) {
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      visible = false;
    works.forEach((w) => {
      w.addEventListener("mouseenter", (e) => {
        preview.style.background = w.dataset.art || "#1c1c1c";
        preview.style.left = e.clientX + "px";
        preview.style.top = e.clientY + "px";
        preview.classList.add("active");
      });
      w.addEventListener("mouseleave", () =>
        preview.classList.remove("active"),
      );
    });
    document.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        cx = tx;
        cy = ty;
        visible = true;
      }
    });
    const follow = () => {
      cx += (tx - cx) * 0.17;
      cy += (ty - cy) * 0.17;
      preview.style.left = cx + "px";
      preview.style.top = cy + "px";
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* cursor */
  const dot = document.querySelector(".cursor"),
    ring = document.querySelector(".cursor-ring");
  if (dot && ring && fine && !reduce) {
    let tx = innerWidth / 2,
      ty = innerHeight / 2,
      cx = tx,
      cy = ty;
    document.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx}px,${ty}px,0)`;
    });
    const loop = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      ring.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("a,button,summary").forEach((el) => {
      el.addEventListener("mouseenter", () =>
        body.classList.add("cursor-hover"),
      );
      el.addEventListener("mouseleave", () =>
        body.classList.remove("cursor-hover"),
      );
    });
  }

  /* image break parallax */
  const ib = document.querySelector(".image-break"),
    bg = document.getElementById("parallaxBg");
  if (ib && bg && !reduce) {
    let ticking = false;
    const update = () => {
      const r = ib.getBoundingClientRect(),
        v = innerHeight,
        p = Math.max(0, Math.min(1, (v - r.top) / (v + r.height)));
      bg.style.transform = `translate3d(0,${(p - 0.5) * -70}px,0)`;
      ticking = false;
    };
    addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    addEventListener("resize", update);
    update();
  }

  /* logo variant swap over dark sections */
  /* liquid hover reveal on the campaign visual */
  const fm = document.querySelector(".image-break-media");
  if (fm && fine && !reduce) {
    const cv = document.createElement("canvas");
    cv.className = "fluid-canvas";
    cv.setAttribute("aria-hidden", "true");
    fm.appendChild(cv);
    const ctx = cv.getContext("2d");
    const off = document.createElement("canvas"),
      octx = off.getContext("2d");
    const W = 104,
      H = 60,
      N = W * H;
    let dens = new Float32Array(N),
      u = new Float32Array(N),
      v = new Float32Array(N);
    let nd = new Float32Array(N),
      nu = new Float32Array(N),
      nv = new Float32Array(N);
    off.width = W;
    off.height = H;
    let visible = false,
      last = null,
      t = 0;
    const io = new IntersectionObserver(
      (es) => {
        visible = es[0].isIntersecting;
      },
      { rootMargin: "120px" },
    );
    io.observe(fm);
    const size = () => {
      const r = fm.getBoundingClientRect();
      cv.width = Math.max(1, Math.round(r.width));
      cv.height = Math.max(1, Math.round(r.height));
    };
    size();
    addEventListener("resize", size);
    const idx = (x, y) => y * W + x;
    const splat = (px, py, dx, dy) => {
      const r = fm.getBoundingClientRect();
      const gx = ((px - r.left) / r.width) * W,
        gy = ((py - r.top) / r.height) * H,
        rad = 5.5;
      const x0 = Math.max(0, Math.floor(gx - rad)),
        x1 = Math.min(W - 1, Math.ceil(gx + rad));
      const y0 = Math.max(0, Math.floor(gy - rad)),
        y1 = Math.min(H - 1, Math.ceil(gy + rad));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const d2 = (x - gx) * (x - gx) + (y - gy) * (y - gy);
          const w = Math.exp(-d2 / (rad * rad * 0.55));
          const i = idx(x, y);
          dens[i] = Math.min(1.2, dens[i] + w * 0.6);
          u[i] += w * dx * 0.35;
          v[i] += w * dy * 0.35;
        }
      }
    };
    fm.addEventListener("pointerenter", (e) => {
      fm.classList.add("fluid-active");
      last = { x: e.clientX, y: e.clientY };
      splat(e.clientX, e.clientY, 0, 0);
    });
    fm.addEventListener("pointermove", (e) => {
      const r = fm.getBoundingClientRect();
      if (!last) last = { x: e.clientX, y: e.clientY };
      const dx = ((e.clientX - last.x) / r.width) * W,
        dy = ((e.clientY - last.y) / r.height) * H;
      last = { x: e.clientX, y: e.clientY };
      splat(e.clientX, e.clientY, dx, dy);
    });
    fm.addEventListener("pointerleave", () => {
      fm.classList.remove("fluid-active");
      last = null;
    });
    const frame = () => {
      if (visible) {
        t += 0.016;
        for (let y = 0; y < H; y++) {
          for (let x = 0; x < W; x++) {
            const i = idx(x, y);
            const vx = u[i] + Math.sin(y * 0.28 + t * 1.1) * 0.0035;
            const vy = v[i] + Math.cos(x * 0.24 - t * 0.9) * 0.0035;
            const sx = Math.max(0, Math.min(W - 1, Math.round(x - vx)));
            const sy = Math.max(0, Math.min(H - 1, Math.round(y - vy)));
            const s = idx(sx, sy);
            nd[i] = dens[s] * 0.982;
            nu[i] = u[s] * 0.9;
            nv[i] = v[s] * 0.9;
          }
        }
        [dens, nd] = [nd, dens];
        [u, nu] = [nu, u];
        [v, nv] = [nv, v];
        const img = octx.createImageData(W, H);
        for (let i = 0; i < N; i++) {
          const d = Math.min(1, dens[i]),
            k = i * 4;
          img.data[k] = 50 + d * 80;
          img.data[k + 1] = 150 + d * 45;
          img.data[k + 2] = 125 + d * 55;
          img.data[k + 3] = Math.min(135, d * 170);
        }
        octx.putImageData(img, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, cv.width, cv.height);
      }
      requestAnimationFrame(frame);
    };
    frame();
  }

  /* logo variant swap over dark sections */
  const darkZones = [
    ...document.querySelectorAll(".works,.marquee,.image-break,.cta"),
  ];
  if (darkZones.length) {
    let logoTick = false;
    const updateLogo = () => {
      const y = 28;
      const dark = darkZones.some((z) => {
        const r = z.getBoundingClientRect();
        return r.top <= y && r.bottom > y;
      });
      document.body.classList.toggle("on-dark", dark);
      logoTick = false;
    };
    addEventListener(
      "scroll",
      () => {
        if (!logoTick) {
          logoTick = true;
          requestAnimationFrame(updateLogo);
        }
      },
      { passive: true },
    );
    addEventListener("resize", updateLogo);
    updateLogo();
  }

  /* faq */
  const faqs = document.querySelectorAll(".faq-item");
  faqs.forEach((it) =>
    it.addEventListener("toggle", () => {
      if (it.open)
        faqs.forEach((o) => {
          if (o !== it) o.open = false;
        });
    }),
  );
})();
