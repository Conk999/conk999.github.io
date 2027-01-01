// Loaded after main.js so the static document also works without animation libraries.
(async () => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const modal = document.querySelector("dialog");
  const poster = document.querySelector(".poster");
  const layers = [poster.querySelector(".given"), poster.querySelector(".portrait")];
  const studio = document.querySelector(".studio");
  const light = document.querySelector(".spotlight");
  function dim() {
    light.classList.remove("lit");
  }
  document.addEventListener("pointermove", event => {
    if (reduced.matches || event.pointerType === "touch") return dim();
    light.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    light.classList.add("lit");
  });
  document.documentElement.addEventListener("pointerleave", dim);
  window.addEventListener("blur", dim);
  reduced.addEventListener("change", dim);

  // Reveal a blue copy of the fitted letters through a round SVG brush.
  // Both layers use the same font, spacing and scale, even after a resize.
  function enableInk(word, index) {
    const line = word.querySelector("span");
    const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
    mask.id = "name-ink-" + index;
    document.querySelector(".symbols").append(mask);
    const ink = document.createElement("div");
    ink.className = "ink";
    ink.style.mask = `url(#${mask.id})`;
    for (const letter of line.children) ink.append(letter.cloneNode(true));

    let stroke, previous, started;
    function lift() {
      previous = stroke = null;
    }
    function clear() {
      lift();
      mask.replaceChildren();
      ink.remove();
    }
    word.addEventListener("pointermove", event => {
      if (reduced.matches || event.pointerType === "touch") return;
      const box = line.getBoundingClientRect();
      const x = (event.clientX - box.left) * line.offsetWidth / box.width;
      const y = event.clientY - box.top;
      const point = x.toFixed(1) + " " + y.toFixed(1);
      if (!stroke || event.timeStamp - started > 180) {
        started = event.timeStamp;
        stroke = document.createElementNS(mask.namespaceURI, "path");
        stroke.setAttribute("fill", "none");
        stroke.setAttribute("stroke", "white");
        stroke.setAttribute("stroke-width", Math.max(22, box.height * .22));
        stroke.setAttribute("stroke-linecap", "round");
        stroke.setAttribute("stroke-linejoin", "round");
        stroke.setAttribute("d", "M" + (previous || point));
        mask.append(stroke);
        if (!ink.isConnected) word.append(ink);
        const segment = stroke;
        segment.animate([{ opacity: 1 }, { opacity: 0 }], {
          delay: 800, duration: 850, easing: "ease-in-out", fill: "forwards"
        }).onfinish = () => {
          segment.remove();
          if (!mask.childElementCount) {
            ink.remove();
            lift();
          }
        };
      }
      stroke.setAttribute("d", stroke.getAttribute("d") + "L" + point);
      previous = point;
    });
    word.addEventListener("pointerleave", lift);
    window.addEventListener("resize", clear);
    reduced.addEventListener("change", clear);
  }
  poster.querySelectorAll(".word").forEach(enableInk);

  // Native modal dialogs paint above the document, including fixed elements.
  modal.addEventListener("close", () => document.body.prepend(light));
  if (studio && "IntersectionObserver" in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      studio.classList.toggle("paused", !entry.isIntersecting);
    });
    visibility.observe(studio);
  }
  let lenis;
  let homeHeight = 0;
  let previousDepth = -1;

  // Use independent translate so the type fitting and portrait crop stay intact.
  function moveLayers() {
    const depth = Math.min(Math.max(scrollY / homeHeight, 0), 1);
    if (depth === previousDepth) return;
    previousDepth = depth;
    layers[0].style.translate = "0 " + depth * 64 + "px";
    layers[1].style.translate = "0 " + depth * 20 + "px";
  }
  function measure() {
    homeHeight = document.querySelector("#home").offsetHeight;
    moveLayers();
  }
  function setupScroll() {
    if (reduced.matches || !window.Lenis) {
      lenis?.destroy();
      lenis = null;
      window.removeEventListener("resize", measure);
      layers.forEach(layer => layer.style.removeProperty("translate"));
      previousDepth = -1;
      return;
    }
    lenis = new Lenis({ autoRaf: true, lerp: .115, smoothWheel: true, syncTouch: false });
    if (modal.open) lenis.stop();
    lenis.on("scroll", moveLayers);
    window.addEventListener("resize", measure);
    measure();
  }
  setupScroll();
  reduced.addEventListener("change", setupScroll);

  // Keep hash history, focus and the sticky header offset on in-page links.
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');
    if (!lenis || !link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    lenis.scrollTo(target, {
      duration: .86,
      easing: t => 1 - Math.pow(1 - t, 4),
      onComplete: () => target.focus({ preventScroll: true })
    });
  });

  // Let the portrait and navigation finish before downloading optional effects.
  if (document.readyState !== "complete") {
    await new Promise(resolve => window.addEventListener("load", resolve, { once: true }));
  }
  const library = document.createElement("script");
  library.src = "assets/vendor/framer-motion-dom.js";
  library.fetchPriority = "low";
  await new Promise(resolve => {
    library.onload = library.onerror = resolve;
    document.head.append(library);
  });
  if (!window.Motion) return;
  const { animate, hover, press, stagger, inView } = Motion;
  const ease = [.19, 1, .31, 1];
  const spring = { type: "spring", stiffness: 380, damping: 27, mass: .75 };
  const active = new Set();
  function play(element, frames, options) {
    if (reduced.matches) return;
    const animation = animate(element, frames, options);
    active.add(animation);
    animation.then(() => active.delete(animation));
    return animation;
  }

  function reveal(nodes, offset, spacing = 0) {
    if (reduced.matches) return;
    // Never hide content that was already visible while the library loaded.
    const items = Array.from(nodes).filter(item => item.getBoundingClientRect().top >= innerHeight);
    if (!items.length) return;
    items.forEach(item => item.classList.add("reveal-pending"));
    inView(items, item => {
      item.classList.remove("reveal-pending");
      if (reduced.matches || (item.contains(document.activeElement) && document.activeElement.matches(":focus-visible"))) return;
      const delay = innerWidth > 740 ? items.indexOf(item) * spacing : 0;
      play(item, { opacity: [0, 1], y: [offset, 0] }, { duration: .68, delay, ease });
    });
  }
  const all = selector => document.querySelectorAll(selector);
  reveal(all(".bio h2, .carousel, #contact-title"), 32);
  reveal(all(".bio dl, .bio-actions"), 18, .06);
  reveal(all(".story p"), 18, .07);
  reveal(all(".skill-group"), 20, .065);
  reveal(all(".journey-intro, .activity-intro, .activity-panel"), 24);
  reveal(all("#timeline li"), 22, .07);
  reveal(all("#contact p, #email, .channels"), 16, .06);

  // Keep one gesture state per element, even when hover and press overlap.
  const gestures = new Set();
  function gesture(element, values, options = spring) {
    if (reduced.matches) return;
    gestures.add(element);
    animate(element, values, options);
  }
  function interactive(elements, lift, scale) {
    hover(elements, element => {
      gesture(element, { y: -lift });
      return () => { gesture(element, { y: 0 }); };
    });
    press(elements, element => {
      gesture(element, { scale }, { duration: .11, ease: "easeOut" });
      return () => { gesture(element, { scale: 1 }); };
    });
  }
  interactive(all(".pill, .channels a, #close"), 3, .96);
  // Translate independently of the button's hover and press transforms.
  for (const button of all(".pill, .channels a")) {
    const x = Motion.springValue(0, spring);
    const y = Motion.springValue(0, spring);
    const render = () => {
      button.style.translate = x.get() + "px " + y.get() + "px";
    };
    x.on("change", render);
    y.on("change", render);
    button.addEventListener("pointermove", event => {
      if (reduced.matches || event.pointerType !== "mouse") return;
      const rect = button.getBoundingClientRect();
      x.set((event.clientX - rect.left + x.get() - rect.width / 2) * .1);
      y.set((event.clientY - rect.top + y.get() - rect.height / 2) * .16);
    });
    button.addEventListener("pointerleave", () => { x.set(0); y.set(0); });
    reduced.addEventListener("change", () => { x.jump(0); y.jump(0); });
  }
  hover(".skill-group li", item => {
    const icon = item.firstElementChild;
    gesture(icon, { y: -4, scale: 1.1 });
    return () => { gesture(icon, { y: 0, scale: 1 }); };
  });

  interactive(all(".step, .view"), 2, .95);

  let closing = false;
  function resume() {
    lenis?.start();
  }
  modal.addEventListener("close", resume);
  window.portfolioMotion = {
    resume,
    menu() {
      play("nav a", { opacity: [0, 1], y: [-8, 0] }, { duration: .35, delay: stagger(.04), ease });
    },
    openDialog() {
      lenis?.stop();
      const opening = play(modal, { opacity: [0, 1], y: [22, 0], scale: [.975, 1] }, { duration: .4, ease });
      Promise.resolve(opening).then(() => {
        if (!modal.open) return;
        modal.style.removeProperty("transform");
        modal.append(light);
      });
    },
    async closeDialog() {
      if (closing) return;
      closing = true;
      if (!reduced.matches) {
        await play(modal, { opacity: 0, y: 10, scale: .985 }, { duration: .16, ease: "easeIn" });
      }
      modal.close();
      modal.style.removeProperty("opacity");
      modal.style.removeProperty("transform");
      closing = false;
    }
  };

  reduced.addEventListener("change", () => {
    if (!reduced.matches) return;
    active.forEach(animation => animation.complete());
    gestures.forEach(element => animate(element, { y: 0, scale: 1 }, { duration: 0 }));
    gestures.clear();
    all(".reveal-pending").forEach(item => item.classList.remove("reveal-pending"));
  });
})();
