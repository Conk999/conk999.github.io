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
  get("#cv-pending").hidden = true;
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
const phrases = ["Clean code", "Scalable systems", "Fullstack development", "Problem solving"];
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
  const dateText = (date, options) => new Date(date).toLocaleDateString("id-ID", { ...options, timeZone: "UTC" });
  const fullDate = { day: "numeric", month: "short", year: "numeric" };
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
  setText("#calendar-source", dateText(data.start, fullDate) + " – " + dateText(data.end, fullDate));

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
  // A GitHub year can span parts of 13 different calendar months.
  for (let time = Date.parse(data.start); time <= Date.parse(data.end); time += 86400000) {
    const iso = new Date(time).toISOString().slice(0, 10);
    const count = data.contributions[iso] || 0;
    const key = iso.slice(0, 7);
    months.set(key, (months.get(key) || 0) + count);
    const day = chartPoint(count, dateText(time, fullDate), count > 0);
    if (count) day.style.setProperty("--intensity", .45 + .55 * count / maxDaily);
    calendar.append(day);
  }
  const maxMonth = Math.max(1, ...months.values());
  for (const [month, count] of months) {
    const date = month + "-01";
    const bar = chartPoint(count, dateText(date, { month: "long", year: "numeric" }));
    bar.style.setProperty("--amount", count / maxMonth);
    const total = document.createElement("b");
    total.textContent = count || "";
    const label = document.createElement("span");
    label.textContent = dateText(date, { month: "short" });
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
      if (!calendar.hidden) calendar.scrollLeft = calendar.scrollWidth;
    });
  }
}
buildActivity(github);

const header = get("header");
const menu = get("#menu");
const navLinks = Array.from(document.querySelectorAll("nav a"));
function showMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  if (open) window.portfolioMotion?.menu();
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

const sections = navLinks.map(link => get(link.hash));
let currentLink = get("nav [aria-current]");
function highlight() {
  header.classList.toggle("scrolled", scrollY > 18);
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const line = Math.min(innerHeight * .38, 300);
  const index = bottom ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  const next = navLinks[Math.max(index, 0)];
  if (currentLink === next) return;
  currentLink.removeAttribute("aria-current");
  next.setAttribute("aria-current", "location");
  currentLink = next;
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

// Keep the two names centered at different widths, even across font swaps.
function fitType() {
  const width = get(".poster").clientWidth;
  for (const word of document.querySelectorAll(".word")) {
    const target = word.classList.contains("surname") ? 1 : .93;
    word.style.setProperty("--stretch", target * width / word.offsetWidth);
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
const more = get("#more");
let displayed = 0;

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

function loadProjects(advanceFocus = false) {
  const start = displayed;
  const batchSize = displayed === 0 ? 4 : 2;
  for (const project of proyek.slice(displayed, displayed + batchSize)) {
    const card = get("#card").content.firstElementChild.cloneNode(true);
    thumbnail(card.querySelector(".thumb"), project);
    card.querySelector("strong").textContent = project.nama;
    card.querySelector("small").textContent = project.kategori;
    const button = card.querySelector("button");
    button.setAttribute("aria-label", "View case — " + project.nama);
    button.addEventListener("click", () => openCase(project));
    if (project.demo) {
      const launch = document.createElement("button");
      launch.className = "demo-launch";
      launch.setAttribute("aria-haspopup", "dialog");
      launch.setAttribute("aria-label", "Putar demo " + project.nama + " · " + project.demo.durasi);
      const badge = document.createElement("span");
      badge.className = "demo-badge";
      const duration = document.createElement("span");
      duration.textContent = project.demo.durasi;
      badge.append("Play demo", duration);
      const image = card.querySelector(".thumb");
      image.append(badge);
      launch.append(image);
      launch.addEventListener("click", () => openCase(project, true));
      card.prepend(launch);
    }
    gallery.append(card);
    displayed++;
  }
  setText(".counter", "[ " + String(displayed).padStart(2, "0") + " / " + String(proyek.length).padStart(2, "0") + " ]");
  more.hidden = displayed >= proyek.length;
  get("#end").hidden = !more.hidden;
  if (advanceFocus) {
    const added = Array.from(gallery.children).slice(start);
    window.portfolioMotion?.projects(added);
    added[0].querySelector("button").focus({ preventScroll: true });
  }
  highlight();
}
more.addEventListener("click", () => loadProjects(true));
loadProjects();
