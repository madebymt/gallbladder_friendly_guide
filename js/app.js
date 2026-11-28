(function () {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const MEALS = window.MEAL_PLAN || [];
  const GROCERY = window.GROCERY_LIST || [];
  const BOOKS = window.BOOKS || [];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  /* ---------------- Language ---------------- */
  let lang = store.get("gb-lang", null) ||
    ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");

  const t = (obj) => (obj && (obj[lang] || obj.en)) || "";

  function setLang(l) {
    lang = l;
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
    $$("[data-set-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.setLang === l)));
    store.set("gb-lang", l);
    renderMeals();
    renderGrocery();
    renderBooks();
    renderHerbs();
    document.dispatchEvent(new CustomEvent("gb:lang", { detail: l }));
  }
  $$("[data-set-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.setLang)));

  /* ---------------- Consent gate ---------------- */
  const modal = $("#consentModal");
  const agreeCheck = $("#agreeCheck");
  const agreeBtn = $("#agreeBtn");

  function hasConsent() {
    const ts = store.get("gb-consent", 0);
    const days = CFG.consentDays || 30;
    return ts && (Date.now() - ts) < days * 864e5;
  }
  function lock() {
    document.body.classList.add("locked");
    modal.hidden = false;
    $("#gated").setAttribute("aria-hidden", "true");
    $("#gated").inert = true;
    agreeCheck.checked = false;
    agreeBtn.disabled = true;
    setTimeout(() => agreeCheck.focus(), 50);
  }
  function unlock() {
    document.body.classList.remove("locked");
    modal.hidden = true;
    $("#gated").removeAttribute("aria-hidden");
    $("#gated").inert = false;
  }
  agreeCheck.addEventListener("change", () => { agreeBtn.disabled = !agreeCheck.checked; });
  agreeBtn.addEventListener("click", () => {
    if (!agreeCheck.checked) return;
    store.set("gb-consent", Date.now());
    unlock();
  });
  $("#reviewConsent").addEventListener("click", lock);

  /* ---------------- Tabs / routing ---------------- */
  const TABS = ["home", "signs", "causes", "attack", "relief", "meals", "foods", "diary", "herbal", "books"];

  function showTab(id, opts = {}) {
    if (!TABS.includes(id)) id = "home";
    $$(".page").forEach(p => p.classList.toggle("active", p.id === "page-" + id));
    $$(".tab").forEach(b => {
      const on = b.dataset.tab === id;
      b.setAttribute("aria-selected", String(on));
      if (on && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    });
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
  $$(".tab").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { e.preventDefault(); showTab(go.dataset.go); }
    const sc = e.target.closest("[data-scroll]");
    if (sc) { const el = $(sc.dataset.scroll); if (el) el.scrollIntoView({ behavior: "smooth" }); }
  });
  window.addEventListener("hashchange", () => showTab(location.hash.slice(1), { keepScroll: false }));

  /* ---------------- Meal plan ---------------- */
  const MEAL_KEYS = [
    { k: "breakfast", icon: "m-breakfast", label: { en: "Breakfast", zh: "早餐" } },
    { k: "lunch", icon: "m-lunch", label: { en: "Lunch", zh: "午餐" } },
    { k: "dinner", icon: "m-dinner", label: { en: "Dinner", zh: "晚餐" } },
    { k: "snack", icon: "m-snack", label: { en: "Snack", zh: "加餐" } }
  ];
  let currentDay = 0;

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  function renderMeals() {
    const picker = $("#dayPicker");
    if (!picker) return;
    picker.innerHTML = MEALS.map((d, i) =>
      `<button type="button" data-day="${i}" aria-pressed="${i === currentDay}">${esc(t(d.day))}</button>`).join("");
    $$("button", picker).forEach(b => b.addEventListener("click", () => { currentDay = +b.dataset.day; renderMeals(); }));

    const d = MEALS[currentDay];
    $("#dayLabel").textContent = t(d.day);
    $("#dayTheme").textContent = t(d.theme);
    $("#mealList").innerHTML = MEAL_KEYS.map(m => `
      <div class="meal">
        <svg aria-hidden="true"><use href="#${m.icon}"/></svg>
        <div><div class="lbl">${esc(t(m.label))}</div><div class="txt">${esc(t(d.meals[m.k]))}</div></div>
      </div>`).join("");

    $("#weekTable").innerHTML =
      `<thead><tr><th></th>${MEAL_KEYS.map(m => `<th>${esc(t(m.label))}</th>`).join("")}</tr></thead>
       <tbody>${MEALS.map(day => `<tr><th>${esc(t(day.day))}<br><small style="font-weight:400">${esc(t(day.theme))}</small></th>${MEAL_KEYS.map(m => `<td>${esc(t(day.meals[m.k]))}</td>`).join("")}</tr>`).join("")}</tbody>`;
  }

  /* ---------------- Grocery list ---------------- */
  let checked = store.get("gb-grocery", {});
  const itemKey = (catId, i) => catId + ":" + i;

  function renderGrocery() {
    const grid = $("#groceryGrid");
    if (!grid) return;
    grid.innerHTML = GROCERY.map(cat => `
      <div class="g-cat" style="--c:${cat.color}">
        <h3>${esc(t(cat.name))} <small>${cat.items.length}</small></h3>
        ${cat.items.map((it, i) => {
          const k = itemKey(cat.id, i);
          return `<label class="g-item"><input type="checkbox" data-k="${k}" ${checked[k] ? "checked" : ""}><span class="n">${esc(t(it))}</span><span class="q">${esc(it.qty)}</span></label>`;
        }).join("")}
      </div>`).join("");
    $$("input[data-k]", grid).forEach(cb => cb.addEventListener("change", () => {
      if (cb.checked) checked[cb.dataset.k] = 1; else delete checked[cb.dataset.k];
      store.set("gb-grocery", checked);
    }));
  }

  $("#resetList").addEventListener("click", () => { checked = {}; store.set("gb-grocery", checked); renderGrocery(); toast(lang === "zh" ? "已清除勾选" : "Ticks cleared"); });

  function listItems(onlyUnchecked) {
    return GROCERY.map(cat => ({
      cat,
      items: cat.items
        .map((it, i) => ({ it, done: !!checked[itemKey(cat.id, i)] }))
        .filter(x => !onlyUnchecked || !x.done)
    })).filter(g => g.items.length);
  }

  $("#copyList").addEventListener("click", async () => {
    const title = lang === "zh" ? "胆囊友好 · 一周购物清单" : "Gallbladder-Friendly Weekly Grocery List";
    const text = [title, ""].concat(listItems($("#onlyUnchecked").checked).map(g =>
      t(g.cat.name) + "\n" + g.items.map(x => `${x.done ? "☑" : "☐"} ${t(x.it)} (${x.it.qty})`).join("\n")
    ).join("\n\n")).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      toast(lang === "zh" ? "已复制到剪贴板" : "Copied to clipboard");
    } catch (e) {
      toast(lang === "zh" ? "复制失败，请手动选择" : "Couldn't copy. Please select manually");
    }
  });

  // Draw a phone-friendly PNG shopping card with canvas
  $("#downloadCard").addEventListener("click", () => {
    const groups = listItems($("#onlyUnchecked").checked);
    const W = 1080, PAD = 64, COLW = (W - PAD * 2 - 40) / 2, LINE = 46, HEAD = 64;
    const font = (w, s) => `${w} ${s}px Inter, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`;
    const serif = (s) => `600 ${s}px Fraunces, "Noto Serif SC", "Songti SC", Georgia, serif`;

    // Balance two columns
    const cols = [[], []], hts = [0, 0];
    groups.forEach(g => {
      const h = HEAD + g.items.length * LINE + 30;
      const c = hts[0] <= hts[1] ? 0 : 1;
      cols[c].push(g); hts[c] += h;
    });
    const H = Math.max(900, 300 + Math.max(hts[0], hts[1]) + 140);

    const cv = document.createElement("canvas");
    const scale = 2;
    cv.width = W * scale; cv.height = H * scale;
    const ctx = cv.getContext("2d");
    ctx.scale(scale, scale);

    // Background
    ctx.fillStyle = "#F7F3EC"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#33503F"; roundRect(ctx, 24, 24, W - 48, 210, 32); ctx.fill();
    // Leaf decoration
    ctx.fillStyle = "rgba(220,231,218,.18)";
    ctx.beginPath(); ctx.ellipse(W - 140, 120, 110, 60, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#7A9E7E";
    ctx.beginPath(); ctx.ellipse(W - 150, 120, 46, 24, -0.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#DCE7DA"; ctx.font = font(700, 22);
    ctx.fillText(lang === "zh" ? "胆囊温和指南" : "GENTLE GALLBLADDER", PAD, 92);
    ctx.fillStyle = "#FFFFFF"; ctx.font = serif(50);
    ctx.fillText(lang === "zh" ? "一周购物清单" : "Weekly Shopping Card", PAD, 156);
    ctx.fillStyle = "#DCE7DA"; ctx.font = font(400, 22);
    ctx.fillText(lang === "zh" ? "低脂 · 高纤维 · 一人份 · 7天" : "Low-fat · High-fiber · 1 person · 7 days", PAD, 200);

    let y0 = 280;
    cols.forEach((col, ci) => {
      let y = y0;
      const x = PAD + ci * (COLW + 40);
      col.forEach(g => {
        const h = HEAD + g.items.length * LINE + 10;
        ctx.fillStyle = "#FFFDF9"; roundRect(ctx, x, y, COLW, h, 22); ctx.fill();
        ctx.fillStyle = g.cat.color; roundRect(ctx, x, y, COLW, 10, 5); ctx.fill();
        ctx.fillStyle = "#33503F"; ctx.font = font(700, 26);
        ctx.fillText(t(g.cat.name), x + 24, y + 50);
        let iy = y + HEAD + 26;
        g.items.forEach(({ it, done }) => {
          ctx.strokeStyle = g.cat.color; ctx.lineWidth = 2.5;
          roundRect(ctx, x + 24, iy - 20, 24, 24, 6); ctx.stroke();
          if (done) {
            ctx.beginPath(); ctx.moveTo(x + 29, iy - 8); ctx.lineTo(x + 35, iy - 2); ctx.lineTo(x + 44, iy - 15); ctx.stroke();
          }
          ctx.fillStyle = done ? "#9AA59D" : "#2C3A31"; ctx.font = font(500, 22);
          const name = fit(ctx, t(it), COLW - 200);
          ctx.fillText(name, x + 62, iy);
          ctx.fillStyle = "#8A968D"; ctx.font = font(400, 18);
          const q = it.qty;
          ctx.fillText(q, x + COLW - 24 - ctx.measureText(q).width, iy);
          iy += LINE;
        });
        y += h + 20;
      });
    });

    ctx.fillStyle = "#66756B"; ctx.font = font(400, 18);
    const foot = lang === "zh" ? "仅供个人学习参考，不构成医疗建议。如有症状请咨询专业医生。" : "For personal education only, not medical advice. Please consult a healthcare professional.";
    ctx.fillText(foot, PAD, H - 48);

    cv.toBlob(blob => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = lang === "zh" ? "胆囊友好购物清单.png" : "gallbladder-friendly-shopping-card.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast(lang === "zh" ? "购物卡已下载" : "Shopping card downloaded");
    }, "image/png");
  });

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function fit(ctx, s, max) {
    if (ctx.measureText(s).width <= max) return s;
    while (s.length > 1 && ctx.measureText(s + "…").width > max) s = s.slice(0, -1);
    return s + "…";
  }

  /* ---------------- Books ---------------- */
  function bookUrl(b) {
    const tag = CFG.amazonTag ? "&tag=" + encodeURIComponent(CFG.amazonTag) : "";
    return b.url || ("https://www.amazon.com/s?k=" + encodeURIComponent(b.query || b.title) + "&i=stripbooks" + tag);
  }
  function bookCard(b) {
    const L = (en, zh) => (lang === "zh" ? zh : en);
    const img = b.cover
      ? `<img src="${esc(/^\d+$/.test(b.cover) ? "images/covers/" + b.cover + ".jpg" : b.cover)}" alt="${esc(b.title)} cover" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.remove()">`
      : "";
    const tag = b.personal ? L("My personal pick", "我的私藏推荐") : t(b.tag);
    return `
      <article class="book${b.personal ? " personal" : ""}">
        <div class="cover${img ? " has-img" : ""}" style="--bc:${b.color}">
          ${img}
          <svg class="deco" viewBox="0 0 64 64" aria-hidden="true"><use href="#logo"/></svg>
          <div class="t">${esc(b.title)}<span class="a">${esc(b.author)}</span></div>
        </div>
        <div class="body">
          <span class="pill${b.personal ? " warm" : ""}" style="align-self:flex-start">${esc(tag)}</span>
          <h3>${esc(b.title)}</h3>
          <div class="by">${esc(b.author)}</div>
          <p>${esc(t(b.desc))}</p>
          <a class="btn sm" href="${esc(bookUrl(b))}" target="_blank" rel="sponsored noopener">${L("View on Amazon", "在亚马逊查看")}</a>
        </div>
      </article>`;
  }
  function renderBooks() {
    const grid = $("#booksGrid");
    if (!grid) return;
    const L = (en, zh) => (lang === "zh" ? zh : en);
    const mine = BOOKS.filter(b => b.personal), rest = BOOKS.filter(b => !b.personal);
    let html = "";
    if (mine.length) {
      html += `
        <div class="books-head"><h2>${L("Books from my own journey", "陪伴我康复之路的书")}</h2></div>
        <div class="callout danger" style="margin-top:0">
          <svg aria-hidden="true"><use href="#i-alert"/></svg>
          <div>
            <h3>${L("Please read before trying anything in these books", "尝试书中方法前请先阅读")}</h3>
            <p>${L("These books meant a lot to me on my own healing journey, and I share them as personal reading, not medical guidance. The liver and gallbladder flush they describe (large amounts of oil, Epsom salt and juice) has not been shown in medical studies to remove gallstones. In people who have stones, it can trigger an attack, a blocked bile duct or pancreatitis. <strong>Please don't try a flush without talking to your doctor first.</strong>",
              "这些书在我的康复之路上对我意义重大，我把它们作为个人阅读分享，而非医疗指导。书中介绍的肝胆排石法（大量食用油、泻盐和果汁）尚未在医学研究中被证实能排出胆结石。对于有结石的人，它可能诱发发作、胆管堵塞或胰腺炎。<strong>未经医生同意，请不要尝试排石。</strong>")}</p>
          </div>
        </div>
        <div class="books">${mine.map(bookCard).join("")}</div>`;
    }
    if (rest.length) {
      html += `
        <div class="books-head"><h2>${L("More trusted reading", "更多可靠读物")}</h2></div>
        <div class="books">${rest.map(bookCard).join("")}</div>`;
    }
    grid.innerHTML = html;
  }

  /* ---------------- Herbal ---------------- */
  const EVIDENCE = {
    traditional: { en: "Traditional use", zh: "传统用法" },
    limited: { en: "Limited evidence", zh: "证据有限" },
    some: { en: "Some evidence", zh: "有一定证据" }
  };
  const GB_LEVEL = {
    low: { en: "Lower gallbladder caution", zh: "胆囊注意：较低", cls: "" },
    medium: { en: "Moderate gallbladder caution", zh: "胆囊注意：中等", cls: "honey" },
    high: { en: "Higher gallbladder caution", zh: "胆囊注意：较高", cls: "warm" }
  };
  function renderHerbs() {
    const grid = $("#herbGrid");
    if (!grid) return;
    const H = window.HERBS || [];
    const L = (en, zh) => (lang === "zh" ? zh : en);
    grid.innerHTML = H.map(h => {
      const note = t(h.myNote);
      return `
      <article class="herb gb-${h.gb}">
        <div class="herb-head">
          <svg aria-hidden="true"><use href="#${h.icon}"/></svg>
          <div><h3>${esc(t(h.name))}</h3>
            <div class="badges"><span class="pill blue">${esc(t(EVIDENCE[h.evidence]))}</span><span class="pill ${GB_LEVEL[h.gb].cls}">${esc(t(GB_LEVEL[h.gb]))}</span></div>
          </div>
        </div>
        <h4>${L("Why people use it", "常见用途")}</h4>
        <p>${esc(t(h.use))}</p>
        <div class="gb-box"><strong>${L("Gallbladder note: ", "胆囊提示：")}</strong>${esc(t(h.gbNote))}</div>
        <h4>${L("Check with a professional first if", "以下情况请先咨询专业人士")}</h4>
        <ul class="clean warm">${h.check.map(c => `<li>${esc(t(c))}</li>`).join("")}</ul>
        ${note ? `<div class="my-note"><b>${L("My experience", "我的亲身经历")}</b>${esc(note)}</div>` : ""}
      </article>`;
    }).join("");
  }

  /* ---------------- Footer actions ---------------- */
  const coffee = $("#coffeeBtn");
  if (CFG.coffeeUrl) coffee.href = CFG.coffeeUrl; else coffee.hidden = true;

  $("#feedbackBtn").addEventListener("click", () => {
    if (CFG.feedbackUrl) { window.open(CFG.feedbackUrl, "_blank", "noopener"); return; }
    const subj = encodeURIComponent(lang === "zh" ? "胆囊指南反馈" : "Feedback: Gentle Gallbladder guide");
    location.href = "mailto:" + (CFG.feedbackEmail || "") + "?subject=" + subj;
  });

  $("#shareBtn").addEventListener("click", async () => {
    const data = { title: t(CFG.siteName) || document.title, url: location.href.split("#")[0] };
    if (navigator.share) { try { await navigator.share(data); } catch (e) { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(data.url); toast(lang === "zh" ? "链接已复制" : "Link copied"); }
    catch (e) { toast(data.url); }
  });

  /* ---------------- Misc ---------------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  const toTop = $("#toTop");
  window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 600; }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Scroll reveal ---------------- */
  const REVEAL = ".page-hero, .section-head, .card, .figure, .nav-card, .factor, .callout, .myth, .herb, .book, .g-cat, .fg-card, .swap, .compare .col, .meal, .week-table-wrap, .disclosure, .books-head";
  const SKIP = "#entryList, #insights, .modal, .site-footer";
  const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(items => items.forEach(it => {
        if (it.isIntersecting) { it.target.classList.add("in"); io.unobserve(it.target); }
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  function scanReveal() {
    $$(REVEAL, $("main")).forEach(el => {
      if (el.classList.contains("rv") || el.closest(SKIP)) return;
      // Don't animate something already inside an animating parent (avoids double fades)
      const parent = el.parentElement && el.parentElement.closest(REVEAL);
      if (parent && !parent.closest(SKIP)) return;
      el.classList.add("rv");
      if (!io) { el.classList.add("in"); return; }
      const sibs = Array.from(el.parentElement.children);
      el.style.setProperty("--i", Math.min(sibs.indexOf(el), 6));
      io.observe(el);
    });
  }
  let scanQueued = false;
  new MutationObserver(() => {
    if (scanQueued) return;
    scanQueued = true;
    requestAnimationFrame(() => { scanQueued = false; scanReveal(); });
  }).observe($("main"), { childList: true, subtree: true });

  /* ---------------- Interactive anatomy (Home) ---------------- */
  const anatomy = $("#anatomy");
  const organCards = $$(".organ-card");
  let pinned = null;
  function highlight(org) {
    if (!anatomy) return;
    if (org) anatomy.dataset.hl = org; else delete anatomy.dataset.hl;
    organCards.forEach(c => c.classList.toggle("hl", c.dataset.organ === org));
  }
  organCards.forEach(c => {
    c.addEventListener("mouseenter", () => highlight(c.dataset.organ));
    c.addEventListener("mouseleave", () => highlight(pinned));
    c.addEventListener("focus", () => highlight(c.dataset.organ));
    c.addEventListener("blur", () => highlight(pinned));
    c.addEventListener("click", () => {            // tap to pin on touch screens
      pinned = pinned === c.dataset.organ ? null : c.dataset.organ;
      highlight(pinned);
    });
  });
  if (anatomy) {
    // Hovering an organ in the diagram highlights its card too
    anatomy.addEventListener("mouseover", e => {
      const g = e.target.closest("[data-org]");
      const org = g && g.dataset.org;
      highlight(org && org !== "other" ? org : pinned);
    });
    anatomy.addEventListener("mouseleave", () => highlight(pinned));
  }

  window.GB = { getLang: () => lang, t, esc, toast, store };

  /* ---------------- Init ---------------- */
  setLang(lang);
  showTab(location.hash.slice(1) || "home", { keepScroll: true });
  if (hasConsent()) unlock(); else lock();
  scanReveal();
})();
