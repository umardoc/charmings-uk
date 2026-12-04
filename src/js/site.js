// Mobile menu
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

// Simple lightbox for gallery photos
const links = [...document.querySelectorAll("a.gl")];
if (links.length) {
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.innerHTML = '<button class="x" aria-label="Close">×</button><button class="prev" aria-label="Previous">‹</button><img alt=""><button class="next" aria-label="Next">›</button>';
  document.body.appendChild(lb);
  const img = lb.querySelector("img");
  let i = 0;
  const show = (n) => { i = (n + links.length) % links.length; img.src = links[i].href; lb.classList.add("open"); };
  const close = () => { lb.classList.remove("open"); img.removeAttribute("src"); };
  links.forEach((a, n) => a.addEventListener("click", (e) => { e.preventDefault(); show(n); }));
  lb.querySelector(".x").onclick = close;
  lb.querySelector(".prev").onclick = (e) => { e.stopPropagation(); show(i - 1); };
  lb.querySelector(".next").onclick = (e) => { e.stopPropagation(); show(i + 1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
}

// "From the memory box": a random old post or photo on each visit
const box = document.getElementById("memory-box");
if (box) {
  const card = box.querySelector(".mb-card");
  const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let items = [], last = -1;
  const show = () => {
    if (!items.length) return;
    let i; do { i = Math.floor(Math.random() * items.length); } while (items.length > 1 && i === last);
    last = i;
    const m = items[i];
    card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
    if (m.type === "photo") {
      card.href = m.full;
      card.className = "mb-card photo in";
      card.innerHTML = `<img src="${esc(m.image)}" alt="A photo from the Charmings gallery"><span class="mb-cap">From the gallery · tap to see it large</span>`;
    } else {
      card.href = m.url;
      card.className = "mb-card in" + (m.image ? " has-img" : "");
      card.innerHTML = (m.image ? `<div class="mb-img"><img src="${esc(m.image)}" alt=""></div>` : "") +
        `<div class="mb-text"><span class="kicker">${esc(m.section)} · ${esc(m.year)}</span>` +
        `<h3${m.titleRtl ? ' dir="rtl" lang="ur"' : ""}>${esc(m.title)}</h3>` +
        `<p class="excerpt"${m.rtl ? ' dir="rtl" lang="ur"' : ""}>${esc(m.excerpt)}</p>` +
        `<p class="byline">${esc(m.author)} · Read it →</p></div>`;
    }
  };
  fetch("/memory-box.json").then((r) => r.json()).then((d) => { items = d; box.hidden = false; show(); }).catch(() => {});
  box.querySelector(".mb-next").addEventListener("click", show);
}

// home slideshow
const deck = document.querySelector(".slides");
if (deck) {
  const slides = [...deck.querySelectorAll(".slide")], dots = [...deck.querySelectorAll(".sl-dots button")];
  let cur = 0, timer;
  const go = (n) => {
    slides[cur].classList.remove("on"); dots[cur].classList.remove("on");
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add("on"); dots[cur].classList.add("on");
  };
  const play = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); };
  deck.querySelector(".sl-prev").onclick = () => { go(cur - 1); play(); };
  deck.querySelector(".sl-next").onclick = () => { go(cur + 1); play(); };
  dots.forEach((d, i) => (d.onclick = () => { go(i); play(); }));
  deck.addEventListener("mouseenter", () => clearInterval(timer));
  deck.addEventListener("mouseleave", play);
  let x0 = null;
  deck.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  deck.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) play();
}

// welcome note: short on phones, full on request
const moreBtn = document.querySelector(".more-btn");
if (moreBtn) moreBtn.addEventListener("click", () => {
  const card = moreBtn.closest(".welcome-card");
  const open = card.classList.toggle("open");
  moreBtn.setAttribute("aria-expanded", open);
  moreBtn.textContent = open ? "Show less ↑" : "Read the full note ↓";
});
