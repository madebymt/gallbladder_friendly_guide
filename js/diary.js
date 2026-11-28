/* ============================================================
   2-week food & symptom diary
   - entries saved to localStorage (this browser only)
   - "possible triggers" analysis
   - PDF export (blank printable diary + filled log) rendered on
     canvas, so Chinese text works without embedding fonts
   ============================================================ */
(function () {
  "use strict";
  const GB = window.GB;
  if (!GB || !document.getElementById("page-diary")) return;
  const { t, esc, toast, store } = GB;
  const lang = () => GB.getLang();
  const L = (en, zh) => (lang() === "zh" ? zh : en);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const KEY = "gb-diary";
  const DAYS = 14;
  const JSPDF_URL = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";

  const MEALS = [
    ["breakfast", "Breakfast", "早餐"], ["lunch", "Lunch", "午餐"], ["dinner", "Dinner", "晚餐"],
    ["snack", "Snack", "加餐"], ["drink", "Drink", "饮品"], ["supplement", "Supplement / herbal", "保健品 / 草本"]
  ];
  const TAGS = [
    ["fatty", "Fatty / fried", "油腻 / 油炸", "F"], ["dairy", "Dairy", "乳制品", "D"], ["caffeine", "Caffeine", "咖啡因", "C"],
    ["alcohol", "Alcohol", "酒精", "A"], ["spicy", "Spicy", "辛辣", "SP"], ["sweet", "Sweet / sugary", "甜食", "SW"],
    ["supplement", "Supplement / herbal", "保健品 / 草本", "S"], ["large", "Large portion", "分量大", "L"],
    ["late", "Late night", "深夜进食", "N"], ["empty", "Empty stomach", "空腹", "E"]
  ];
  const SYMS = [
    ["bloat", "Bloating", "腹胀", "BL"], ["nausea", "Nausea", "恶心", "NA"], ["pain", "Upper-right pain", "右上腹痛", "RP"],
    ["shoulder", "Shoulder / back pain", "右肩 / 背痛", "SH"], ["gas", "Burping / gas", "打嗝 / 胀气", "GA"],
    ["stool", "Loose stool", "稀便 / 腹泻", "LS"], ["heartburn", "Heartburn", "烧心", "HB"], ["headache", "Headache", "头痛", "HA"],
    ["vomit", "Vomiting", "呕吐", "VO"], ["tired", "Tired / foggy", "疲倦 / 昏沉", "TI"]
  ];
  const ONSETS = [
    ["", "—", "—"], ["lt30", "Under 30 min", "30 分钟内"], ["30-120", "30 min – 2 h", "30 分钟 – 2 小时"],
    ["2-6", "2 – 6 h", "2 – 6 小时"], ["later", "Later / next day", "更晚 / 次日"]
  ];
  const lab = (arr, k) => { const r = arr.find(a => a[0] === k); return r ? L(r[1], r[2]) : ""; };

  let entries = store.get(KEY, []);
  if (!Array.isArray(entries)) entries = [];
  let editingId = null;
  let formTags = new Set(), formSyms = new Set();

  const BACKUP_KEY = "gb-diary-backup";
  let persistAsked = false;
  function requestPersist() {
    // Ask the browser to keep this site's storage (reduces Safari/eviction risk)
    if (persistAsked) return;
    persistAsked = true;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* ignore */ }
  }
  const save = () => { store.set(KEY, entries); if (entries.length) requestPersist(); };
  const pad = n => String(n).padStart(2, "0");
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const sevColor = v => v >= 7 ? "#B5473A" : v >= 5 ? "#C9775A" : v >= 3 ? "#D9B65C" : "#7A9E7E";
  const reacted = e => (e.severity || 0) >= 3;
  const norm = s => s.trim().toLowerCase().replace(/\s+/g, " ");

  function fmtDate(iso, opts) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(lang() === "zh" ? "zh-CN" : "en-US", opts || { weekday: "short", month: "short", day: "numeric" });
  }
  function dayIndex(iso) {
    const dates = [...new Set(entries.map(e => e.date))].sort();
    if (!dates.length) return 0;
    const start = new Date(dates[0] + "T00:00");
    return Math.round((new Date(iso + "T00:00") - start) / 864e5);
  }

  /* ---------------- Form ---------------- */
  const form = $("#entryForm");
  const fSev = $("#fSev"), fSevOut = $("#fSevOut");

  function renderFormControls() {
    const keepMeal = $("#fMeal").value, keepOnset = $("#fOnset").value;
    $("#fMeal").innerHTML = MEALS.map(m => `<option value="${m[0]}">${esc(L(m[1], m[2]))}</option>`).join("");
    $("#fOnset").innerHTML = ONSETS.map(o => `<option value="${o[0]}">${esc(L(o[1], o[2]))}</option>`).join("");
    if (keepMeal) $("#fMeal").value = keepMeal;
    if (keepOnset) $("#fOnset").value = keepOnset;
    $("#fTags").innerHTML = TAGS.map(x => `<button type="button" class="chip" data-v="${x[0]}" aria-pressed="${formTags.has(x[0])}">${esc(L(x[1], x[2]))}</button>`).join("");
    $("#fSyms").innerHTML = SYMS.map(x => `<button type="button" class="chip" data-v="${x[0]}" aria-pressed="${formSyms.has(x[0])}">${esc(L(x[1], x[2]))}</button>`).join("");
    $("#fFood").placeholder = L("e.g. Sea moss drink, 1 cup", "例如：海苔藓饮品 1 杯");
    $("#fNotes").placeholder = L("e.g. drank it on an empty stomach", "例如：空腹饮用");
    const foods = [...new Set(entries.map(e => e.food))].slice(0, 60);
    $("#foodList").innerHTML = foods.map(f => `<option value="${esc(f)}">`).join("");
  }
  function toggleChip(set, e) {
    const b = e.target.closest(".chip"); if (!b) return;
    const v = b.dataset.v;
    if (set.has(v)) set.delete(v); else set.add(v);
    b.setAttribute("aria-pressed", String(set.has(v)));
  }
  $("#fTags").addEventListener("click", e => toggleChip(formTags, e));
  $("#fSyms").addEventListener("click", e => toggleChip(formSyms, e));
  function paintSev() {
    const v = +fSev.value; fSevOut.textContent = v;
    fSevOut.style.background = sevColor(v); fSevOut.style.color = "#fff";
  }
  fSev.addEventListener("input", paintSev);
  $("#fMeal").addEventListener("change", e => {
    if (e.target.value === "supplement" && !formTags.has("supplement")) { formTags.add("supplement"); renderFormControls(); }
  });

  function resetForm() {
    editingId = null; formTags = new Set(); formSyms = new Set();
    form.reset();
    $("#fMeal").value = "breakfast"; $("#fOnset").value = "";
    $("#fDate").value = todayStr(); $("#fTime").value = nowTime();
    fSev.value = 0; paintSev();
    renderFormControls();
    $("#cancelEdit").hidden = true;
    $("#formTitle").innerHTML = `<span>${esc(L("Add an entry", "添加记录"))}</span>`;
  }
  $("#cancelEdit").addEventListener("click", resetForm);

  form.addEventListener("submit", e => {
    e.preventDefault();
    const food = $("#fFood").value.trim();
    if (!food) { $("#fFood").focus(); return; }
    const data = {
      date: $("#fDate").value || todayStr(), time: $("#fTime").value, meal: $("#fMeal").value, food,
      tags: [...formTags], symptoms: [...formSyms], severity: +fSev.value, onset: $("#fOnset").value,
      notes: $("#fNotes").value.trim()
    };
    if (editingId) {
      const i = entries.findIndex(x => x.id === editingId);
      if (i >= 0) entries[i] = { ...entries[i], ...data };
      toast(L("Entry updated", "记录已更新"));
    } else {
      entries.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...data });
      toast(L("Entry saved", "记录已保存"));
    }
    save(); resetForm(); renderAll();
  });

  function startEdit(id) {
    const x = entries.find(e => e.id === id); if (!x) return;
    editingId = id; formTags = new Set(x.tags || []); formSyms = new Set(x.symptoms || []);
    renderFormControls();
    $("#fDate").value = x.date; $("#fTime").value = x.time || ""; $("#fMeal").value = x.meal;
    $("#fFood").value = x.food; fSev.value = x.severity || 0; paintSev();
    $("#fOnset").value = x.onset || ""; $("#fNotes").value = x.notes || "";
    $("#cancelEdit").hidden = false;
    $("#formTitle").innerHTML = `<span>${esc(L("Edit entry: add how you felt", "编辑记录：补充感受"))}</span>`;
    $("#diaryForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------------- Entry list ---------------- */
  function sorted() {
    return entries.slice().sort((a, b) => (b.date + (b.time || "")).localeCompare(a.date + (a.time || "")));
  }
  function renderList() {
    const box = $("#entryList");
    if (!entries.length) {
      box.innerHTML = `<div class="empty"><svg><use href="#s-diary"/></svg>${esc(L("No entries yet. Start with what you had today.", "还没有记录，从今天吃了什么开始吧。"))}</div>`;
      return;
    }
    const byDay = {};
    sorted().forEach(e => (byDay[e.date] = byDay[e.date] || []).push(e));
    box.innerHTML = Object.keys(byDay).map(d => {
      const list = byDay[d].slice().sort((a, b) => (a.time || "").localeCompare(b.time || ""));
      const worst = Math.max(0, ...list.map(e => e.severity || 0));
      return `<div class="day-group"><h4><span>${esc(L("Day", "第"))} ${dayIndex(d) + 1}${L("", " 天")} · ${esc(fmtDate(d))}</span><small>${esc(L("Worst", "最严重"))}: <span class="sev-badge" style="background:${sevColor(worst)}">${worst}</span></small></h4>
      ${list.map(e => `
        <div class="entry">
          <div class="tm">${esc(e.time || "—")}<small>${esc(lab(MEALS, e.meal))}</small></div>
          <div>
            <div class="food">${esc(e.food)}</div>
            <div class="meta">
              ${(e.tags || []).map(k => `<span class="pill">${esc(lab(TAGS, k))}</span>`).join("")}
              ${(e.symptoms || []).map(k => `<span class="pill warm">${esc(lab(SYMS, k))}</span>`).join("")}
              ${(e.severity || 0) > 0 ? `<span class="sev-badge" style="background:${sevColor(e.severity)}">${e.severity}/10</span>` : ""}
              ${e.onset ? `<span class="pill blue">${esc(lab(ONSETS, e.onset))}</span>` : ""}
            </div>
            ${e.notes ? `<div class="note">${esc(e.notes)}</div>` : ""}
          </div>
          <div class="acts">
            <button class="icon-btn" data-edit="${e.id}">${esc(L("Edit", "编辑"))}</button>
            <button class="icon-btn danger" data-del="${e.id}">${esc(L("Delete", "删除"))}</button>
          </div>
        </div>`).join("")}</div>`;
    }).join("");
  }
  // Two-click delete (no browser dialogs)
  function armOrRun(btn, run) {
    if (btn.classList.contains("armed")) { run(); return; }
    btn.classList.add("armed");
    const orig = btn.innerHTML;
    btn.textContent = L("Tap again to confirm", "再点一次确认");
    setTimeout(() => { if (btn.isConnected) { btn.classList.remove("armed"); btn.innerHTML = orig; } }, 3000);
  }
  $("#entryList").addEventListener("click", e => {
    const ed = e.target.closest("[data-edit]");
    if (ed) return startEdit(ed.dataset.edit);
    const del = e.target.closest("[data-del]");
    if (del) armOrRun(del, () => {
      entries = entries.filter(x => x.id !== del.dataset.del);
      if (editingId === del.dataset.del) resetForm();
      save(); renderAll(); toast(L("Entry deleted", "记录已删除"));
    });
  });
  $("#clearDiary").addEventListener("click", e => {
    if (!entries.length) return;
    armOrRun(e.currentTarget, () => { entries = []; save(); resetForm(); renderAll(); toast(L("Diary cleared", "日记已清空")); });
  });

  /* ---------------- Progress ---------------- */
  function renderProgress() {
    const dates = [...new Set(entries.map(e => e.date))].sort();
    const worstByIdx = {};
    entries.forEach(e => { const i = dayIndex(e.date); worstByIdx[i] = Math.max(worstByIdx[i] || 0, e.severity || 0); });
    const logged = Object.keys(worstByIdx).filter(i => i < DAYS).length;
    $("#progressDots").innerHTML = Array.from({ length: DAYS }, (_, i) => {
      const has = i in worstByIdx;
      const cls = has ? (worstByIdx[i] >= 5 ? "bad" : "done") : "";
      return `<span class="${cls}" title="${esc(L("Day", "第") + " " + (i + 1))}">${i + 1}</span>`;
    }).join("");
    $("#diaryProgressText").innerHTML = dates.length
      ? esc(L(`Started ${fmtDate(dates[0])} · ${logged} of ${DAYS} days logged`, `开始于 ${fmtDate(dates[0])} · 已记录 ${logged}/${DAYS} 天`))
      : esc(L("Your 14 days start with your first entry.", "第一条记录就是 14 天的开始。"));
  }

  /* ---------------- Insights ---------------- */
  function computeInsights() {
    const foods = {}, tags = {};
    entries.forEach(e => {
      const k = norm(e.food);
      const f = foods[k] = foods[k] || { label: e.food, n: 0, r: 0 };
      f.n++; if (reacted(e)) f.r++;
      (e.tags || []).forEach(tg => { const x = tags[tg] = tags[tg] || { label: lab(TAGS, tg), n: 0, r: 0 }; x.n++; if (reacted(e)) x.r++; });
    });
    const rank = o => Object.values(o).filter(x => x.r > 0).sort((a, b) => (b.r / b.n) - (a.r / a.n) || b.r - a.r).slice(0, 8);
    return { foods: rank(foods), tags: rank(tags) };
  }
  function renderInsights() {
    const box = $("#insights");
    const { foods, tags } = computeInsights();
    if (!foods.length && !tags.length) {
      box.innerHTML = `<div class="empty">${esc(L("Patterns will appear here once you log how you felt after eating.", "记录饭后感受后，这里会显示规律。"))}</div>`;
      return;
    }
    const row = x => `<div class="insight"><span>${esc(x.label)}</span><div class="bar"><i style="width:${Math.round(x.r / x.n * 100)}%"></i></div><span class="n">${x.r}/${x.n}</span></div>`;
    box.innerHTML =
      (foods.length ? `<h4 style="margin-top:6px">${esc(L("Foods & drinks", "食物与饮品"))}</h4>${foods.map(row).join("")}` : "") +
      (tags.length ? `<h4 style="margin-top:16px">${esc(L("Tags", "标签"))}</h4>${tags.map(row).join("")}` : "");
  }

  /* ---------------- Backup / restore ---------------- */
  function renderLastBackup() {
    const ts = store.get(BACKUP_KEY, 0);
    const el = $("#lastBackup"); if (!el) return;
    if (ts) {
      const d = new Date(ts).toLocaleDateString(lang() === "zh" ? "zh-CN" : "en-US", { month: "short", day: "numeric", year: "numeric" });
      const days = Math.floor((Date.now() - ts) / 864e5);
      el.textContent = L(`Last backup: ${d}`, `上次备份：${d}`) + (days >= 3 && entries.length ? L(` · ${days} days ago. Time for a new one?`, ` · 已过 ${days} 天，该备份了`) : "");
    } else {
      el.textContent = entries.length ? L("No backup yet.", "尚未备份。") : "";
    }
  }

  $("#backupBtn").addEventListener("click", () => {
    if (!entries.length) { toast(L("Nothing to back up yet", "还没有可备份的记录")); return; }
    const payload = { app: "gentle-gallbladder-diary", version: 1, exported: new Date().toISOString(), entries };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `gallbladder-diary-backup-${todayStr()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    store.set(BACKUP_KEY, Date.now());
    renderLastBackup();
    toast(L("Backup downloaded. Keep the file somewhere safe.", "备份已下载，请妥善保存文件"));
  });

  $("#restoreBtn").addEventListener("click", () => $("#restoreFile").click());
  $("#restoreFile").addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const list = Array.isArray(data) ? data : data && data.entries;
        if (!Array.isArray(list)) throw new Error("bad");
        const valid = list.filter(x => x && typeof x.food === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x.date || ""));
        if (!valid.length) throw new Error("empty");
        // Merge: keep existing entries, add or replace by id
        const byId = new Map(entries.map(x => [x.id, x]));
        let added = 0;
        valid.forEach(x => {
          const id = x.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
          if (!byId.has(id)) added++;
          byId.set(id, {
            id, date: x.date, time: String(x.time || ""), meal: String(x.meal || "snack"), food: x.food.slice(0, 120),
            tags: Array.isArray(x.tags) ? x.tags.map(String) : [], symptoms: Array.isArray(x.symptoms) ? x.symptoms.map(String) : [],
            severity: Math.max(0, Math.min(10, +x.severity || 0)), onset: String(x.onset || ""), notes: String(x.notes || "").slice(0, 200)
          });
        });
        entries = [...byId.values()];
        save(); renderAll();
        toast(L(`Restored: ${added} new ${added === 1 ? "entry" : "entries"} added`, `已恢复：新增 ${added} 条记录`));
      } catch (err) {
        toast(L("That file doesn't look like a diary backup", "该文件不是有效的日记备份"));
      }
    };
    reader.readAsText(file);
  });

  function renderAll() { renderProgress(); renderList(); renderInsights(); renderFormControls(); renderLastBackup(); }

  /* ============================================================
     PDF
     ============================================================ */
  const PAPER = {
    letter: { w: 1275, h: 1650, fmt: "letter" },
    a4: { w: 1240, h: 1754, fmt: "a4" }
  };
  const C = { forest: "#33503F", sage: "#7A9E7E", sageSoft: "#DCE7DA", sand: "#EDE5D8", line: "#D9CFC0", ink: "#2C3A31", muted: "#6B776F", terra: "#C9775A", terraSoft: "#F3DDD2", danger: "#B5473A" };
  const FF = `Inter, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`;
  const FS = `Fraunces, "Noto Serif SC", "Songti SC", Georgia, serif`;
  const font = (w, s) => `${w} ${s}px ${FF}`;
  const serif = s => `600 ${s}px ${FS}`;
  const M = 80;

  function rr(x, a, b, w, h, r) {
    x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
    x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
  }
  function wrap(x, text, maxW) {
    const tokens = String(text).match(/[⺀-鿿＀-￯]|[^\s⺀-鿿＀-￯]+|\s+/g) || [];
    const lines = []; let cur = "";
    tokens.forEach(tok => {
      const test = cur + tok;
      if (x.measureText(test).width <= maxW || !cur.trim()) { cur = test; }
      else { lines.push(cur.trim()); cur = tok.trim() ? tok : ""; }
    });
    if (cur.trim()) lines.push(cur.trim());
    // hard-split very long single tokens
    return lines.flatMap(l => {
      if (x.measureText(l).width <= maxW) return [l];
      const out = []; let c = "";
      for (const ch of l) { if (x.measureText(c + ch).width > maxW) { out.push(c); c = ch; } else c += ch; }
      if (c) out.push(c); return out;
    });
  }
  function newPage(P) {
    const c = document.createElement("canvas"); c.width = P.w; c.height = P.h;
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, P.w, P.h);
    x.textBaseline = "alphabetic";
    return { c, x };
  }
  function chrome(pg, P, n, total, title) {
    const x = pg.x;
    x.fillStyle = C.sage; x.font = font(700, 18);
    x.fillText(L("GENTLE GALLBLADDER", "胆囊温和指南") + "  ·  " + title, M, 52);
    x.textAlign = "right"; x.fillStyle = C.muted; x.font = font(500, 18);
    x.fillText(L(`Page ${n} of ${total}`, `第 ${n} / ${total} 页`), P.w - M, 52); x.textAlign = "left";
    x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(M, 66); x.lineTo(P.w - M, 66); x.stroke();
    x.fillStyle = C.muted; x.font = font(400, 15);
    x.fillText(L("For personal education only, not medical advice. Seek professional help for any symptoms.", "仅供个人学习参考，不构成医疗建议。如有症状请寻求专业帮助。"), M, P.h - 40);
  }
  function checkbox(x, a, b, s) { x.strokeStyle = C.ink; x.lineWidth = 2; rr(x, a, b, s, s, 4); x.stroke(); }
  function writeLine(x, a, b, w) { x.strokeStyle = C.line; x.lineWidth = 2; x.beginPath(); x.moveTo(a, b); x.lineTo(a + w, b); x.stroke(); }

  /* ---- Blank diary pages ---- */
  function coverPage(P, n, total) {
    const pg = newPage(P), x = pg.x, W = P.w - 2 * M;
    chrome(pg, P, n, total, L("2-Week Food & Symptom Diary", "两周饮食与症状日记"));
    x.fillStyle = C.forest; rr(x, M, 100, W, 230, 28); x.fill();
    x.fillStyle = "rgba(220,231,218,.2)"; x.beginPath(); x.ellipse(P.w - M - 130, 215, 120, 70, -0.5, 0, 7); x.fill();
    x.fillStyle = C.sage; x.beginPath(); x.ellipse(P.w - M - 140, 215, 52, 28, -0.5, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.font = serif(60);
    x.fillText(L("2-Week Food &", "两周饮食与"), M + 44, 192);
    x.fillText(L("Symptom Diary", "症状日记"), M + 44, 262);
    x.fillStyle = C.sageSoft; x.font = font(400, 22);
    x.fillText(L("Find your personal triggers, one meal at a time.", "一餐一餐，找出属于你的诱因。"), M + 44, 304);

    let y = 400;
    x.font = font(600, 22); x.fillStyle = C.ink;
    [[L("Name", "姓名"), 0], [L("Start date", "开始日期"), W / 2 + 10]].forEach(([s, dx]) => {
      x.fillText(s, M + dx, y); writeLine(x, M + dx + x.measureText(s).width + 14, y + 4, W / 2 - 40 - x.measureText(s).width);
    });
    y += 56;
    const s3 = L("My doctor / clinic", "我的医生 / 诊所");
    x.fillText(s3, M, y); writeLine(x, M + x.measureText(s3).width + 14, y + 4, W - x.measureText(s3).width - 14);

    y += 80;
    x.fillStyle = C.forest; x.font = serif(32); x.fillText(L("How to use", "使用方法"), M, y); y += 22;
    const steps = [
      L("Write down everything you eat and drink, including sauces, supplements, herbal teas and smoothies.", "记下所有吃喝的东西，包括酱料、补充剂、草本茶和奶昔。"),
      L("Add the amount and how it was cooked (fried, steamed, raw…).", "写下分量和烹饪方式（油炸、清蒸、生食……）。"),
      L("Use the tag letters and symptom codes below to save time.", "使用下方的标签字母和症状代码，节省时间。"),
      L("Rate your worst discomfort from 0 to 10 and note how long after eating it started.", "用 0–10 给最严重的不适打分，并记录饭后多久开始。"),
      L("Change only one thing at a time, so you know what made the difference.", "每次只改变一样东西，才能知道是什么起了作用。"),
      L("After 14 days, fill in the review page and bring this diary to your doctor.", "14 天后填写回顾页，并把日记带给医生。")
    ];
    x.font = font(400, 21);
    steps.forEach((s, i) => {
      y += 40;
      x.fillStyle = C.forest; x.beginPath(); x.arc(M + 16, y - 7, 15, 0, 7); x.fill();
      x.fillStyle = "#fff"; x.font = font(700, 16); x.textAlign = "center"; x.fillText(i + 1, M + 16, y - 1); x.textAlign = "left";
      x.fillStyle = C.ink; x.font = font(400, 21);
      const lines = wrap(x, s, W - 50);
      lines.forEach((ln, j) => x.fillText(ln, M + 46, y + j * 28));
      y += (lines.length - 1) * 28;
    });

    // Keys
    y += 70;
    const keyBox = (title, items, bx, bw, color) => {
      x.fillStyle = color; rr(x, bx, y, bw, 60 + Math.ceil(items.length / 2) * 38, 18); x.fill();
      x.fillStyle = C.forest; x.font = font(700, 20); x.fillText(title, bx + 22, y + 38);
      items.forEach((it, i) => {
        const cx = bx + 22 + (i % 2) * (bw / 2 - 10), cy = y + 76 + Math.floor(i / 2) * 38;
        x.fillStyle = "#fff"; rr(x, cx, cy - 22, 46, 28, 6); x.fill();
        x.fillStyle = C.forest; x.font = font(700, 15); x.textAlign = "center"; x.fillText(it[3], cx + 23, cy - 2); x.textAlign = "left";
        x.fillStyle = C.ink; x.font = font(400, 17); x.fillText(L(it[1], it[2]), cx + 56, cy - 2);
      });
      return 60 + Math.ceil(items.length / 2) * 38;
    };
    const half = (W - 24) / 2;
    const h1 = keyBox(L("Tag letters", "标签字母"), TAGS, M, half, C.sageSoft);
    const h2 = keyBox(L("Symptom codes", "症状代码"), SYMS, M + half + 24, half, C.terraSoft);
    y += Math.max(h1, h2) + 50;

    // Severity scale
    x.fillStyle = C.forest; x.font = font(700, 20); x.fillText(L("Discomfort scale", "不适程度"), M, y); y += 18;
    const cw = W / 11;
    for (let i = 0; i <= 10; i++) {
      x.fillStyle = sevColor(i); rr(x, M + i * cw + 3, y, cw - 6, 44, 8); x.fill();
      x.fillStyle = "#fff"; x.font = font(700, 20); x.textAlign = "center"; x.fillText(i, M + i * cw + cw / 2, y + 30);
    }
    x.fillStyle = C.muted; x.font = font(500, 16);
    [[0, L("none", "无")], [2, L("mild", "轻微")], [5, L("moderate", "中等")], [8.5, L("severe", "严重")]].forEach(([i, s]) => x.fillText(s, M + i * cw + cw / 2, y + 70));
    x.textAlign = "left";

    // Emergency
    y += 110;
    if (y + 110 < P.h - 70) {
      x.fillStyle = "#F6E1DD"; rr(x, M, y, W, 100, 16); x.fill();
      x.fillStyle = C.danger; x.font = font(700, 19);
      x.fillText(L("Seek urgent care for:", "出现以下情况请立即就医："), M + 22, y + 34);
      x.font = font(400, 17); x.fillStyle = C.ink;
      wrap(x, L("pain over 4–6 hours · fever or chills · yellow skin or eyes · dark urine or pale stools · chest pain or trouble breathing", "疼痛超过 4–6 小时 · 发烧或寒战 · 皮肤或眼白发黄 · 尿色深或大便颜色浅 · 胸痛或呼吸困难"), W - 44)
        .forEach((ln, j) => x.fillText(ln, M + 22, y + 62 + j * 24));
    }
    return pg.c;
  }

  function dayBlock(x, P, y, dayNum, h) {
    const W = P.w - 2 * M;
    // header strip
    x.fillStyle = C.sageSoft; rr(x, M, y, W, 58, 14); x.fill();
    x.fillStyle = C.forest; x.beginPath(); x.arc(M + 34, y + 29, 22, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.font = font(700, 20); x.textAlign = "center"; x.fillText(dayNum, M + 34, y + 36); x.textAlign = "left";
    x.fillStyle = C.forest; x.font = font(700, 20);
    let hx = M + 70;
    const field = (label, w, unit) => {
      x.font = font(700, 20); x.fillText(label, hx, y + 36);
      const lw = x.measureText(label).width; writeLine(x, hx + lw + 8, y + 40, w); hx += lw + w + 14;
      if (unit) { x.font = font(400, 16); x.fillText(unit, hx, y + 36); hx += x.measureText(unit).width; }
      hx += 22; x.font = font(700, 20);
    };
    field(L("Date", "日期"), 130);
    field(L("Sleep", "睡眠"), 44, L("h", "小时"));
    field(L("Water", "饮水"), 44, L("cups", "杯"));
    x.fillText(L("Stress", "压力"), hx, y + 36); hx += x.measureText(L("Stress", "压力")).width + 12;
    for (let i = 1; i <= 5; i++) {
      x.strokeStyle = C.forest; x.lineWidth = 2; x.beginPath(); x.arc(hx + 14, y + 30, 13, 0, 7); x.stroke();
      x.font = font(600, 14); x.textAlign = "center"; x.fillText(i, hx + 14, y + 35); x.textAlign = "left"; hx += 32;
    }

    // table
    const cols = [
      [L("Time", "时间"), 100], [L("Food & drink · amount · how cooked", "食物与饮品 · 分量 · 做法"), 0],
      [L("Tags", "标签"), 120], [L("Symptoms", "症状"), 170], [L("0–10", "0–10"), 84], [L("Started after", "多久后"), 130]
    ];
    const fixed = cols.reduce((s, c) => s + c[1], 0);
    cols[1][1] = W - fixed;
    let ty = y + 74;
    const rows = 7, rowH = Math.min(58, Math.floor((h - 74 - 44 - 130) / rows));
    x.fillStyle = C.forest; rr(x, M, ty, W, 40, 8); x.fill();
    let cx = M;
    x.fillStyle = "#fff"; x.font = font(700, 16);
    cols.forEach(c => { x.fillText(c[0], cx + 12, ty + 26); cx += c[1]; });
    ty += 40;
    for (let r = 0; r < rows; r++) {
      if (r % 2) { x.fillStyle = "#FAF7F1"; x.fillRect(M, ty + r * rowH, W, rowH); }
      writeLine(x, M, ty + (r + 1) * rowH, W);
    }
    cx = M;
    x.strokeStyle = C.line; x.lineWidth = 1.5;
    cols.slice(0, -1).forEach(c => { cx += c[1]; x.beginPath(); x.moveTo(cx, ty); x.lineTo(cx, ty + rows * rowH); x.stroke(); });
    ty += rows * rowH + 34;

    // symptom checkboxes
    x.fillStyle = C.forest; x.font = font(700, 17);
    const lbl = L("Today I had:", "今天出现：");
    x.fillText(lbl, M, ty);
    let bx = M + x.measureText(lbl).width + 16, by = ty;
    x.font = font(400, 16);
    SYMS.concat([["none", "None", "无不适", ""]]).forEach(s => {
      const txt = L(s[1], s[2]); const w = 24 + x.measureText(txt).width + 22;
      if (bx + w > M + W) { bx = M; by += 32; }
      checkbox(x, bx, by - 16, 18); x.fillStyle = C.ink; x.fillText(txt, bx + 26, by); bx += w;
    });
    by += 40;
    x.fillStyle = C.forest; x.font = font(700, 17); x.fillText(L("Notes", "备注"), M, by);
    writeLine(x, M + 60, by + 4, W - 60);
    writeLine(x, M, by + 40, W);
  }

  function dayPage(P, n, total, d1) {
    const pg = newPage(P);
    chrome(pg, P, n, total, L("2-Week Food & Symptom Diary", "两周饮食与症状日记"));
    const top = 96, avail = P.h - top - 80, h = (avail - 40) / 2;
    dayBlock(pg.x, P, top, d1, h);
    dayBlock(pg.x, P, top + h + 40, d1 + 1, h);
    return pg.c;
  }

  function reviewPage(P, n, total) {
    const pg = newPage(P), x = pg.x, W = P.w - 2 * M;
    chrome(pg, P, n, total, L("2-Week Review", "两周回顾"));
    let y = 140;
    x.fillStyle = C.forest; x.font = serif(46); x.fillText(L("My 2-week review", "我的两周回顾"), M, y);
    y += 50;
    x.fillStyle = C.ink; x.font = font(600, 20); x.fillText(L("Worst discomfort each day (0–10)", "每天最严重不适（0–10）"), M, y);
    y += 20;
    const bw = (W - 6 * 14) / 7;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) {
      const bx = M + i * (bw + 14), by = y + r * 104;
      x.strokeStyle = C.line; x.lineWidth = 2; rr(x, bx, by, bw, 90, 12); x.stroke();
      x.fillStyle = C.muted; x.font = font(600, 15); x.fillText(L("Day ", "第 ") + (r * 7 + i + 1) + L("", " 天"), bx + 12, by + 26);
    }
    y += 240;
    x.fillStyle = C.forest; x.font = serif(30); x.fillText(L("Suspected triggers", "疑似诱因"), M, y); y += 18;
    const cols = [[L("Food / drink / habit", "食物 / 饮品 / 习惯"), 0], [L("Times eaten", "食用次数"), 150], [L("Times with symptoms", "出现症状次数"), 210], [L("What happened", "具体情况"), 300]];
    cols[0][1] = W - 660;
    x.fillStyle = C.terra; rr(x, M, y, W, 40, 8); x.fill();
    let cx = M; x.fillStyle = "#fff"; x.font = font(700, 16);
    cols.forEach(c => { x.fillText(c[0], cx + 12, y + 26); cx += c[1]; });
    y += 40;
    const rows = 7, rh = 50;
    for (let r = 0; r < rows; r++) writeLine(x, M, y + (r + 1) * rh, W);
    cx = M; x.strokeStyle = C.line; x.lineWidth = 1.5;
    cols.slice(0, -1).forEach(c => { cx += c[1]; x.beginPath(); x.moveTo(cx, y); x.lineTo(cx, y + rows * rh); x.stroke(); });
    y += rows * rh + 60;
    const linesBlock = (title, count, bx, bwid) => {
      let yy = y;
      x.fillStyle = C.forest; x.font = serif(26); x.fillText(title, bx, yy);
      for (let i = 0; i < count; i++) { yy += 46; writeLine(x, bx, yy, bwid); }
    };
    const half = (W - 40) / 2;
    linesBlock(L("Foods that felt fine", "吃了感觉还好的食物"), 5, M, half);
    linesBlock(L("Questions for my doctor", "想问医生的问题"), 5, M + half + 40, half);
    y += 5 * 46 + 70;
    if (y + 100 < P.h - 70) {
      x.fillStyle = C.sageSoft; rr(x, M, y, W, 96, 16); x.fill();
      x.fillStyle = C.forest; x.font = font(700, 19); x.fillText(L("Next step", "下一步"), M + 22, y + 34);
      x.font = font(400, 17); x.fillStyle = C.ink;
      wrap(x, L("Bring this diary to your appointment. Don't cut out whole food groups on your own; a doctor or dietitian can help you test triggers safely.", "把日记带去就诊。不要自行完全戒掉某类食物，医生或营养师可以帮你安全地验证诱因。"), W - 44)
        .forEach((ln, j) => x.fillText(ln, M + 22, y + 62 + j * 24));
    }
    return pg.c;
  }

  /* ---- Filled log pages ---- */
  function logPages(P) {
    const pages = [];
    const W = P.w - 2 * M;
    const title = L("My Food & Symptom Log", "我的饮食与症状记录");
    let pg = newPage(P), x = pg.x, y = 140;
    pages.push(pg);
    const dates = [...new Set(entries.map(e => e.date))].sort();
    x.fillStyle = C.forest; x.font = serif(46); x.fillText(title, M, y);
    y += 40; x.fillStyle = C.muted; x.font = font(400, 20);
    x.fillText(L(`${entries.length} entries · ${fmtDate(dates[0], { year: "numeric", month: "short", day: "numeric" })} – ${fmtDate(dates[dates.length - 1], { year: "numeric", month: "short", day: "numeric" })}`,
      `共 ${entries.length} 条 · ${fmtDate(dates[0], { year: "numeric", month: "short", day: "numeric" })} – ${fmtDate(dates[dates.length - 1], { year: "numeric", month: "short", day: "numeric" })}`), M, y);
    y += 50;

    // insights
    const { foods, tags } = computeInsights();
    if (foods.length || tags.length) {
      x.fillStyle = C.forest; x.font = serif(28); x.fillText(L("Possible triggers (discomfort 3+)", "可能的诱因（不适 3 分及以上）"), M, y); y += 16;
      foods.concat(tags).slice(0, 10).forEach(it => {
        y += 38;
        x.fillStyle = C.ink; x.font = font(500, 19); x.fillText(wrap(x, it.label, W - 420)[0], M, y);
        x.fillStyle = C.sand; rr(x, M + W - 380, y - 16, 280, 16, 8); x.fill();
        x.fillStyle = C.terra; rr(x, M + W - 380, y - 16, Math.max(16, 280 * it.r / it.n), 16, 8); x.fill();
        x.fillStyle = C.muted; x.font = font(600, 17); x.textAlign = "right"; x.fillText(`${it.r}/${it.n}`, M + W, y); x.textAlign = "left";
      });
      y += 34;
      x.fillStyle = C.muted; x.font = font(400, 15);
      x.fillText(L("A pattern isn't proof. Symptoms can come from the whole meal. Please discuss with your doctor.", "规律不等于定论，症状可能来自整餐，请与医生讨论。"), M, y);
      y += 50;
    }

    // table
    const cols = [[L("Date", "日期"), 150], [L("Time", "时间"), 80], [L("Food & drink", "食物与饮品"), 0], [L("Tags", "标签"), 190], [L("Symptoms", "症状"), 210], [L("0–10", "0–10"), 64], [L("After", "多久后"), 120]];
    cols[2][1] = W - cols.reduce((s, c) => s + c[1], 0);
    const header = () => {
      x.fillStyle = C.forest; rr(x, M, y, W, 38, 8); x.fill();
      let cx = M; x.fillStyle = "#fff"; x.font = font(700, 15);
      cols.forEach(c => { x.fillText(c[0], cx + 10, y + 25); cx += c[1]; });
      y += 38;
    };
    header();
    const list = entries.slice().sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")));
    list.forEach((e, idx) => {
      x.font = font(400, 15);
      const cells = [
        fmtDate(e.date), e.time || "—",
        e.food + (e.notes ? " (" + e.notes + ")" : ""),
        (e.tags || []).map(k => lab(TAGS, k)).join(", "),
        (e.symptoms || []).map(k => lab(SYMS, k)).join(", "),
        String(e.severity || 0), lab(ONSETS, e.onset)
      ];
      const wrapped = cells.map((c, i) => wrap(x, c, cols[i][1] - 20));
      const rh = Math.max(1, ...wrapped.map(w => w.length)) * 21 + 18;
      if (y + rh > P.h - 80) {
        pg = newPage(P); x = pg.x; pages.push(pg); y = 100; header(); x.font = font(400, 15);
      }
      if (idx % 2) { x.fillStyle = "#FAF7F1"; x.fillRect(M, y, W, rh); }
      let cx = M;
      wrapped.forEach((lines, i) => {
        if (i === 5) {
          const v = e.severity || 0;
          x.fillStyle = sevColor(v); rr(x, cx + 10, y + 8, 38, 24, 6); x.fill();
          x.fillStyle = "#fff"; x.font = font(700, 15); x.textAlign = "center"; x.fillText(v, cx + 29, y + 26); x.textAlign = "left"; x.font = font(400, 15);
        } else {
          x.fillStyle = i === 2 ? C.ink : C.muted;
          lines.forEach((ln, j) => x.fillText(ln, cx + 10, y + 26 + j * 21));
        }
        cx += cols[i][1];
      });
      y += rh;
      writeLine(x, M, y, W);
    });
    pages.forEach((p, i) => chrome(p, P, i + 1, pages.length, title));
    return pages.map(p => p.c);
  }

  /* ---- Build & save ---- */
  let jsPDFPromise = null;
  function loadJsPDF() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
    if (!jsPDFPromise) {
      jsPDFPromise = new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = JSPDF_URL; s.async = true;
        s.onload = () => (window.jspdf && window.jspdf.jsPDF) ? res(window.jspdf.jsPDF) : rej(new Error("jsPDF missing"));
        s.onerror = () => { jsPDFPromise = null; rej(new Error("load failed")); };
        document.head.appendChild(s);
      });
    }
    return jsPDFPromise;
  }

  async function buildPdf(canvases, P, filename, btn) {
    btn.disabled = true;
    const orig = btn.innerHTML;
    btn.textContent = L("Preparing PDF…", "正在生成 PDF…");
    try {
      const JsPDF = await loadJsPDF();
      const doc = new JsPDF({ unit: "pt", format: P.fmt, orientation: "portrait", compress: true });
      const pw = doc.internal.pageSize.getWidth(), ph = doc.internal.pageSize.getHeight();
      canvases.forEach((c, i) => {
        if (i) doc.addPage(P.fmt, "portrait");
        doc.addImage(c.toDataURL("image/jpeg", 0.9), "JPEG", 0, 0, pw, ph, undefined, "FAST");
      });
      doc.save(filename);
      toast(L("PDF downloaded", "PDF 已下载"));
    } catch (err) {
      toast(L("Couldn't create the PDF. Check your internet connection and try again.", "无法生成 PDF，请检查网络后重试。"));
    } finally {
      btn.disabled = false; btn.innerHTML = orig;
    }
  }

  GB.loadJsPDF = loadJsPDF;   // shared with the food guide

  async function fontsReady() { try { await document.fonts.ready; } catch (e) { /* ignore */ } }

  $("#pdfBlank").addEventListener("click", async e => {
    const btn = e.currentTarget;
    await fontsReady();
    const P = PAPER[$("#paperSize").value] || PAPER.letter;
    const total = 9;
    const pages = [coverPage(P, 1, total)];
    for (let i = 0; i < 7; i++) pages.push(dayPage(P, i + 2, total, i * 2 + 1));
    pages.push(reviewPage(P, total, total));
    buildPdf(pages, P, L("2-week-food-symptom-diary.pdf", "两周饮食症状日记.pdf"), btn);
  });

  $("#pdfMine").addEventListener("click", async e => {
    const btn = e.currentTarget;
    if (!entries.length) { toast(L("Add a few entries first", "请先添加几条记录")); return; }
    await fontsReady();
    const P = PAPER[$("#paperSize").value] || PAPER.letter;
    buildPdf(logPages(P), P, L("my-food-symptom-log.pdf", "我的饮食症状记录.pdf"), btn);
  });

  // Default paper size by locale
  if (/^en-(us|ca)|^es-(us|mx)/i.test(navigator.language || "")) $("#paperSize").value = "letter";
  else $("#paperSize").value = "a4";

  /* ---------------- Init ---------------- */
  document.addEventListener("gb:lang", () => {
    renderAll();
    if (!editingId) $("#formTitle").innerHTML = `<span>${esc(L("Add an entry", "添加记录"))}</span>`;
  });
  resetForm();
  renderAll();
  if (entries.length) requestPersist();
})();
