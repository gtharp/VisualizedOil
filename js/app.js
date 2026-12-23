(() => {
  "use strict";

  /* ============================================================
     Oil, Visualized — page script
     Organized as guarded init modules: each returns early if its
     markup isn't on the page, so tabs never depend on a concept's
     internals and concepts can be added or removed independently.
     ============================================================ */

  const $ = (id) => document.getElementById(id);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- TABS ---------- */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];

  const selectTab = (tab) => {
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    panels.forEach((p) =>
      p.setAttribute("data-active", String(p.id === tab.getAttribute("aria-controls")))
    );
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  };

  /* Resolve a URL hash to a tab. Accepts either the tab's own id
     (#t-check) or its panel id (#p-check), so external links from
     glossary.html work either way. */
  const tabFromHash = (hash) => {
    const id = String(hash || "").replace(/^#/, "");
    if (!id) return null;
    return (
      tabs.find((t) => t.id === id) ||
      tabs.find((t) => t.getAttribute("aria-controls") === id) ||
      null
    );
  };

  const initTabs = () => {
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectTab(tab));
      tab.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        const next = tabs[(i + dir + tabs.length) % tabs.length];
        next.focus();
        selectTab(next);
      });
    });

    /* footer / in-page links that jump to a specific tab */
    document.querySelectorAll("[data-goto-tab]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const t = $(link.getAttribute("data-goto-tab"));
        if (t) { e.preventDefault(); selectTab(t); }
      });
    });

    /* deep links from glossary.html (e.g. index.html#t-ppc) */
    const openFromHash = () => {
      const t = tabFromHash(location.hash);
      if (t) selectTab(t);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  };

  /* ---------- NEXT CONCEPT ----------
     A card at the foot of each concept that opens the one after it,
     so nobody has to scroll back up to the tab strip. */
  const initNext = () => {
    tabs.forEach((tab, i) => {
      const next = tabs[i + 1];
      const panel = $(tab.getAttribute("aria-controls"));
      if (!next || !panel || i > 13) return;
      const num = next.querySelector(".num").textContent;
      const name = next.textContent.replace(num, "").trim();
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nextup";
      b.innerHTML = "<span><small></small><b></b></span><i aria-hidden=\"true\">\u2192</i>";
      b.querySelector("small").textContent = "Up next, Concept " + num;
      b.querySelector("b").textContent = name;
      b.addEventListener("click", () => {
        selectTab(next);
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest", inline: "center" });
      });
      panel.appendChild(b);
    });
  };

  /* ---------- CONCEPT 01 · STUDIO: view + estate toggles ---------- */
  const initStudio = () => {
    const studio = $("studio");
    if (!studio) return;

    const setView = (view) => {
      studio.querySelectorAll(".viewseg button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.view === view))
      );
      studio.querySelectorAll("[data-view-svg]").forEach((svg) =>
        svg.setAttribute("data-show", String(svg.dataset.viewSvg === view))
      );
    };
    studio.querySelectorAll(".viewseg button").forEach((b) =>
      b.addEventListener("click", () => setView(b.dataset.view))
    );

    const sxSurface = $("sx-surface");
    const sxPlane = $("sx-plane");
    const sxMin = $("sx-minerals");
    const plSurface = $("pl-surface");
    const plMin = $("pl-minerals");

    const setEstate = (mode) => {
      studio.querySelectorAll(".estateseg button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.estate === mode))
      );

      // cross-section
      if (mode === "surface") {
        sxSurface.style.opacity = "1"; sxSurface.style.transform = "none";
        sxMin.style.opacity = ".18"; sxPlane.style.opacity = "0";
      } else if (mode === "mineral") {
        sxSurface.style.opacity = ".18"; sxSurface.style.transform = "none";
        sxMin.style.opacity = "1"; sxPlane.style.opacity = "0";
      } else { // both / severed
        sxSurface.style.opacity = "1"; sxSurface.style.transform = "translateY(-42px)";
        sxMin.style.opacity = "1"; sxPlane.style.opacity = "1";
      }

      // plan view
      const showSurface = mode === "surface" || mode === "both";
      const showMin = mode === "mineral" || mode === "both";
      plSurface.style.display = showSurface ? "" : "none";
      plSurface.setAttribute("data-show", String(showSurface));
      plMin.style.display = showMin ? "" : "none";
      plMin.setAttribute("data-show", String(showMin));
      plSurface.style.opacity = mode === "both" ? "0.45" : "1";
    };
    studio.querySelectorAll(".estateseg button").forEach((b) =>
      b.addEventListener("click", () => setEstate(b.dataset.estate))
    );

    /* tract inspection */
    const TRACTS = {
      w80: { title: "West 80 · mineral tract", carl: { f: "1/3", pct: 33.3, net: "26.67" }, susan: { f: "2/3", pct: 66.7, net: "53.33" } },
      e80: { title: "East 80 · mineral tract", carl: { f: "2/3", pct: 66.7, net: "53.33" }, susan: { f: "1/3", pct: 33.3, net: "26.67" } }
    };
    const spTitle = $("sp-title"), spHint = $("sp-hint"), spDetail = $("sp-detail");
    const obCval = $("ob-c-val"), obSval = $("ob-s-val");
    const obCbar = $("ob-c-bar"), obSbar = $("ob-s-bar");
    const obClbl = $("ob-c-lbl"), obSlbl = $("ob-s-lbl");

    const clearHL = () => {
      ["sx-w80", "sx-e80", "pl-w80", "pl-e80"].forEach((id) => {
        const r = $(id)?.querySelector("rect");
        if (r && r.dataset.prevStroke !== undefined) {
          if (id.startsWith("pl-")) { r.setAttribute("stroke", "#24495E"); r.setAttribute("stroke-width", "1.5"); }
          else { r.removeAttribute("stroke"); r.removeAttribute("stroke-width"); }
        }
      });
    };

    const inspect = (key) => {
      const d = TRACTS[key];
      if (!d) return;
      spTitle.textContent = d.title;
      spHint.textContent = "Each owner holds an undivided fractional interest in the whole 80 acres.";
      spDetail.hidden = false;
      obClbl.textContent = "Carl"; obSlbl.textContent = "Susan";
      obCval.textContent = `${d.carl.f} · ${d.carl.net} net ac`;
      obSval.textContent = `${d.susan.f} · ${d.susan.net} net ac`;
      obCbar.style.width = `${d.carl.pct}%`; obCbar.textContent = d.carl.f;
      obSbar.style.width = `${d.susan.pct}%`; obSbar.textContent = d.susan.f;
      clearHL();
      [`sx-${key}`, `pl-${key}`].forEach((id) => {
        const r = $(id)?.querySelector("rect");
        if (r) {
          r.dataset.prevStroke = r.getAttribute("stroke") ?? "";
          r.setAttribute("stroke", "#BB3A54");
          r.setAttribute("stroke-width", "4");
        }
      });
    };

    ["w80", "e80"].forEach((key) => {
      [`sx-${key}`, `pl-${key}`].forEach((id) => {
        const el = $(id);
        if (!el) return;
        el.addEventListener("click", () => inspect(key));
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inspect(key); }
        });
      });
    });

    setView("section");
    setEstate("mineral");
  };

  /* ---------- CONCEPT 04 · MEASURING OWNERSHIP ---------- */
  const initOwnership = () => {
    const slider = $("own-rate");
    if (!slider) return;

    const NMA = "160.00";

    /* pct  = share of ONE mineral acre that comes to you (figure A). Never
              reaches 100 — that would be an 8/8 royalty, which no lease is.
       yard = share of the 0–2.0 royalty-acre track (figure B). The 1/4 stop
              is 100% by construction, so the bar fills exactly when the
              lease is double the 1/8 yardstick.
       per  = royalty acres delivered per mineral acre = rate ÷ (1/8). */
    const STOPS = [
        {label:"1/8",dec:"0.12500",pct:12.5,yard:50.0,per:"1.0000",mine:"1",rest:"7",total:"160.00",state:"The yardstick itself",note:"One eighth <em>is</em> the yardstick. Exactly one of the acre's eight royalty acres comes to you, which is why a mineral acre leased at 1/8 equals 1.0000 royalty acres by definition. This is the only rate where the two numbers match, which is why people assume they always do."},
        {label:"1/6",dec:"0.16667",pct:16.6667,yard:66.6667,per:"1.3333",mine:"1.3333",rest:"6.6667",total:"213.33",state:"An older lease",note:"1/6 shows up in leases signed decades ago. A third more of the acre comes to you than the yardstick takes, so one mineral acre now yields 1.3333 royalty acres. You did not acquire anything. The lease just hands you more of what the acre already held."},
        {label:"3/16",dec:"0.18750",pct:18.75,yard:75.0,per:"1.5000",mine:"1.5",rest:"6.5",total:"240.00",state:"A common ask",note:"3/16 is one and a half eighths, so one and a half of the acre's eight royalty acres come to you. Notice the top bar has not moved once across any of these stops. The acre still holds eight."},
        {label:"1/5",dec:"0.20000",pct:20.0,yard:80.0,per:"1.6000",mine:"1.6",rest:"6.4",total:"256.00",state:"A common ask",note:"1/5 does not land on an eighth, and that is fine. Royalty acres are a ratio, so 1/5 divided by 1/8 gives 1.6 royalty acres for every mineral acre you own."},
        {label:"1/4",dec:"0.25000",pct:25.0,yard:100.0,per:"2.0000",mine:"2",rest:"6",total:"320.00",state:"Top of the usual range",note:"1/4 takes two of the acre's eight, exactly double the yardstick, so your royalty acres are exactly twice your mineral acres. Same 640 acres, same undivided quarter, same deed. All that changed is a couple of characters in the lease."}
    ];

    const fill = $("own-fill"),
      edge = $("own-edge"),
      barNote = $("own-bar-note"),
      zMine = $("own-z-mine"),
      yfill = $("own-yfill"),
      ylblRate = $("own-ylbl-rate"),
      cells = [...document.querySelectorAll("#own-ra-scale .own-cellra")],
      out = $("own-out"),
      state = $("own-state"),
      barImg = $("own-bar-img"),
      countMine = $("own-count-mine"),
      countRest = $("own-count-rest"),
      mRate = $("own-m-rate"),
      mRateD = $("own-m-rate-d"),
      mPer = $("own-m-per"),
      mTot = $("own-m-tot"),
      readout = $("own-readout");

    const update = () => {
      const d = STOPS[Number(slider.value)];
      const per = Number(d.per);

      /* figure A — the acre and the eight royalty acres inside it */
      fill.style.width = d.pct + "%";
      edge.style.left = d.pct + "%";
      zMine.style.flexBasis = d.pct + "%";
      barNote.textContent = d.rest + " royalty acres stay here";
      cells.forEach((c, k) => {
        c.classList.remove("mine", "part");
        if (k + 1 <= Math.floor(per)) c.classList.add("mine");
        else if (k < per) c.classList.add("part");
      });

      /* figure B — the same acre against the 1/8 yardstick */
      yfill.style.width = d.yard + "%";
      ylblRate.textContent = "at " + d.label;

      /* readouts */
      out.textContent = d.label;
      state.textContent = d.state;
      barImg.setAttribute("aria-label",
        "One net mineral acre divided into eight royalty acres, with " + d.mine +
        " of the eight filled to show a " + d.label + " royalty.");
      countMine.textContent = d.mine + " of the 8 come to you";
      countRest.textContent = d.rest + " do not";
      mRate.textContent = d.label;
      mRateD.textContent = d.dec + " of production";
      mPer.textContent = d.per;
      mTot.textContent = d.total;
      readout.innerHTML = d.note +
        " Your mineral acres did not move: still <strong>" + NMA +
        "</strong>, still an undivided quarter of the same 640.";
    };

    slider.addEventListener("input", update);
    update();
  };

  /* ---------- CONCEPT 02 · SEPARATE TRACTS TIMELINE ---------- */
  const initTimeline = () => {
    const back = $("tl-back");
    if (!back) return;
    const next = $("tl-next");
    const dots = [...document.querySelectorAll("#tl .tl-dot")];
    const badge = $("tl-badge"), title = $("tl-title"), cap = $("tl-cap");
    const divide = $("tl-divide"), wholeG = $("tl-whole");
    const wholeName = $("tl-whole-name"), wholeSub = $("tl-whole-sub");
    const wlabel = $("tl-wlabel"), elabel = $("tl-elabel");
    const w1 = $("tl-w1"), w2 = $("tl-w2"), e1 = $("tl-e1"), e2 = $("tl-e2");
    const wfill = $("tl-wfill"), efill = $("tl-efill"), count = $("tl-count");

    const NEUTRAL = "#E1EBEF", WEST = "#DDEEEA", EAST = "#F8EBCF";
    const STEPS = [
      { t: "The whole", whole: true, name: "Ada Reyes", sub: "160 ac \u00B7 one tract",
        cap: "One owner holds the entire 160-acre mineral estate. Because the same person owns every acre, it\u2019s a single tract." },
      { t: "A deed splits it", west: ["Ada Reyes", "keeps W 80"], east: ["A buyer", "buys E 80"],
        cap: "Ada sells the minerals under the east half to a buyer and keeps the west. The instant ownership differs across that line, one tract becomes two." },
      { t: "Heirs divide the shares", west: ["Two heirs", "\u00BD + \u00BD"], east: ["Buyer + partner", "\u00BD + \u00BD"],
        cap: "Years pass. The west half is inherited by two children equally; the buyer sells half his east interest to a partner. Each tract now has co-owners holding fractions, but they\u2019re still two separate tracts." },
      { t: "The patterns diverge", west: ["Susan \u2154", "Carl \u2153"], east: ["Carl \u2154", "Susan \u2153"],
        cap: "Another generation inherits in unequal shares. Today both halves are owned by Carl and Susan, but in different proportions on each. That difference is exactly the two-tract split from Concept 01." }
    ];

    let i = 0;
    const render = () => {
      const s = STEPS[i];
      title.textContent = s.t;
      cap.textContent = s.cap;
      badge.textContent = `Step ${i + 1} of ${STEPS.length}`;
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      back.disabled = i === 0;
      next.disabled = i === STEPS.length - 1;
      if (s.whole) {
        divide.setAttribute("opacity", "0");
        /* one tract is one rectangle: no seam down the middle */
        wfill.setAttribute("width", "240"); efill.setAttribute("opacity", "0");
        wholeG.setAttribute("opacity", "1");
        wlabel.setAttribute("opacity", "0"); elabel.setAttribute("opacity", "0");
        wfill.setAttribute("fill", NEUTRAL); efill.setAttribute("fill", NEUTRAL);
        wholeName.textContent = s.name; wholeSub.textContent = s.sub;
        count.textContent = "ONE TRACT";
      } else {
        divide.setAttribute("opacity", "1");
        wfill.setAttribute("width", "120"); efill.setAttribute("opacity", "1");
        wholeG.setAttribute("opacity", "0");
        wlabel.setAttribute("opacity", "1"); elabel.setAttribute("opacity", "1");
        wfill.setAttribute("fill", WEST); efill.setAttribute("fill", EAST);
        [w1.textContent, w2.textContent] = s.west;
        [e1.textContent, e2.textContent] = s.east;
        count.textContent = "TWO TRACTS";
      }
    };
    back.addEventListener("click", () => { if (i > 0) { i--; render(); } });
    next.addEventListener("click", () => { if (i < STEPS.length - 1) { i++; render(); } });
    render();
  };

  /* ---------- CONCEPT 05 · POOLING / DILUTION ---------- */
  const initDilution = () => {
    const slider = $("unit-acres");
    if (!slider) return;
    const BIG = 80, SMALL = 2;
    const out = $("unit-out"), state = $("dil-state");
    const segBig = $("seg-big"), segSmall = $("seg-small"), segOthers = $("seg-others");
    const bigNum = $("big-num"), smallNum = $("small-num");
    const bigDelta = $("big-delta"), smallDelta = $("small-delta");
    const readout = $("dil-readout"), scaleEnd = $("unitscale-end");

    const r1 = (n) => (Math.round(n * 10) / 10).toFixed(1);
    const r2 = (n) => (Math.round(n * 100) / 100).toFixed(2);

    const update = () => {
      const U = Number(slider.value);
      out.textContent = `${U} ac`;
      scaleEnd.textContent = `${U} ac unit`;
      const standalone = U <= BIG;

      const big = standalone ? 100 : (BIG / U) * 100;
      const small = standalone ? 0 : (SMALL / U) * 100;
      const others = standalone ? 0 : (Math.max(0, U - BIG - SMALL) / U) * 100;

      segBig.style.width = `${big}%`;
      segSmall.style.width = `${small}%`;
      segOthers.style.width = `${others}%`;
      segBig.textContent = big > 14 ? "Big owner" : "";
      segSmall.textContent = small > 9 ? "Small" : "";
      segOthers.textContent = others > 16 ? "Other tracts" : "";

      bigNum.textContent = standalone ? "100%" : `${r1(big)}%`;
      smallNum.textContent = standalone ? "0%" : `${r2(small)}%`;

      if (standalone) {
        bigDelta.textContent = "keeps the whole well";
        bigDelta.className = "m-delta";
        smallDelta.textContent = "left out · drainage risk";
        smallDelta.className = "m-delta warn";
        state.textContent = "Stand-alone · no pooling";
        readout.innerHTML = "Standing alone, the big owner\u2019s 80-acre tract <strong>is</strong> the whole unit, so they keep <strong>100%</strong> of the well. The small owner is shut out entirely, and exposed to drainage from the wells next door.";
      } else {
        bigDelta.textContent = `\u25BC ${r1(100 - big)} pts from 100% (diluted)`;
        bigDelta.className = "m-delta down";
        smallDelta.textContent = "\u25B2 from 0%, now included";
        smallDelta.className = "m-delta up";
        state.textContent = "Pooled unit";
        readout.innerHTML = `Pool ${U} acres into the unit and the well still sits on the big owner\u2019s land, but their share is cut to <strong>${r1(big)}%</strong>. The small owner, who could never drill alone, goes from nothing to <strong>${r2(small)}%</strong>.`;
      }
    };
    slider.addEventListener("input", update);
    update();
  };

  /* ---------- CONCEPT 09 · ALLOCATION / PSA PERMIT TOGGLE ---------- */
  const initAllocation = () => {
    const wrap = $("aw");
    if (!wrap) return;
    const state = $("aw-state"), readout = $("aw-readout");
    const unit = $("aw-unit"), lines = $("aw-lines");
    const groups = {
      pooled: [$("aw-m-pooled"), $("aw-b-pooled")],
      psa: [$("aw-m-psa"), $("aw-b-psa")],
      alloc: [$("aw-m-alloc"), $("aw-b-alloc")]
    };
    const MODES = {
      pooled: {
        label: "Pooled unit well",
        text: "The three tracts pool into one <strong>400-acre unit</strong>. The Railroad Commission treats the whole unit as a single lease, so the interior lines go away for spacing purposes, and production is shared by <strong>acreage</strong>: Tract A takes 160/400 = 40%, B takes 40%, C takes 20%. This is Concept 07."
      },
      psa: {
        label: "PSA well",
        text: "No unit exists and the lease lines stay. But at least <strong>65% of the mineral and working interest owners in every tract</strong> signed a production sharing agreement, so production splits by <strong>whatever formula the agreement sets</strong>. That\u2019s often lateral footage, sometimes acreage, sometimes a blend."
      },
      alloc: {
        label: "Allocation well",
        text: "No unit, no agreement. The operator allocates production on its own, most commonly by <strong>productive footage</strong>: Tract A takes 3,000/10,000 = 30%, B takes 50%, C takes 20%. Notice B\u2019s share <em>rose</em> from 40% to 50% and A\u2019s fell. The well and the oil are the same, but the formula changed."
      }
    };

    const setMode = (mode) => {
      wrap.querySelectorAll(".permitseg button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.mode === mode))
      );
      Object.entries(groups).forEach(([key, els]) =>
        els.forEach((el) => el.setAttribute("opacity", key === mode ? "1" : "0"))
      );
      unit.setAttribute("opacity", mode === "pooled" ? "1" : "0");
      lines.setAttribute("opacity", mode === "pooled" ? "0.15" : "1");
      state.textContent = MODES[mode].label;
      readout.innerHTML = MODES[mode].text;
    };

    wrap.querySelectorAll(".permitseg button").forEach((b) =>
      b.addEventListener("click", () => setMode(b.dataset.mode))
    );
    setMode("pooled");
  };


  /* ---------- CONCEPT 10 · POST-PRODUCTION COSTS: VALUATION POINT ---------- */
  const initPPC = () => {
    const slider = $("vp-point");
    if (!slider) return;

    const out = $("vp-out"),
      state = $("vp-state"),
      marker = $("vp-marker"),
      baseEl = $("vp-base"),
      baseDelta = $("vp-basedelta"),
      royEl = $("vp-roy"),
      royDelta = $("vp-roydelta"),
      readout = $("vp-readout"),
      segs = [$("vp-s1"), $("vp-s2"), $("vp-s3")];

    const STOPS = [
      {
        short: "Wellhead",
        state: "All costs come out",
        left: "76.67%",
        on: 0,
        base: "$2.30",
        roy: "$0.46",
        costs: "$0.70",
        delta: "\u25BC 23% below the market number",
        text:
          "Your royalty is figured on the raw value of the gas <strong>at the wellhead, $2.30</strong>. Everything spent moving it to market happens downstream of the flag, so you carry your share of all <strong>$0.70</strong>. This is the Texas default, and the phrase that produces it is \u201Cmarket value at the well.\u201D On 10,000 Mcf in a month, the gap costs you about <strong>$1,400</strong>."
      },
      {
        short: "Post-gathering",
        state: "Most costs come out",
        left: "88.34%",
        on: 1,
        base: "$2.65",
        roy: "$0.53",
        costs: "$0.35",
        delta: "\u25BC 12% below the market number",
        text:
          "The lease measures value after the gas has been gathered and compressed. Those first fees are on the operator; processing and transportation still come out of your share. Gap on 10,000 Mcf: about <strong>$700</strong>."
      },
      {
        short: "Post-processing",
        state: "Some costs come out",
        left: "93.34%",
        on: 2,
        base: "$2.80",
        roy: "$0.56",
        costs: "$0.20",
        delta: "\u25BC 7% below the market number",
        text:
          "Value is measured once the gas is clean and processed. Only the long-haul transportation and marketing charges are left to share, about <strong>$400</strong> a month on 10,000 Mcf."
      },
      {
        short: "Point of sale",
        state: "No costs come out",
        left: "99.7%",
        on: 3,
        base: "$3.00",
        roy: "$0.60",
        costs: "$0.00",
        delta: "\u25B2 the full market value, nothing deducted",
        text:
          "The flag sits where the gas is actually sold. Your royalty is figured on the whole <strong>$3.00</strong> the operator receives, and no post-production cost touches it. Getting here takes deliberate wording: gross proceeds at the point of sale, plus an add-back for anything the purchaser nets out."
      }
    ];

    const update = () => {
      const i = Number(slider.value),
        d = STOPS[i];
      out.textContent = d.short;
      state.textContent = d.state;
      marker.style.left = d.left;
      baseEl.textContent = d.base;
      baseDelta.textContent = `per Mcf \u00B7 ${d.costs} of cost sits downstream`;
      royEl.textContent = d.roy;
      royDelta.textContent = d.delta;
      royDelta.className = `m-delta ${i === STOPS.length - 1 ? "up" : "down"}`;
      readout.innerHTML = d.text;
      segs.forEach((seg, k) => seg && seg.classList.toggle("off", k >= d.on));
    };

    slider.addEventListener("input", update);
    update();
  };

  /* ---------- CONCEPT 11 · SHUT-IN ROYALTY: CAPPED vs UNCAPPED ---------- */
  const initShutIn = () => {
    const slider = $("si-years");
    if (!slider) return;

    const ACRES = 160,
      BASE_RATE = 1,     // $/net acre/yr, base printed form
      NEG_RATE = 50,     // $/net acre/yr, negotiated
      CAP = 2,           // consecutive years the negotiated clause allows
      BONUS = 1000;      // $/net acre, illustrative re-lease bonus

    const out = $("si-out"),
      state = $("si-state"),
      baseNum = $("si-base-num"),
      negNum = $("si-neg-num"),
      baseDelta = $("si-base-delta"),
      negDelta = $("si-neg-delta"),
      readout = $("si-readout"),
      baseCells = [...document.querySelectorAll("#si-base-cells .yrcell")],
      negCells = [...document.querySelectorAll("#si-neg-cells .yrcell")];

    const money = (n) => "$" + n.toLocaleString("en-US");

    const update = () => {
      const y = Number(slider.value);
      const basePaid = ACRES * BASE_RATE * y;
      const negYears = Math.min(y, CAP);
      const negPaid = ACRES * NEG_RATE * negYears;
      const freed = y > CAP;

      out.textContent = y === 1 ? "1 year" : `${y} years`;
      state.textContent = freed ? "One lease alive, one ended" : "Both leases held";

      baseCells.forEach((c, i) => {
        const yr = i + 1;
        c.className = "yrcell" + (yr <= y ? " held" : " future");
      });
      negCells.forEach((c, i) => {
        const yr = i + 1;
        c.className = "yrcell" + (yr > y ? " future" : yr <= CAP ? " held" : " free");
      });

      baseNum.textContent = money(basePaid);
      baseDelta.textContent = `lease still held · year ${y}`;
      baseDelta.className = "m-delta warn";

      negNum.textContent = money(negPaid);
      if (freed) {
        negDelta.textContent = `\u25B2 lease ended at year ${CAP}, minerals back`;
        negDelta.className = "m-delta up";
      } else {
        negDelta.textContent = `lease held \u00B7 ${CAP - y} year${CAP - y === 1 ? "" : "s"} left on the cap`;
        negDelta.className = "m-delta";
      }

      const gap = money(basePaid * 1);
      if (!freed) {
        readout.innerHTML =
          `Both clauses are doing the same job so far: holding a completed well that has nowhere to sell. The only difference is the price. After ${y === 1 ? "one year" : y + " years"} the base form has paid you <strong>${gap}</strong>; the negotiated clause has paid <strong>${money(negPaid)}</strong> for exactly the same wait.`;
      } else {
        readout.innerHTML =
          `After ${y} years, the two leases have gone separate ways. The base-form lease is <strong>still alive</strong> on its original royalty, and has paid you <strong>${gap}</strong> in total, about <strong>${money(ACRES * BASE_RATE)}</strong> a year to keep 160 acres off the market. The negotiated lease <strong>ended at year ${CAP}</strong>: it paid <strong>${money(negPaid)}</strong> while you waited, and then handed the minerals back. Re-leasing those 160 acres at $${BONUS.toLocaleString("en-US")} an acre would be a <strong>${money(ACRES * BONUS)}</strong> bonus, plus whatever royalty the market pays today instead of the one you agreed to years ago.`;
      }
    };

    slider.addEventListener("input", update);
    update();
  };

  /* ---------- CONCEPT 12 · HBP MONITORING: READ THE RECORD ---------- */
  /* ---------- SURFACE USE: THE ACCOMMODATION TEST (05) ---------- */
  const initAccommodation = () => {
    const back = $("ac-back");
    if (!back) return;

    const next = $("ac-next"),
      root = $("accom"),
      dots = [...root.querySelectorAll("[data-ac-dot]")],
      layers = [...root.querySelectorAll("[data-ac-show], [data-ac-ghost]")],
      tests = [...root.querySelectorAll("[data-ac-test]")],
      badge = $("ac-badge"),
      title = $("ac-title"),
      cap = $("ac-cap"),
      info = root.querySelector(".ac-info");

    const STEPS = [
      {
        t: "The plan",
        c: "The operator picks a well site in the middle of Bob's irrigated circle. By default it can: the dominant estate may use the surface as reasonably necessary, and choosing the location is part of that. If Bob wants it moved, the burden is on him to prove all three things below."
      },
      {
        t: "Test 1 \u00B7 an existing use is wrecked",
        c: "A pumping unit standing in the arm's path stops the pivot cold. Bob can no longer water his circle, so the use is substantially impaired. It also has to be a use Bob already has. A plan to put in irrigation next year wouldn't count."
      },
      {
        t: "Test 2 \u00B7 Bob can't reasonably work around it",
        c: "Could Bob keep farming some other way? In the 1971 case this example is drawn from, witnesses said farm labor was too scarce to move pipe by hand, and a reversible sprinkler had to be watched day and night. Neither was a realistic replacement, so the owner had no reasonable alternative. This is where most surface owners lose. The alternative only has to exist on the tract the owner actually owns, and an alternative that is merely more expensive or less convenient still counts as reasonable."
      },
      {
        t: "Test 3 \u00B7 the operator has an ordinary alternative",
        c: "A center pivot never reaches the corners of a square field. The operator can drill from a corner pad, and with a horizontal well the lateral can still run under the whole tract. That's a reasonable, customary method the industry already uses, so all three tests are met and the operator has to use it. The pivot makes its full circle again."
      }
    ];

    let verdict = null;
    let i = 0;
    const render = () => {
      const s = STEPS[i];
      badge.textContent = `Step ${i + 1} of ${STEPS.length}`;
      title.textContent = s.t;
      cap.textContent = s.c;
      layers.forEach((el) => {
        const show = el.dataset.acShow ? el.dataset.acShow.split(",").map(Number) : null;
        const ghost = el.dataset.acGhost ? el.dataset.acGhost.split(",").map(Number) : [];
        let o = show ? (show.includes(i) ? 1 : 0) : 1;
        if (ghost.includes(i)) o = 0.28;
        el.style.opacity = o;
      });
      tests.forEach((li, k) => {
        const done = k < i;
        li.classList.toggle("yes", done);
        li.classList.toggle("cur", k === i - 1);
        li.querySelector("[data-ac-v]").textContent = done ? "Yes" : "?";
      });
      if (i === STEPS.length - 1) {
        if (!verdict) {
          verdict = document.createElement("span");
          verdict.className = "ac-verdict";
          verdict.textContent = "All three met \u2192 the operator must accommodate";
          info.appendChild(verdict);
        }
      } else if (verdict) { verdict.remove(); verdict = null; }
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      back.disabled = i === 0;
      next.disabled = i === STEPS.length - 1;
    };

    back.addEventListener("click", () => { if (i > 0) { i--; render(); } });
    next.addEventListener("click", () => { if (i < STEPS.length - 1) { i++; render(); } });
    render();
  };

  /* ---------- SURFACE USE: REAL-CASE TOGGLE FIGURES (05) ---------- */
  const initAcFigures = () => {
    const FIGS = {
      "ac-merr": {
        shown: {
          t: "What he showed",
          c: "The fence around the well pad blocked his pens, the corral by the barn couldn't be expanded, and the equipment sat where cattle were loaded. All true. But it proved only that the well got in his way, made things less convenient, and would cost him money. That's not enough."
        },
        needed: {
          t: "What he had to show",
          c: "That he had no reasonable way to keep running cattle on the 40 acres he owned. He never explained why pens couldn't be built somewhere else on that tract, and he owned a portable squeeze chute. The other land he held on short-term leases didn't count either way: the court looked only at the tract he owned. Summary judgment for XTO was affirmed."
        }
      },
      "ac-coyote": {
        deed: {
          t: "What the deed settles",
          items: [
            "The City may drill water wells “at any time and location” to get at the water",
            "No City well within a quarter mile of an existing windmill",
            "$3 an acre a year for ground taken by housing, fenced enclosures and roads",
            "The City pays for damage to surface property",
            "Gates in outside fences, cattle guards on inside ones"
          ]
        },
        gap: {
          t: "What it leaves open",
          items: [
            "Whether the City may drill wherever it likes, even where a less damaging site would reach the same water",
            "How much grass it may mow or blade for paths and roads",
            "Whether power lines go overhead or underground"
          ],
          verdict: "The deed is silent here → the accommodation doctrine applies"
        }
      }
    };

    Object.entries(FIGS).forEach(([id, states]) => {
      const root = $(id);
      if (!root) return;
      const btns = [...root.querySelectorAll("[data-fs-btn]")],
        layers = [...root.querySelectorAll("[data-fs]")],
        title = root.querySelector("[data-fs-title]"),
        cap = root.querySelector("[data-fs-cap]"),
        list = root.querySelector("[data-fs-list]");

      const show = (key) => {
        const st = states[key];
        btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.fsBtn === key)));
        layers.forEach((l) => { l.style.opacity = l.dataset.fs.split(" ").includes(key) ? 1 : 0; });
        title.textContent = st.t;
        if (cap) cap.textContent = st.c;
        if (list) {
          list.innerHTML = "";
          st.items.forEach((txt) => {
            const li = document.createElement("li");
            li.textContent = txt;
            list.appendChild(li);
          });
          if (st.verdict) {
            const li = document.createElement("li");
            li.className = "verdict";
            li.innerHTML = '<span class="ac-verdict"></span>';
            li.firstChild.textContent = st.verdict;
            list.appendChild(li);
          }
        }
      };
      btns.forEach((b) => b.addEventListener("click", () => show(b.dataset.fsBtn)));
      show(btns[0].dataset.fsBtn);
    });
  };

  const initHbpMonitor = () => {
    const back = $("hb-back");
    if (!back) return;

    const next = $("hb-next"),
      dots = [...document.querySelectorAll("#hbpmon [data-hb-dot]")],
      hl = $("hb-hl"),
      badge = $("hb-badge"),
      title = $("hb-title"),
      cap = $("hb-cap"),
      recN = $("hb-rec-n"),
      recD = $("hb-rec-d");

    /* x geometry matches the plotted chart: 58px + month * 6.817px */
    const X0 = 58, STEP = 6.8167;
    const win = (m0, m1) => ({ x: X0 + m0 * STEP, w: (m1 - m0) * STEP });

    const STEPS = [
      {
        span: win(0, 24),
        t: "2015\u20132016 \u00B7 a healthy well",
        c: "First production in January 2015 at about 4,200 barrels a month, declining steeply the way every unconventional well does. Nothing here needs watching yet, but this is the baseline you'll measure everything else against, and it's the moment to note who the operator is and exactly which lease the volumes are reported under.",
        rn: "Production report (PR)",
        rd: "Monthly volumes, filed by the operator, searchable by lease or by well. Also confirms which lease the Commission believes this well is producing from. It's worth checking against your own lease description."
      },
      {
        span: win(60, 84),
        t: "2020\u20132021 \u00B7 the line gets crossed",
        c: "Volumes drift down through the dashed line, the point where the well stops covering its own operating costs. This is where the question of production in paying quantities begins, and the test looks at a reasonable period. A few marginal months prove nothing, but two years of them on a well nobody is spending money on is a pattern.",
        rn: "Production report + your check stubs",
        rd: "Put the volumes beside what you were actually paid. Falling checks with steady volumes is a price story. Falling volumes with no workover activity is a decline story, and only a decline threatens the lease."
      },
      {
        span: win(84, 96),
        t: "2022 \u00B7 the zeros begin",
        c: "The last sale is February 2022. From March on, every month reports zero. Now the lease's own wording takes over: if there's an express cessation-of-production clause, its window (60 or 90 days) started running in March, and the only thing that stops the clock is resumed production or the commencement of drilling or reworking operations. If there's no such clause, the temporary cessation doctrine applies instead, and the operator has to show a sudden cause and a diligent effort to fix it. Neither one runs for years.",
        rn: "W-10 / G-10 well status report",
        rd: "The annual status test tells you what the operator itself called this well: producing, shut-in, or inactive. An \"inactive\" designation alongside no shut-in payment in your own bank records is the strongest single fact in the file."
      },
      {
        span: win(96, 108),
        t: "2023 \u00B7 the lease changes hands",
        c: "A P-4 is filed and the operator of record becomes a much smaller company. This doesn't affect whether the lease is alive, but it matters for what you do next. It tells you who to address a release request to, and whether that entity is in any position to plug the well or to argue about it. Old leases very often end up several transfers away from the company that drilled them.",
        rn: "P-4 certificate + P-5 organization report",
        rd: "The P-4 names the current operator. The P-5 says whether that operator is active and carrying the required financial assurance. A delinquent P-5 means they aren't legally permitted to operate the well at all."
      },
      {
        span: win(108, 120),
        t: "2024 \u00B7 the well is plugged",
        c: "A W-3 is filed and the wellbore is permanently plugged. If this was the only well on the lease and no new drilling permit was ever filed, the file is now complete, but check the date carefully. The plugging didn't end the lease. The lease ended, if it ended, back when production in paying quantities permanently stopped and no savings clause caught it. The W-3 is the proof that nobody was ever coming back for it.",
        rn: "W-3 plugging record + W-1 permit search",
        rd: "The W-3 confirms the well is gone. Searching for any W-1 drilling permit on the lease across the whole gap confirms the other half: that no operations were ever commenced to restart the clock."
      }
    ];

    let i = 0;
    const render = () => {
      const s = STEPS[i];
      hl.setAttribute("x", s.span.x.toFixed(1));
      hl.setAttribute("width", s.span.w.toFixed(1));
      badge.textContent = `Step ${i + 1} of ${STEPS.length}`;
      title.innerHTML = s.t;
      cap.textContent = s.c;
      recN.textContent = s.rn;
      recD.textContent = s.rd;
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      back.disabled = i === 0;
      next.disabled = i === STEPS.length - 1;
    };

    back.addEventListener("click", () => { if (i > 0) { i--; render(); } });
    next.addEventListener("click", () => { if (i < STEPS.length - 1) { i++; render(); } });
    render();
  };

  /* ---------- CONCEPT 13 · THE MONEY TRAIL: TWO STUBS ---------- */
  const initMoneyTrail = () => {
    const wrap = $("mt");
    if (!wrap) return;

    const state = $("mt-state"), readout = $("mt-readout");

    const MODES = {
      printed: {
        label: "Same well \u00B7 same month",
        reveal: false,
        text:
          "Read them as an owner would. Owner A\u2019s stub itemizes three charges and lands on <strong>$112.30</strong>. Owner B\u2019s stub shows a lower price, an empty deduction column, and lands on <strong>the same $112.30</strong>. Owner B looks like the one with the better lease, since nothing was taken out. Now switch the toggle."
      },
      upstream: {
        label: "The same $34.18, twice",
        reveal: true,
        text:
          "Both owners gave up <strong>$34.18</strong> this month. Owner A can see it, add it up, and question it line by line. For Owner B the midstream company kept <strong>$0.70 of every $3.00</strong> before the operator was paid anything, so the operator recorded a $2.30 price and truthfully reported no deductions. The stub is accurate, but it still cost Owner B the same amount. <strong>A blank deduction column doesn't prove nothing was deducted.</strong>"
      }
    };

    const setMode = (mode) => {
      const d = MODES[mode] || MODES.printed;
      wrap.querySelectorAll(".mtseg button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.mt === mode))
      );
      wrap.classList.toggle("reveal", d.reveal);
      state.textContent = d.label;
      readout.innerHTML = d.text;
    };

    wrap.querySelectorAll(".mtseg button").forEach((b) =>
      b.addEventListener("click", () => setMode(b.dataset.mt))
    );
    setMode("printed");
  };

  /* ---------- boot ---------- */
  initTabs();
  initNext();
  initStudio();
  initOwnership();
  initAccommodation();
  initAcFigures();
  initTimeline();
  initDilution();
  initAllocation();
  initPPC();
  initShutIn();
  initHbpMonitor();
  initMoneyTrail();
})();
