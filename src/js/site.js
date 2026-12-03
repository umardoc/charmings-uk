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
