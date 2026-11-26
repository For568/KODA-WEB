/* ============================================================
   KODA WEB — coloque aqui o seu número de WhatsApp
   Formato: 55 + DDD + número, só dígitos. Ex.: 5511999998888
   ============================================================ */
const WHATSAPP = "5521981837315";
const MENSAGEM = "Olá! Vi o site da Koda Web e quero conversar sobre um site.";

const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg || MENSAGEM)}`;
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa || MENSAGEM);
  a.target = "_blank";
  a.rel = "noopener";
});

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- menu em tela cheia (celular) ---------- */
const burger = document.querySelector(".burger");
const deskLinks = document.querySelector(".nav .links");
let mnav = null;
if (burger && deskLinks) {
  const kanji = { "Início": "始", "Serviços": "業", "Por que nós": "理", "Processo": "道", "Portfólio": "作" };
  const arrow = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  mnav = document.createElement("div");
  mnav.className = "mnav"; mnav.id = "mnav";
  mnav.setAttribute("aria-hidden", "true");
  mnav.innerHTML = '<svg class="seigaiha" aria-hidden="true" width="100%" height="100%"></svg><div class="msun" aria-hidden="true"></div><div class="mk" aria-hidden="true">侍</div><nav aria-label="Menu"></nav><div class="mfoot"></div>';
  const list = mnav.querySelector("nav");
  deskLinks.querySelectorAll("a:not(.btn)").forEach((a, i) => {
    const m = a.cloneNode(false);
    const t = a.textContent.trim();
    m.innerHTML = `<span class="kj" lang="ja" aria-hidden="true">${kanji[t] || "侍"}</span><span class="tx">${t}</span>${arrow}`;
    m.querySelectorAll(":scope > *").forEach((el) => (el.style.transitionDelay = `${0.18 + i * 0.07}s`));
    list.appendChild(m);
  });
  const cta = deskLinks.querySelector("a.btn");
  if (cta) {
    const c = cta.cloneNode(false);
    c.innerHTML = '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.6 3 15.6c0 2.4.7 4.7 1.9 6.6L3 29l7-1.8c1.8 1 3.9 1.5 6 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.4c-1.9 0-3.7-.5-5.2-1.4l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1-1.6-1.6-3.5-1.6-5.4C5.5 10 10.2 5.5 16 5.5S26.5 10 26.5 15.6 21.8 26.4 16 26.4z"/><path d="M11.5 9.8c.3-.6.6-.6.9-.6h.8c.3 0 .6.1.8.6l1.1 2.6c.1.3.1.6-.1.9l-.8 1c-.2.3-.2.5 0 .8.9 1.5 2.2 2.8 3.8 3.6.3.2.6.1.8-.1l1-1.2c.2-.3.5-.3.8-.2l2.5 1.2c.3.2.5.4.5.7 0 .8-.3 1.9-1 2.4-.9.6-2.1.9-3.5.4-2.9-1-5.5-3.3-7-6-1-1.8-1.1-3.6-.6-4.7z"/></svg> Chamar no WhatsApp';
    mnav.querySelector(".mfoot").append(c);
    mnav.querySelector(".mfoot").insertAdjacentHTML("beforeend", "<small>Atendimento direto, sem intermediário</small>");
  }
  document.body.appendChild(mnav);

  const setMenu = (open) => {
    document.documentElement.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mnav.setAttribute("aria-hidden", !open);
    if (open) setTimeout(() => list.querySelector("a")?.focus({ preventScroll: true }), 400);
  };
  burger.addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
  mnav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && document.documentElement.classList.contains("menu-open")) { setMenu(false); burger.focus(); } });
  matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && setMenu(false));
}

/* ---------- preloader ---------- */
const loader = document.getElementById("loader");
function start() {
  document.body.classList.add("loaded");
}
// abertura: o 侍 aparece, a lâmina corta a tela na diagonal e as duas metades se abrem revelando o site
if (loader && !reduce && !document.documentElement.classList.contains("cut-in")) {
  const setGeo = () => {
    const w = innerWidth, h = innerHeight, yl = h * 0.66, yr = h * 0.34;
    const dx = w, dy = yr - yl, len = Math.hypot(dx, dy);
    const s = loader.style;
    s.setProperty("--yl", yl + "px"); s.setProperty("--yr", yr + "px");
    s.setProperty("--len", len + "px"); s.setProperty("--ang", Math.atan2(dy, dx) + "rad");
    s.setProperty("--dx", dx / len); s.setProperty("--dy", dy / len);
    s.setProperty("--nx", -dy / len); s.setProperty("--ny", dx / len);
  };
  setGeo();
  addEventListener("resize", setGeo);
  const timers = [];
  let opened = false;
  const open = () => {
    if (opened) return; opened = true;
    timers.forEach(clearTimeout);
    const f = document.createElement("div"); f.className = "flash";
    document.body.appendChild(f); setTimeout(() => f.remove(), 300);
    loader.classList.remove("cut"); loader.classList.add("split");
    setTimeout(start, 150);
    setTimeout(() => { loader.remove(); removeEventListener("resize", setGeo); }, 1400);
  };
  const cut = () => { loader.classList.add("cut"); timers.push(setTimeout(open, 400)); };
  timers.push(setTimeout(cut, 1500));
  // clique ou tecla pula direto para o corte
  loader.addEventListener("click", open);
  addEventListener("keydown", open, { once: true });
} else {
  loader && loader.remove();
  requestAnimationFrame(() => requestAnimationFrame(start));
}

/* ---------- page transition: corte de katana vertical ---------- */
const wipe = document.getElementById("wipe");
const root = document.documentElement;
function flash() {
  const f = document.createElement("div"); f.className = "flash";
  document.body.appendChild(f); setTimeout(() => f.remove(), 300);
}
if (wipe) {
  wipe.innerHTML = '<i class="half hl"></i><i class="half hr"></i><span class="k" lang="ja">斬</span><b class="blade"></b>';
  // chegada: a tela vem "fechada" e a lâmina corta, abrindo as duas metades
  if (root.classList.contains("cut-in")) {
    try { sessionStorage.removeItem("koda-cut"); } catch (e) {}
    setTimeout(() => {
      wipe.classList.add("slash");
      setTimeout(() => {
        flash();
        wipe.classList.remove("slash");
        wipe.classList.add("fade", "open");
        root.classList.remove("cut-in");
        setTimeout(() => wipe.className = "", 800);
      }, 320);
    }, 120);
  }
  // saída: as metades se fecham no centro
  document.querySelectorAll("a[data-go]").forEach((a) => {
    a.addEventListener("click", (e) => {
      if (reduce || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      wipe.className = "closed";
      try { sessionStorage.setItem("koda-cut", "1"); } catch (err) {}
      setTimeout(() => (location.href = a.getAttribute("href")), 650);
    });
  });
}
window.addEventListener("pageshow", (e) => { if (e.persisted && wipe) { wipe.className = ""; root.classList.remove("cut-in"); } });

/* ---------- custom cursor ---------- */
if (matchMedia("(hover:hover)").matches && !reduce) {
  const c = document.createElement("div"); c.className = "cur";
  const d = document.createElement("div"); d.className = "cur-dot";
  document.body.append(c, d);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; });
  (function loop() {
    cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
    c.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll("a,button,.scard,.proj").forEach((el) => {
    el.addEventListener("mouseenter", () => c.classList.add("big"));
    el.addEventListener("mouseleave", () => c.classList.remove("big"));
  });
}

/* ---------- scroll progress + nav ---------- */
const prog = document.getElementById("progress");
const nav = document.querySelector(".nav");
function onScroll() {
  const h = document.documentElement.scrollHeight - innerHeight;
  if (prog) prog.style.width = (scrollY / h) * 100 + "%";
  if (nav) nav.classList.toggle("solid", scrollY > 40);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();


/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.18 });
document.querySelectorAll(".rv,.steps").forEach((el, i) => {
  if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
  io.observe(el);
});

/* ---------- 3D tilt + glow ---------- */
if (!reduce) document.querySelectorAll("[data-tilt]").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateY(-4px)`;
    el.style.setProperty("--mx", px * 100 + "%");
    el.style.setProperty("--my", py * 100 + "%");
  });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
});

/* ---------- magnetic buttons ---------- */
if (!reduce && matchMedia("(hover:hover)").matches) document.querySelectorAll(".btn").forEach((b) => {
  b.addEventListener("mousemove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  });
  b.addEventListener("mouseleave", () => (b.style.transform = ""));
});

/* ---------- parallax (mouse + scroll) ---------- */
const par = document.querySelectorAll("[data-par]");
if (!reduce && par.length) {
  let mx = 0, my = 0;
  addEventListener("mousemove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  (function loop() {
    par.forEach((el) => {
      const k = parseFloat(el.dataset.par);
      el.style.translate = `${mx * k * 40}px ${my * k * 40 + scrollY * k * 0.25}px`;
    });
    requestAnimationFrame(loop);
  })();
}

/* ---------- seigaiha wave pattern (vector) ---------- */
document.querySelectorAll(".seigaiha").forEach((svg, i) => {
  const id = "sg" + i;
  svg.innerHTML = `<defs><g id="${id}s"><circle r="19" fill="#121212" stroke="#2A2A2A" stroke-width="1.5"/><circle r="14" fill="none" stroke="#2A2A2A" stroke-width="1.5"/><circle r="9" fill="none" stroke="#2A2A2A" stroke-width="1.5"/><circle r="4" fill="none" stroke="#2A2A2A" stroke-width="1.5"/></g>
  <pattern id="${id}" width="40" height="20" patternUnits="userSpaceOnUse"><use href="#${id}s" x="20" y="0"/><use href="#${id}s" x="0" y="10"/><use href="#${id}s" x="40" y="10"/><use href="#${id}s" x="20" y="20"/><use href="#${id}s" x="0" y="30"/><use href="#${id}s" x="40" y="30"/></pattern></defs>
  <rect width="100%" height="100%" fill="url(#${id})"/>`;
});

/* ---------- embers (red sparks rising) ---------- */
const cv = document.getElementById("embers");
if (cv && !reduce) {
  const ctx = cv.getContext("2d");
  let W, H, parts = [];
  const resize = () => { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio; };
  resize(); addEventListener("resize", resize);
  const spawn = () => ({ x: Math.random() * W, y: H + 10, r: (Math.random() * 2 + 0.6) * devicePixelRatio, vy: (Math.random() * 0.8 + 0.3) * devicePixelRatio, vx: (Math.random() - 0.5) * 0.4, a: Math.random() * 0.7 + 0.3, w: Math.random() * 6.28 });
  for (let i = 0; i < 70; i++) { const p = spawn(); p.y = Math.random() * H; parts.push(p); }
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p, i) => {
      p.y -= p.vy; p.w += 0.03; p.x += p.vx + Math.sin(p.w) * 0.4;
      if (p.y < -10) parts[i] = spawn();
      const fade = Math.min(1, p.y / (H * 0.6));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fillStyle = `rgba(255,${60 + (p.r * 20) | 0},70,${p.a * fade})`;
      ctx.shadowBlur = 12; ctx.shadowColor = "#E9081A";
      ctx.fill();
    });
    requestAnimationFrame(draw);
  })();
}

/* ---------- text scramble on hover (katakana) ---------- */
const glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノ侍忍武";
document.querySelectorAll("[data-scramble]").forEach((el) => {
  const orig = el.textContent;
  el.addEventListener("mouseenter", () => {
    let f = 0;
    const t = setInterval(() => {
      el.textContent = orig.split("").map((ch, i) => (i < f / 2 || ch === " " ? ch : glyphs[(Math.random() * glyphs.length) | 0])).join("");
      if (++f > orig.length * 2) { clearInterval(t); el.textContent = orig; }
    }, 28);
  });
});

/* ---------- portfolio filters ---------- */
const fbtns = document.querySelectorAll(".filters button");
fbtns.forEach((b) => b.addEventListener("click", () => {
  fbtns.forEach((x) => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
  b.classList.add("on"); b.setAttribute("aria-pressed", "true");
  const f = b.dataset.f;
  document.querySelectorAll(".proj").forEach((p) => {
    const show = f === "all" || p.dataset.cat === f;
    p.classList.toggle("hide", !show);
  });
}));
