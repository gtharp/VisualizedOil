(() => {
  "use strict";

  /* ============================================================
     Oil, Visualized: scroll motion, shared by every page
     Loaded last. Does nothing at all when the reader has asked for
     reduced motion or the browser has no IntersectionObserver, and
     since every hidden state hangs off classes added here, the page
     is complete without it.

       1. depth bar     how far down the page you are
       2. reveals       sections and cards rise in as they arrive
       3. growers       bars pour in from the left
       4. story         Concept 01's ground comes apart as you scroll
       5. lines         timelines fill in as you read down them
       6. sorters       hub ranking and tile map put themselves in order
     ============================================================ */

  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  root.classList.add("motion");

  const all = (sel, el = document) => [...el.querySelectorAll(sel)];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  /* 0 before a, 1 after b, eased in between */
  const ramp = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* ---------- 1 · DEPTH BAR ---------- */
  const header = document.querySelector("header.site");
  let depth = null;
  if (header) {
    const bar = document.createElement("div");
    bar.className = "depth";
    bar.setAttribute("aria-hidden", "true");
    depth = bar.appendChild(document.createElement("i"));
    header.appendChild(bar);
  }

  /* ---------- 2 + 3 · REVEALS AND GROWERS ---------- */
  const RISE = [
    ".section > *:not(.glossary):not(.cards):not(.states):not(.links):not(.hist):not(.grid2):not(.lease-tl):not(.facts):not(.taxgrid):not(.decision):not(.mapwrap)",
    ".grid2 > *", ".term", ".card", ".scard", ".lnk", ".hev .txt", ".lt-item", ".taxcard", ".dcol", ".frow",
    ".studio", ".dil", ".tl", ".doi-stage", ".own-strip", ".ac-hfig", ".stub", ".tier", ".mapwrap",
    ".ledger-wrap > h2", ".nextup", ".gcat-head", ".gcard", ".support-card"
  ].join(",");
  const SLIDE = "table.ledger tbody tr, .stub tbody tr:not(.mt-ghost), .vs tbody tr, .pullbox ol li, .ac-tests li";
  const GROW = ".fracbar .track, .ownerbar .track, .unitbar, .own-bar, .own-ytrack, .doi-shrink .ds-fill, .vp-bar, .yrcells, .wf-bar, .rank .br i, .ptl-track";

  const settle = (el) => el.classList.remove("rv", "rv-l", "rv-in", "gr", "gr-in");
  const show = (el, delay) => {
    el.style.setProperty("--d", delay + "ms");
    el.classList.add(el.classList.contains("gr") ? "gr-in" : "rv-in");
    /* hand the element back to its own stylesheet once it has landed */
    setTimeout(() => { settle(el); el.style.removeProperty("--d"); }, delay + 1100);
  };

  /* Checked by position on every scroll frame instead of with an observer:
     an observer skips anything a fast flick jumps over, and never fires
     for a bar that is clipped to nothing. Items in a closed tab measure
     zero and simply wait. */
  let pending = [];
  const sweep = () => {
    if (!pending.length) return;
    const line = innerHeight * 0.93;
    let n = 0;
    pending = pending.filter((el) => {
      const r = el.getBoundingClientRect();
      if ((!r.width && !r.height) || r.top > line) return true;
      if (r.bottom < 0) settle(el);            /* already scrolled past */
      else show(el, Math.min(n++ * 70, 420));
      return false;
    });
  };

  const arm = (scope) => {
    const vh = innerHeight;
    const add = (sel, ...cls) => all(sel, scope).forEach((el) => {
      if (el.dataset.mv || el.closest(".story")) return;
      el.dataset.mv = "1";
      /* leave anything already on screen alone: no flash on load */
      const r = el.getBoundingClientRect();
      if (r.width && r.top < vh * 0.92 && r.bottom > 0) return;
      el.classList.add(...cls);
      pending.push(el);
    });
    add(RISE, "rv");
    add(SLIDE, "rv", "rv-l");
    add(GROW, "gr");
  };
  arm(document);

  /* keyboard users can land on something that hasn't scrolled in yet */
  document.addEventListener("focusin", (e) => {
    for (let el = e.target; el && el !== document.body; el = el.parentElement) {
      if (el.classList.contains("rv") || el.classList.contains("gr")) settle(el);
    }
  });

  /* ---------- 4 · THE STORY SCENE ---------- */
  const story = document.getElementById("story");
  let drawStory = null;
  if (story) {
    story.classList.add("live");
    const q = (id) => document.getElementById(id);
    const caps = all(".story-caps li", story);
    const hint = story.querySelector(".story-hint");
    const [top, west, east, bore, flow, rig, labS, labM, tractLab, plane, gap] =
      ["st-top", "st-west", "st-east", "st-bore", "st-flow", "st-rig", "st-lab-s", "st-lab-m", "st-tracts", "st-plane", "st-gap"].map(q);
    let last = -1;
    drawStory = () => {
      const r = story.getBoundingClientRect();
      if (!r.height || r.bottom < -200 || r.top > innerHeight + 200) return;
      const p = clamp((90 - r.top) / (r.height - innerHeight));
      if (Math.abs(p - last) < 0.0004) return;
      last = p;
      const rejoin = 1 - ramp(p, 0.68, 0.78);
      const lift = ramp(p, 0.16, 0.32) * rejoin;
      const split = ramp(p, 0.42, 0.56) * rejoin;
      const drill = ramp(p, 0.8, 0.97);
      story.style.setProperty("--p", p.toFixed(4));
      const up = `translate(0 ${(-62 * lift).toFixed(1)})`;
      top.setAttribute("transform", up);
      gap.setAttribute("transform", up);
      west.setAttribute("transform", `translate(${(-16 * split).toFixed(1)} 0)`);
      east.setAttribute("transform", `translate(${(16 * split).toFixed(1)} 0)`);
      plane.style.opacity = lift;
      labS.style.opacity = labM.style.opacity = lift * (1 - ramp(p, 0.4, 0.46));
      tractLab.style.opacity = ramp(p, 0.46, 0.56) * (1 - ramp(p, 0.72, 0.8));
      rig.style.opacity = ramp(p, 0.76, 0.81);
      bore.style.strokeDashoffset = 1 - drill;
      flow.style.opacity = ramp(p, 0.96, 0.99);
      const step = p < 0.17 ? 0 : p < 0.42 ? 1 : p < 0.72 ? 2 : 3;
      caps.forEach((c, i) => c.classList.toggle("on", i === step));
      if (hint) hint.style.opacity = p > 0.05 ? 0 : 1;
    };
  }

  /* ---------- 5 · LINES THAT FILL AS YOU READ ---------- */
  const lines = all(".hist, .lease-tl");

  /* one scroll handler for everything tied to position */
  let queued = false;
  const frame = () => {
    queued = false;
    if (depth) {
      const max = root.scrollHeight - innerHeight;
      depth.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`;
    }
    if (drawStory) drawStory();
    sweep();
    lines.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.height && r.top < innerHeight && r.bottom > -100)
        el.style.setProperty("--fill", clamp((innerHeight * 0.62 - r.top) / r.height).toFixed(3));
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  /* tabs, filters and search change the page without a scroll event */
  ["click", "input", "keyup", "hashchange"].forEach((ev) =>
    addEventListener(ev, () => setTimeout(queue, 60)));
  frame();

  /* ---------- 6 · SORTERS ---------- */
  const whenSeen = (el, amount, fn) => {
    const o = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { o.disconnect(); fn(); }
    }, { threshold: amount });
    o.observe(el);
  };

  /* production ranking: starts alphabetical, ends biggest first */
  all(".rank").forEach((list) => {
    const rows = all("li", list);
    if (list.getBoundingClientRect().top < innerHeight * 0.6) return;
    const step = () => (rows[1].offsetTop - rows[0].offsetTop);
    const abc = [...rows].sort((a, b) => a.textContent.trim().localeCompare(b.textContent.trim()));
    const place = () => rows.forEach((r, i) => { r.style.transform = `translateY(${(abc.indexOf(r) - i) * step()}px)`; });
    place();
    whenSeen(list, 0.55, () => {
      place();
      setTimeout(() => rows.forEach((r, i) => {
        r.style.transition = `transform .9s cubic-bezier(.35,.8,.25,1) ${i * 70}ms`;
        r.style.transform = "none";
        r.classList.toggle("up", abc.indexOf(r) > i);
      }), 750);
    });
  });

  /* tile map: scattered, then every state finds its square */
  const map = document.getElementById("tilemap");
  if (map && map.getBoundingClientRect().top > innerHeight * 0.7) {
    all(".tile", map).forEach((t, i) => {
      /* fixed pattern, so it looks the same every visit */
      t.style.setProperty("--sx", ((i * 83) % 260) - 130 + "px");
      t.style.setProperty("--sy", ((i * 47) % 200) - 100 + "px");
      t.style.setProperty("--d", (i * 37) % 520 + "ms");
    });
    map.classList.add("scatter");
    whenSeen(map, 0.5, () => map.classList.remove("scatter"));
  }
})();
