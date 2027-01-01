const get = selector => document.querySelector(selector);
const setText = (selector, value) => { get(selector).textContent = value; };

setText("#year", new Date().getFullYear());
setText("#location", profil.lokasi);
setText("#student-status", profil.status);
setText("#email span", profil.email);
get("#email").href = "mailto:" + profil.email;
get("#linkedin").href = profil.sosial.LinkedIn;
if (profil.cv) {
  const cv = get("#cv");
  cv.href = profil.cv;
  cv.download = "CV-Fauzan-Yusuf-Habibie.pdf";
  cv.hidden = false;
}
setText("#intro", profil.intro);
setText("#focus", profil.fokus);

function icon(name) {
  if (name.startsWith("#")) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", name);
    svg.append(use);
    svg.setAttribute("aria-hidden", "true");
    return svg;
  }
  const img = new Image();
  img.loading = "lazy";
  img.fetchPriority = "low";
  img.src = "assets/icons/" + name + ".svg";
  img.alt = "";
  return img;
}

for (const [name, url] of Object.entries(profil.sosial)) {
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", name);
  a.append(icon(name.toLowerCase()));
  get(".social-rail").append(a.cloneNode(true));
  a.append(name, icon("#external"));
  get(".channels").append(a);
}

for (const [category, skills] of Object.entries(profil.keahlian)) {
  const group = document.createElement("div");
  group.className = "skill-group";
  const heading = document.createElement("h3");
  heading.textContent = category;
  const list = document.createElement("ul");
  for (const [key, name] of skills) {
    const li = document.createElement("li");
    li.append(icon(key), name);
    list.append(li);
  }
  group.append(heading, list);
  get("#skills").append(group);
}
const phrases = ["Go & WebAssembly", "Visualisasi automata", "Aplikasi Windows", "Otomasi transaksi", "Struktur data"];
for (const phrase of [...phrases, ...phrases]) {
  const span = document.createElement("span");
  span.textContent = phrase;
  get(".track").append(span);
}

for (const entry of profil.perjalanan) {
  const item = document.createElement("li");
  for (const [tag, value] of [["span", entry.waktu], ["h3", entry.judul], ["p", entry.catatan]]) {
    const element = document.createElement(tag);
    element.textContent = value;
    item.append(element);
  }
  get("#timeline").append(item);
}

// A stack of tilted ellipses draws the orbital motif without a raster asset.
for (let i = 0; i < 35; i++) {
  const ring = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  ring.setAttribute("rx", 99);
  ring.setAttribute("ry", 41);
  ring.setAttribute("transform", "translate(" + (103 + i * 6.2) + " 105) rotate(" + (-40 + i * 3.1) + ")");
  get("#rings").append(ring);
}

function buildActivity(data) {
  const formatter = options => new Intl.DateTimeFormat("id-ID", { ...options, timeZone: "UTC" });
  const fullDate = formatter({ day: "numeric", month: "short", year: "numeric" });
  const fullMonth = formatter({ month: "long", year: "numeric" });
  const shortMonth = formatter({ month: "short" });
  const start = Date.parse(data.start);
  const end = Date.parse(data.end);
  const months = new Map();
  const calendar = get("#daily");
  const counts = Object.values(data.contributions);
  const maxDaily = Math.max(1, ...counts);
  const defaultInfo = counts.length + " hari aktif";
  setText("#contributions", counts.reduce((sum, n) => sum + n, 0));
  setText("#activity-info", defaultInfo);
  setText("#github-profile span", "@" + data.username);
  get("#github-profile").href = profil.sosial.GitHub;
  get("#calendar-source").href = "https://github.com/users/" + data.username + "/contributions";
  setText("#calendar-source", fullDate.format(start) + " – " + fullDate.format(end));

  function chartPoint(count, period, active = true) {
    const point = document.createElement(active ? "button" : "span");
    const label = period + " · " + count + " kontribusi";
    if (active) point.setAttribute("aria-label", label);
    const show = () => setText("#activity-info", label);
    point.addEventListener("pointerenter", show);
    if (active) {
      point.addEventListener("focus", show);
      point.addEventListener("click", show);
    }
    return point;
  }
  function buildDaily() {
    const days = document.createDocumentFragment();
    for (let time = start; time <= end; time += 86400000) {
      const count = data.contributions[new Date(time).toISOString().slice(0, 10)] || 0;
      const day = chartPoint(count, fullDate.format(time), count > 0);
      if (count) day.style.setProperty("--intensity", .45 + .55 * count / maxDaily);
      days.append(day);
    }
    calendar.append(days);
  }
  // Preserve empty months without constructing every day at startup.
  const cursor = new Date(start);
  cursor.setUTCDate(1);
  while (cursor <= end) {
    months.set(cursor.toISOString().slice(0, 7), 0);
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  for (const [date, count] of Object.entries(data.contributions)) {
    const key = date.slice(0, 7);
    if (months.has(key)) months.set(key, months.get(key) + count);
  }
  const maxMonth = Math.max(1, ...months.values());
  for (const [month, count] of months) {
    const date = Date.parse(month + "-01");
    const bar = chartPoint(count, fullMonth.format(date));
    bar.style.setProperty("--amount", count / maxMonth);
    const total = document.createElement("b");
    total.textContent = count || "";
    const label = document.createElement("span");
    label.textContent = shortMonth.format(date);
    bar.append(total, label);
    get("#monthly").append(bar);
  }
  for (const button of document.querySelectorAll(".switch button")) {
    button.addEventListener("click", () => {
      for (const choice of button.parentElement.children) {
        choice.setAttribute("aria-pressed", String(choice === button));
        document.getElementById(choice.getAttribute("aria-controls")).hidden = choice !== button;
      }
      setText("#activity-info", defaultInfo);
      if (!calendar.hidden) {
        if (!calendar.childElementCount) buildDaily();
        calendar.scrollLeft = calendar.scrollWidth;
      }
    });
  }
}
buildActivity(github);

const header = get("header");
const menu = get("#menu");
const navLinks = Array.from(document.querySelectorAll("nav a"));
const nav = get("#navigation");
const navLight = get(".nav-light");
let currentLink = get("nav [aria-current]");
function pointTo(link) {
  if (!link.offsetWidth) return;
  navLight.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
  navLight.style.width = link.offsetWidth + "px";
  navLight.style.height = link.offsetHeight + "px";
}
for (const link of navLinks) {
  link.addEventListener("pointerenter", () => pointTo(link));
  link.addEventListener("focus", () => pointTo(link));
}
nav.addEventListener("pointerleave", () => pointTo(currentLink));
nav.addEventListener("focusout", () => pointTo(currentLink));
new ResizeObserver(() => pointTo(currentLink)).observe(nav);
function showMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  if (open) {
    pointTo(currentLink);
    window.portfolioMotion?.menu();
  }
}
menu.addEventListener("click", e => {
  const open = !header.classList.contains("open");
  showMenu(open);
  if (open && e.detail === 0) navLinks[0].focus();
});
document.addEventListener("click", e => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", e => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) showMenu(false);
});

const clock = get("#bandung-time");
const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit"
});
function tick() {
  clock.textContent = localTime.format(new Date()) + " WIB";
  setTimeout(tick, 60000 - Date.now() % 60000);
}
tick();

const sections = Array.from(document.querySelectorAll("main section"));
const navTargets = navLinks.map(link => sections.indexOf(get(link.hash)));
const segments = sections.slice(1).map(() => get(".segments").appendChild(document.createElement("i")));
let activeSection = -1;
function highlight() {
  header.classList.toggle("scrolled", scrollY > 18);
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const line = Math.min(innerHeight * .38, 300);
  const index = bottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  if (index === activeSection) return;
  activeSection = index;
  const page = Math.max(1, index);
  setText("#section-name", sections[page].id === "activity" ? "GitHub" : sections[page].id);
  segments.forEach((segment, i) => segment.classList.toggle("on", i < page));
  const next = navLinks[navTargets.findLastIndex(target => target <= index)] || navLinks[0];
  if (currentLink === next) return;
  currentLink.removeAttribute("aria-current");
  next.setAttribute("aria-current", "location");
  currentLink = next;
  pointTo(next);
}

// Stack each letter over the next so its shadow falls on the neighbouring glyph.
for (const line of document.querySelectorAll(".word > span")) {
  const letters = Array.from(line.textContent);
  line.replaceChildren(...letters.map((letter, index) => {
    const glyph = document.createElement("i");
    glyph.textContent = letter;
    glyph.style.zIndex = letters.length - index;
    return glyph;
  }));
}

// Fit the glyphs inside each responsive name box, including after font swaps.
function fitType() {
  for (const line of document.querySelectorAll(".word > span")) {
    line.parentElement.style.setProperty("--fit", line.parentElement.clientWidth / line.offsetWidth);
  }
}
window.addEventListener("scroll", highlight, { passive: true });
window.addEventListener("resize", () => {
  if (innerWidth > 740) showMenu(false);
  fitType();
  highlight();
});
document.fonts.ready.then(fitType);
fitType();

const dialog = get("dialog");
const demo = get("#demo");
const demoError = get(".demo-error");
const gallery = get("#gallery");
const summary = get(".summary");
const viewCase = get(".view");
let current = 0;

function thumbnail(container, project) {
  const image = container.querySelector("img");
  image.src = project.gambar;
  image.alt = project.alt;
}

function openCase(project, playDemo = false) {
  const cover = get("dialog .thumb");
  const vertical = Boolean(project.demo?.ponsel && matchMedia("(max-width: 600px) and (orientation: portrait)").matches);
  dialog.classList.toggle("with-demo", Boolean(project.demo));
  dialog.classList.toggle("vertical", vertical);
  demo.hidden = !project.demo;
  cover.hidden = Boolean(project.demo);
  demoError.hidden = true;
  if (project.demo) {
    demo.setAttribute("aria-label", "Demo " + project.nama);
    demo.poster = vertical ? project.demo.posterPonsel : project.gambar;
    demo.src = vertical ? project.demo.ponsel : project.demo.layarLebar;
    demoError.querySelector("a").href = demo.src;
  } else {
    thumbnail(cover, project);
  }
  setText("#case-type", project.kategori);
  setText("#case-title", project.nama);
  setText("#problem", project.masalah);
  setText("#solution", project.solusi);
  const live = get("#live");
  live.hidden = !project.live;
  if (project.live) live.href = project.live;
  else live.removeAttribute("href");
  const source = get("#source");
  const local = project.url.startsWith("#");
  source.href = project.url;
  source.target = local ? "_self" : "_blank";
  source.rel = "noopener noreferrer";
  setText("#source span", local ? "View homepage" : "View on GitHub");
  dialog.showModal();
  dialog.scrollTop = 0;
  if (playDemo) {
    demo.play().catch(error => {
      // Native controls remain available if the browser requires another tap.
      if (error.name === "NotAllowedError" && dialog.open) demo.focus({ preventScroll: true });
    });
  }
  window.portfolioMotion?.openDialog();
}
demo.addEventListener("error", () => {
  if (dialog.open && demo.hasAttribute("src")) demoError.hidden = false;
});
dialog.addEventListener("close", () => {
  if (dialog.open || !demo.hasAttribute("src")) return;
  demo.pause();
  demo.removeAttribute("src");
  demo.removeAttribute("poster");
  demo.load();
});
function closeCase() {
  demo.pause();
  if (window.portfolioMotion) window.portfolioMotion.closeDialog();
  else dialog.close();
}
get("#source").addEventListener("click", () => {
  dialog.close();
  window.portfolioMotion?.resume();
});
get("#close").addEventListener("click", closeCase);
dialog.addEventListener("cancel", e => {
  e.preventDefault();
  closeCase();
});
dialog.addEventListener("click", e => {
  if (e.target === dialog) closeCase();
});

const cards = proyek.map((project, index) => {
  const card = get("#card").content.firstElementChild.cloneNode(true);
  if (project.demo) {
    card.querySelector(".demo-badge span").textContent = project.demo.durasi;
  }
  card.addEventListener("click", event => {
    if (swiped && event.detail) return;
    if (index === current) openCase(project, Boolean(project.demo));
    else selectProject(index);
  });
  gallery.append(card);
  return card;
});

// Start with the centre image and visible neighbours as the archive approaches.
let galleryReady = false;
function loadVisibleCards() {
  cards.forEach((card, index) => {
    if (card.inert) return;
    const image = card.querySelector("img");
    image.fetchPriority = index === current ? "high" : "low";
    if (!image.hasAttribute("src")) thumbnail(card, proyek[index]);
  });
  galleryReady = true;
}

function selectProject(index) {
  const count = cards.length;
  const moveFocus = gallery.contains(document.activeElement);
  current = (index + count) % count;
  cards.forEach((card, i) => {
    // Wrap the distance so the first and last projects are neighbours.
    let offset = (i - current + count) % count;
    if (offset > count / 2) offset -= count;
    card.dataset.offset = offset;
    card.tabIndex = offset ? -1 : 0;
    card.inert = Math.abs(offset) > 2;
    const project = proyek[i];
    const action = offset ? "Pilih" : project.demo ? "Putar demo" : "View case";
    card.setAttribute("aria-label", action + " — " + project.nama);
    if (offset) card.removeAttribute("aria-haspopup");
    else card.setAttribute("aria-haspopup", "dialog");
    card.querySelector(".demo-badge").hidden = offset !== 0 || !project.demo;
  });
  if (galleryReady) loadVisibleCards();
  if (moveFocus) cards[current].focus({ preventScroll: true });

  const project = proyek[current];
  setText(".counter", String(current + 1).padStart(2, "0") + " / " + String(count).padStart(2, "0"));
  setText(".summary h3", project.nama);
  setText(".summary p", project.kategori);
  setText(".project-note", project.ringkasan);
  viewCase.setAttribute("aria-label", "View case — " + project.nama);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    summary.animate({ opacity: [0, 1], transform: ["translateY(8px)", "none"] },
      { duration: 320, easing: "ease-out" });
  }
}

get("#previous").addEventListener("click", () => selectProject(current - 1));
get("#next").addEventListener("click", () => selectProject(current + 1));
viewCase.addEventListener("click", () => openCase(proyek[current]));
get("#project").addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") selectProject(current - 1);
  else if (event.key === "ArrowRight") selectProject(current + 1);
  else return;
  event.preventDefault();
});

let dragStart;
let swiped = false;
gallery.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  swiped = false;
  dragStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  event.target.setPointerCapture(event.pointerId);
});
gallery.addEventListener("pointercancel", () => { dragStart = null; });
gallery.addEventListener("pointerup", event => {
  if (dragStart?.id !== event.pointerId) return;
  const dx = event.clientX - dragStart.x;
  const dy = event.clientY - dragStart.y;
  dragStart = null;
  swiped = Math.abs(dx) > Math.max(36, Math.abs(dy));
  if (swiped) selectProject(current + (dx < 0 ? 1 : -1));
});

selectProject(0);
if ("IntersectionObserver" in window && location.hash !== "#project") {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadVisibleCards();
  }, { rootMargin: "600px 0px" });
  observer.observe(gallery);
} else {
  loadVisibleCards();
}
highlight();
