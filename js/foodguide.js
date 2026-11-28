/* ============================================================
   Food guide page + downloadable pocket card (PNG) and one-page PDF
   ============================================================ */
(function () {
  "use strict";
  const GB = window.GB;
  const FG = window.FOOD_GUIDE;
  if (!GB || !FG || !document.getElementById("page-foods")) return;
  const { t, esc, toast } = GB;
  const lang = () => GB.getLang();
  const L = (en, zh) => (lang() === "zh" ? zh : en);
  const $ = (s) => document.querySelector(s);

  /* ---------------- Page ---------------- */
  function groupCard(g, kind) {
    return `
      <article class="fg-card ${kind}">
        <div class="head"><svg aria-hidden="true"><use href="#${g.icon}"/></svg><h3>${esc(t(g.name))}</h3></div>
        <p class="why">${esc(t(g.why))}</p>
        <div class="fg-items">${g.items.map(i => `<span>${esc(t(i))}</span>`).join("")}</div>
      </article>`;
  }
  function render() {
    $("#fgAvoid").innerHTML = FG.avoid.map(g => groupCard(g, "avoid")).join("");
    $("#fgEnjoy").innerHTML = FG.enjoy.map(g => groupCard(g, "enjoy")).join("");
    $("#fgSwaps").innerHTML = FG.swaps.map(sw => `
      <div class="swap"><span class="from">${esc(t(sw.from))}</span><span class="arr" aria-hidden="true">→</span><span class="to">${esc(t(sw.to))}</span></div>`).join("");
  }

  /* ---------------- Canvas helpers ---------------- */
  const C = { forest: "#33503F", sage: "#7A9E7E", ink: "#2C3A31", muted: "#6B776F", terra: "#C9775A", terraInk: "#8A4830",
    avoidBg: "#FBEDE7", enjoyBg: "#EEF4EC", swapBg: "#F4EFE6", page: "#F7F3EC" };
  const FF = `Inter, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`;
  const FS = `Fraunces, "Noto Serif SC", "Songti SC", Georgia, serif`;
  const font = (w, s) => `${w} ${s}px ${FF}`;
  const serif = s => `600 ${s}px ${FS}`;

  function rr(x, a, b, w, h, r) {
    x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
    x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
  }
  function wrap(x, text, maxW) {
    const tokens = String(text).match(/[⺀-鿿＀-￯]|[^\s⺀-鿿＀-￯]+|\s+/g) || [];
    const lines = []; let cur = "";
    tokens.forEach(tok => {
      if (x.measureText(cur + tok).width <= maxW || !cur.trim()) cur += tok;
      else { lines.push(cur.trim()); cur = tok.trim() ? tok : ""; }
    });
    if (cur.trim()) lines.push(cur.trim());
    return lines;
  }

  // Rasterize the page's SVG icon symbols so the card can use them
  function loadIcons(ids) {
    const out = {};
    return Promise.all(ids.map(id => new Promise(res => {
      const sym = document.getElementById(id);
      if (!sym) return res();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sym.getAttribute("viewBox")}" width="160" height="160">${sym.innerHTML}</svg>`;
      const img = new Image();
      img.onload = () => { out[id] = img; res(); };
      img.onerror = () => res();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }))).then(() => out);
  }

  /* ---------------- Card renderer ----------------
     opts: { W, cols, scale, sz:{title, sub, group, item, icon, pad, gap} , icons } */
  function renderCard(o) {
    const { W, cols, scale, sz, icons } = o;
    const M = sz.pad;
    const cv = document.createElement("canvas");
    cv.width = W * scale; cv.height = 6000 * scale;
    const x = cv.getContext("2d");
    x.scale(scale, scale);
    x.fillStyle = C.page; x.fillRect(0, 0, W, 6000);
    let y = M;

    // Header
    const headH = sz.title * 2.9;
    x.fillStyle = C.forest; rr(x, M, y, W - 2 * M, headH, sz.title * 0.45); x.fill();
    x.fillStyle = "rgba(220,231,218,.18)"; x.beginPath(); x.ellipse(W - M - sz.title * 1.8, y + headH / 2, sz.title * 1.7, sz.title * 0.95, -0.5, 0, 7); x.fill();
    x.fillStyle = C.sage; x.beginPath(); x.ellipse(W - M - sz.title * 1.9, y + headH / 2, sz.title * 0.7, sz.title * 0.38, -0.5, 0, 7); x.fill();
    x.fillStyle = "#DCE7DA"; x.font = font(700, sz.sub * 0.85);
    x.fillText(L("GENTLE GALLBLADDER", "胆囊温和指南"), M + sz.pad * 0.6, y + sz.title * 0.85);
    // Title shrinks to fit inside the band (leaving room for the leaf decoration)
    const title = L("Gallbladder-Friendly Food Guide", "胆囊友好食物指南");
    const maxTW = W - 2 * M - sz.pad * 1.2 - sz.title * 1.6;
    let ts = sz.title;
    x.font = serif(ts);
    while (x.measureText(title).width > maxTW && ts > 20) { ts -= 2; x.font = serif(ts); }
    x.fillStyle = "#fff";
    x.fillText(title, M + sz.pad * 0.6, y + sz.title * 1.85);
    x.fillStyle = "#DCE7DA"; x.font = font(400, sz.sub);
    x.fillText(L("Limit the triggers · Enjoy the helpers · Swap smart", "少吃诱因 · 多吃好食物 · 聪明替换"), M + sz.pad * 0.6, y + sz.title * 2.5);
    y += headH + sz.gap;

    // Panel layout: groups with icon + title + wrapped items
    function panel(groups, kind, px, pw, draw, py) {
      const ip = sz.pad * 0.55;              // inner padding
      const iconS = sz.icon, ig = sz.icon * 0.28;
      const textW = pw - 2 * ip - iconS - ig;
      const lh = sz.item * 1.42;
      let h = ip;
      // panel title
      const titleH = sz.group * 1.9;
      if (draw) {
        x.fillStyle = kind === "avoid" ? C.terra : C.sage;
        rr(x, px + ip, py + h, sz.group * 1.4, sz.group * 1.4, sz.group * 0.7); x.fill();
        x.strokeStyle = "#fff"; x.lineWidth = sz.group * 0.16; x.lineCap = "round"; x.lineJoin = "round";
        const cx = px + ip + sz.group * 0.7, cy = py + h + sz.group * 0.7, r = sz.group * 0.3;
        x.beginPath();
        if (kind === "avoid") { x.moveTo(cx - r, cy - r); x.lineTo(cx + r, cy + r); x.moveTo(cx + r, cy - r); x.lineTo(cx - r, cy + r); }
        else { x.moveTo(cx - r, cy); x.lineTo(cx - r * 0.2, cy + r * 0.8); x.lineTo(cx + r, cy - r * 0.7); }
        x.stroke();
        x.fillStyle = kind === "avoid" ? C.terraInk : C.forest; x.font = font(800, sz.group * 1.05);
        x.fillText(kind === "avoid" ? L("LIMIT OR AVOID", "少吃或避免") : L("ENJOY MORE", "可以多吃"), px + ip + sz.group * 1.9, py + h + sz.group * 1.05);
      }
      h += titleH;
      groups.forEach(g => {
        x.font = font(400, sz.item);
        const lines = wrap(x, g.items.map(i => t(i)).join("  ·  "), textW);
        const blockH = Math.max(iconS, sz.group * 1.25 + lines.length * lh);
        if (draw) {
          if (icons && icons[g.icon]) x.drawImage(icons[g.icon], px + ip, py + h, iconS, iconS);
          x.fillStyle = kind === "avoid" ? C.terraInk : C.forest; x.font = font(700, sz.group);
          x.fillText(t(g.name), px + ip + iconS + ig, py + h + sz.group * 0.95);
          x.fillStyle = C.ink; x.font = font(400, sz.item);
          lines.forEach((ln, i) => x.fillText(ln, px + ip + iconS + ig, py + h + sz.group * 1.25 + lh * (i + 0.78)));
        }
        h += blockH + sz.gap * 0.55;
      });
      h += ip - sz.gap * 0.55;
      return h;
    }
    function drawPanel(groups, kind, px, pw, py, forceH) {
      const h = forceH || panel(groups, kind, px, pw, false, py);
      x.fillStyle = kind === "avoid" ? C.avoidBg : C.enjoyBg; rr(x, px, py, pw, h, sz.pad * 0.4); x.fill();
      panel(groups, kind, px, pw, true, py);
      return h;
    }

    const full = W - 2 * M;
    if (cols === 2) {
      const pw = (full - sz.gap) / 2;
      const h = Math.max(panel(FG.avoid, "avoid", M, pw, false, y), panel(FG.enjoy, "enjoy", M, pw, false, y));
      drawPanel(FG.avoid, "avoid", M, pw, y, h);
      drawPanel(FG.enjoy, "enjoy", M + pw + sz.gap, pw, y, h);
      y += h + sz.gap;
    } else {
      y += drawPanel(FG.avoid, "avoid", M, full, y) + sz.gap;
      y += drawPanel(FG.enjoy, "enjoy", M, full, y) + sz.gap;
    }

    // Swaps
    (function swaps() {
      const ip = sz.pad * 0.55, lh = sz.item * 1.38;
      const colN = cols === 2 ? 2 : 1, cg = sz.gap;
      const cw = (full - 2 * ip - (colN - 1) * cg) / colN;
      x.font = font(400, sz.item);
      const cells = FG.swaps.map(sw => {
        x.font = font(400, sz.item); const a = wrap(x, "✕  " + t(sw.from), cw);
        x.font = font(700, sz.item); const b = wrap(x, "→  " + t(sw.to), cw);
        return { a, b, h: (a.length + b.length) * lh };
      });
      const rows = [];
      for (let i = 0; i < cells.length; i += colN) rows.push(cells.slice(i, i + colN));
      const rowGap = sz.item * 0.7;
      const titleH = sz.group * 1.9;
      const h = ip + titleH + rows.reduce((s, r) => s + Math.max(...r.map(c => c.h)) + rowGap, 0) - rowGap + ip;
      x.fillStyle = C.swapBg; rr(x, M, y, full, h, sz.pad * 0.4); x.fill();
      x.fillStyle = C.forest; x.font = font(800, sz.group * 1.05);
      x.fillText(L("SMART SWAPS", "聪明替换"), M + ip, y + ip + sz.group * 1.05);
      let ry = y + ip + titleH;
      rows.forEach(r => {
        r.forEach((c, ci) => {
          const cx = M + ip + ci * (cw + cg);
          let ly = ry + lh * 0.78;
          x.font = font(400, sz.item); x.fillStyle = C.terraInk;
          c.a.forEach(ln => {
            x.fillText(ln, cx, ly);
            const w = x.measureText(ln).width, pre = x.measureText("✕  ").width;
            x.strokeStyle = "rgba(138,72,48,.45)"; x.lineWidth = Math.max(1, sz.item * 0.07);
            x.beginPath(); x.moveTo(cx + pre, ly - sz.item * 0.32); x.lineTo(cx + w, ly - sz.item * 0.32); x.stroke();
            ly += lh;
          });
          x.font = font(700, sz.item); x.fillStyle = C.forest;
          c.b.forEach(ln => { x.fillText(ln, cx, ly); ly += lh; });
        });
        ry += Math.max(...r.map(c => c.h)) + rowGap;
      });
      y += h + sz.gap;
    })();

    // Footer
    x.fillStyle = C.muted; x.font = font(400, sz.item * 0.78);
    wrap(x, L("Everyone's triggers are different, so track yours in a food diary. For personal education only, not medical advice. Seek urgent care for severe pain, fever or yellow skin.",
      "每个人的诱因不同，建议用饮食日记记录。仅供个人学习参考，不构成医疗建议。如出现剧痛、发烧或皮肤发黄，请立即就医。"), full)
      .forEach(ln => { y += sz.item * 1.15; x.fillText(ln, M, y); });
    y += M * 0.8;

    // Crop to content height
    const out = document.createElement("canvas");
    out.width = W * scale; out.height = Math.ceil(y * scale);
    out.getContext("2d").drawImage(cv, 0, 0);
    return out;
  }

  async function prepare() {
    try { await document.fonts.ready; } catch (e) { /* ignore */ }
    const ids = FG.avoid.concat(FG.enjoy).map(g => g.icon);
    try { return await loadIcons(ids); } catch (e) { return {}; }
  }

  // Some browsers refuse to export a canvas that contains SVG images; retry without icons
  function safeExport(make, exporter) {
    return make().then(cv => {
      try { return exporter(cv); }
      catch (err) { return make(true).then(exporter); }
    });
  }

  /* ---------------- PNG (phone) ---------------- */
  $("#fgPng").addEventListener("click", async e => {
    const btn = e.currentTarget; btn.disabled = true;
    const icons = await prepare();
    const sz = { title: 62, sub: 26, group: 30, item: 26, icon: 72, pad: 56, gap: 30 };
    const make = (noIcons) => Promise.resolve(renderCard({ W: 1080, cols: 1, scale: 1.5, sz, icons: noIcons ? null : icons }));
    safeExport(make, cv => new Promise((res, rej) => {
      cv.toBlob(blob => {
        if (!blob) return rej(new Error("no blob"));
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = L("gallbladder-food-guide-card.png", "胆囊友好食物指南.png");
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        toast(L("Pocket card saved. Add it to your phone's photos.", "口袋卡已下载，可保存到手机相册"));
        res();
      }, "image/png");
    })).catch(() => toast(L("Couldn't create the image", "图片生成失败"))).finally(() => { btn.disabled = false; });
  });

  /* ---------------- PDF (one page) ---------------- */
  const PAPER = { letter: { w: 1275, h: 1650, fmt: "letter" }, a4: { w: 1240, h: 1754, fmt: "a4" } };
  $("#fgPaper").value = /^en-(us|ca)|^es-(us|mx)/i.test(navigator.language || "") ? "letter" : "a4";

  $("#fgPdf").addEventListener("click", async e => {
    const btn = e.currentTarget; btn.disabled = true;
    const orig = btn.innerHTML; btn.textContent = L("Preparing PDF…", "正在生成 PDF…");
    try {
      if (!GB.loadJsPDF) throw new Error("no loader");
      const [icons, JsPDF] = await Promise.all([prepare(), GB.loadJsPDF()]);
      const P = PAPER[$("#fgPaper").value] || PAPER.letter;
      const sz = { title: 50, sub: 20, group: 22, item: 19, icon: 56, pad: 56, gap: 24 };
      const make = (noIcons) => {
        const card = renderCard({ W: P.w, cols: 2, scale: 2, sz, icons: noIcons ? null : icons });
        // Fit the card onto one page
        const page = document.createElement("canvas");
        page.width = P.w * 2; page.height = P.h * 2;
        const px = page.getContext("2d");
        px.fillStyle = C.page; px.fillRect(0, 0, page.width, page.height);
        const k = Math.min(1, page.height / card.height);
        px.drawImage(card, (page.width - card.width * k) / 2, 0, card.width * k, card.height * k);
        return Promise.resolve(page);
      };
      await safeExport(make, page => {
        const data = page.toDataURL("image/jpeg", 0.92);
        const doc = new JsPDF({ unit: "pt", format: P.fmt, orientation: "portrait", compress: true });
        doc.addImage(data, "JPEG", 0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), undefined, "FAST");
        doc.save(L("gallbladder-food-guide.pdf", "胆囊友好食物指南.pdf"));
      });
      toast(L("PDF downloaded", "PDF 已下载"));
    } catch (err) {
      toast(L("Couldn't create the PDF. Check your internet connection and try again.", "无法生成 PDF，请检查网络后重试。"));
    } finally {
      btn.disabled = false; btn.innerHTML = orig;
    }
  });

  document.addEventListener("gb:lang", render);
  render();
})();
