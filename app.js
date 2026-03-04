/* global TAROT_DECK */
(function () {
  const $ = (id) => document.getElementById(id);

  const elQuestion = $("input-question");
  const elMode = $("select-mode");
  const elRevRate = $("input-rev-rate");
  const elRevRateText = $("rev-rate-text");
  const elRandomRev = $("toggle-random-rev");

  const btnSpreadOne = $("btn-spread-one");
  const btnSpreadThree = $("btn-spread-three");
  const btnSpreadYesno = $("btn-spread-yesno");

  const btnDraw = $("btn-draw");
  const btnRedraw = $("btn-redraw");
  const btnReset = $("btn-reset");
  const btnCopy = $("btn-copy");
  const btnShare = $("btn-share");

  const elCards = $("cards");
  const elCardsHint = $("cards-hint");
  const elReadingMeta = $("reading-meta");
  const elReadingText = $("reading-text");
  const elToast = $("toast");

  const SPREADS = {
    one: { id: "one", title: "单张解读", positions: ["指引"] },
    three: { id: "three", title: "三张时间线解读", positions: ["过去", "现在", "未来"] },
    yesno: { id: "yesno", title: "是/否解读", positions: ["答案"] },
  };

  let state = {
    spread: "one",
    mode: "general",
    revRate: 50,
    randomRev: true,
    question: "",
    drawn: null, // [{ id, reversed }]
  };

  function toast(msg) {
    elToast.textContent = msg;
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(() => {
      elToast.textContent = "";
    }, 1800);
  }

  function clampInt(n, min, max, fallback) {
    const x = Number.parseInt(String(n), 10);
    if (Number.isNaN(x)) return fallback;
    return Math.max(min, Math.min(max, x));
  }

  function cryptoRandomInt(maxExclusive) {
    if (maxExclusive <= 0) return 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
      let r;
      do {
        window.crypto.getRandomValues(buf);
        r = buf[0];
      } while (r >= limit);
      return r % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function pickUnique(deck, n) {
    const pool = deck.slice();
    const out = [];
    for (let i = 0; i < n; i++) {
      const idx = cryptoRandomInt(pool.length);
      out.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return out;
  }

  function rollReversed(revRate) {
    const r = cryptoRandomInt(100);
    return r < revRate;
  }

  function randomizeRevRateIfNeeded() {
    if (!state.randomRev) return;
    state.revRate = cryptoRandomInt(101); // 0..100
    elRevRate.value = String(state.revRate);
    elRevRateText.textContent = `${state.revRate}%`;
  }

  function getCardById(id) {
    const c = TAROT_DECK.find((x) => String(x.id) === String(id));
    return c || null;
  }

  function spreadSize(spreadId) {
    return SPREADS[spreadId]?.positions?.length ?? 1;
  }

  function setActiveSpread(spreadId) {
    state.spread = spreadId;
    [btnSpreadOne, btnSpreadThree, btnSpreadYesno].forEach((b) => b.classList.remove("active"));
    if (spreadId === "one") btnSpreadOne.classList.add("active");
    if (spreadId === "three") btnSpreadThree.classList.add("active");
    if (spreadId === "yesno") btnSpreadYesno.classList.add("active");
    if (state.drawn) renderAll();
    syncUrl();
  }

  function modeLabel(mode) {
    if (mode === "love") return "感情";
    if (mode === "career") return "事业";
    return "综合";
  }

  function formatCardLine(card, reversed, mode) {
    const m = card.meanings?.[mode] || card.meanings?.general;
    const key = reversed ? "reversed" : "upright";
    const pos = reversed ? "逆位" : "正位";
    const meaning = m?.[key] || "";
    return `「${card.name}」${pos}：${meaning}`;
  }

  function formatAdvice(card, reversed, mode) {
    const advice = card.advice?.[mode] || card.advice?.general || "";
    if (!advice) return "";
    const pos = reversed ? "逆位" : "正位";
    return `建议（${card.name}${pos}）：${advice}`;
  }

  function renderCards(drawn) {
    elCards.innerHTML = "";
    if (!drawn || drawn.length === 0) {
      elCardsHint.textContent = "点击“开始抽牌”。你也可以复制分享链接发给朋友。";
      return;
    }

    const spread = SPREADS[state.spread];
    const posLabels = document.createElement("div");
    posLabels.className = "pos-labels";
    spread.positions.forEach((p) => {
      const s = document.createElement("div");
      s.className = "pos-label";
      s.textContent = p;
      posLabels.appendChild(s);
    });
    elCards.appendChild(posLabels);

    const row = document.createElement("div");
    row.className = "cards";
    drawn.forEach((d, idx) => {
      const card = getCardById(d.id);
      if (!card) return;
      const wrapper = document.createElement("div");
      wrapper.className = "card";
      wrapper.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">TAROT</div>
          <div class="card-face card-front">
            <div class="card-num">${card.num}</div>
            <div class="card-name">${card.name}</div>
            <div class="card-pos">${d.reversed ? "逆位" : "正位"}</div>
          </div>
        </div>
      `;
      row.appendChild(wrapper);

      // flip animation with small stagger
      window.setTimeout(() => {
        wrapper.classList.add("flipped");
      }, 120 + idx * 120);
    });
    elCards.appendChild(row);

    elCardsHint.textContent =
      state.spread === "three"
        ? "三张牌阵看趋势：过去如何影响现在，现在如何走向未来。"
        : state.spread === "yesno"
          ? "“是/否”适合快速判断，但建议结合现实行动与沟通。"
          : "单张更像一句提醒：抓住重点即可。";
  }

  function renderReading(drawn) {
    const spread = SPREADS[state.spread];
    const mode = state.mode;
    const question = (state.question || "").trim();

    const titleEl = document.querySelector(".reading-title");
    titleEl.textContent = spread.title;

    const metaParts = [];
    metaParts.push(`方向：${modeLabel(mode)}`);
    metaParts.push(`逆位概率：${state.revRate}%`);
    if (question) metaParts.push(`问题：「${question}」`);
    elReadingMeta.textContent = metaParts.join(" · ");

    if (!drawn || drawn.length === 0) {
      elReadingText.textContent = "等待抽牌…";
      return;
    }

    if (state.spread === "yesno") {
      const d = drawn[0];
      const card = getCardById(d.id);
      const yn = card?.yesno || { upright: "看情况", reversed: "看情况" };
      const ans = d.reversed ? yn.reversed : yn.upright;
      const pos = d.reversed ? "逆位" : "正位";
      const line = formatCardLine(card, d.reversed, mode);
      const adv = formatAdvice(card, d.reversed, mode);
      elReadingText.textContent = [
        `答案：${ans}`,
        "",
        `抽到：${card.name}（${pos}）`,
        "",
        line,
        "",
        adv,
      ].filter(Boolean).join("\n");
      return;
    }

    if (state.spread === "one") {
      const d = drawn[0];
      const card = getCardById(d.id);
      const line = formatCardLine(card, d.reversed, mode);
      const adv = formatAdvice(card, d.reversed, mode);
      elReadingText.textContent = [
        line,
        "",
        adv,
      ].filter(Boolean).join("\n");
      return;
    }

    // three
    const lines = [];
    spread.positions.forEach((posName, i) => {
      const d = drawn[i];
      const card = getCardById(d.id);
      const pos = d.reversed ? "逆位" : "正位";
      lines.push(`${posName}：${card.name}（${pos}）`);
      lines.push(`- ${formatCardLine(card, d.reversed, mode)}`);
      const adv = formatAdvice(card, d.reversed, mode);
      if (adv) lines.push(`- ${adv}`);
      if (i !== spread.positions.length - 1) lines.push("");
    });
    lines.push("");
    lines.push("综合建议：把重点放在“现在能做的动作”上（一次只改一个关键点），未来会因此被你拉向更好的轨道。");
    elReadingText.textContent = lines.join("\n");
  }

  function renderAll() {
    renderCards(state.drawn);
    renderReading(state.drawn);
    btnRedraw.disabled = !state.drawn;
  }

  function serializeStateToQuery(includeQuestion) {
    const params = new URLSearchParams();
    params.set("spread", state.spread);
    params.set("mode", state.mode);
    params.set("rev", String(state.revRate));
    params.set("rr", state.randomRev ? "1" : "0");
    if (includeQuestion && (state.question || "").trim()) params.set("q", state.question.trim());
    if (state.drawn && state.drawn.length) {
      // e.g. 0u-6r-21u
      const c = state.drawn.map((d) => `${d.id}${d.reversed ? "r" : "u"}`).join("-");
      params.set("c", c);
    }
    return params.toString();
  }

  function syncUrl() {
    const qs = serializeStateToQuery(false);
    const url = qs ? `${location.pathname}?${qs}` : location.pathname;
    try {
      history.replaceState(null, "", url);
    } catch {
      // Some environments (e.g. strict file://) may block history updates; ignore.
    }
  }

  function parseQueryToState() {
    const params = new URLSearchParams(location.search);
    const spread = params.get("spread");
    const mode = params.get("mode");
    const rev = params.get("rev");
    const rr = params.get("rr");
    const q = params.get("q");
    const c = params.get("c");

    if (spread && SPREADS[spread]) state.spread = spread;
    if (mode && ["general", "love", "career"].includes(mode)) state.mode = mode;
    if (rev != null) state.revRate = clampInt(rev, 0, 100, 50);
    if (rr != null) state.randomRev = rr === "1";
    if (q != null) state.question = q;

    if (c) {
      const parts = c.split("-").map((x) => x.trim()).filter(Boolean);
      const expected = spreadSize(state.spread);
      const take = parts.slice(0, expected);
      const drawn = [];
      for (const part of take) {
        const m = part.match(/^(\d+)([ur])$/i);
        if (!m) continue;
        const id = Number.parseInt(m[1], 10);
        const reversed = m[2].toLowerCase() === "r";
        if (!getCardById(id)) continue;
        drawn.push({ id, reversed });
      }
      if (drawn.length === expected) state.drawn = drawn;
    }
  }

  function doDraw() {
    randomizeRevRateIfNeeded();
    const n = spreadSize(state.spread);
    const picked = pickUnique(TAROT_DECK, n);
    state.drawn = picked.map((c) => ({ id: c.id, reversed: rollReversed(state.revRate) }));
    renderAll();
    syncUrl();
  }

  function resetAll() {
    state.drawn = null;
    elCards.innerHTML = "";
    elCardsHint.textContent = "点击“开始抽牌”。你也可以复制分享链接发给朋友。";
    document.querySelector(".reading-title").textContent = "等待抽牌…";
    elReadingMeta.textContent = "";
    elReadingText.textContent = "提示：同一张牌的“正位/逆位”会影响含义；三张牌阵更适合看时间线与趋势。";
    btnRedraw.disabled = true;
    syncUrl();
  }

  function buildShareText(includeLink) {
    const spread = SPREADS[state.spread];
    const mode = state.mode;
    const question = (state.question || "").trim();

    const lines = [];
    lines.push("【塔罗抽卡解读】");
    lines.push(`牌阵：${spread.id === "one" ? "单张" : spread.id === "three" ? "三张（过去/现在/未来）" : "是/否"}`);
    lines.push(`方向：${modeLabel(mode)}`);
    if (question) lines.push(`问题：${question}`);
    lines.push("");

    if (!state.drawn) {
      lines.push("（尚未抽牌）");
    } else {
      if (state.spread === "three") {
        spread.positions.forEach((p, i) => {
          const d = state.drawn[i];
          const card = getCardById(d.id);
          lines.push(`${p}：${card.name}${d.reversed ? "（逆位）" : "（正位）"}`);
        });
      } else {
        const d = state.drawn[0];
        const card = getCardById(d.id);
        lines.push(`抽到：${card.name}${d.reversed ? "（逆位）" : "（正位）"}`);
      }
      lines.push("");
      lines.push(elReadingText.textContent || "");
    }

    if (includeLink) {
      const qs = serializeStateToQuery(true);
      const u = new URL(location.href);
      u.search = qs ? `?${qs}` : "";
      const url = u.toString();
      lines.push("");
      lines.push(`分享链接：${url}`);
    }

    return lines.join("\n");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast("已复制到剪贴板");
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      toast("已复制到剪贴板");
    }
  }

  function bind() {
    elMode.addEventListener("change", () => {
      state.mode = elMode.value;
      if (state.drawn) renderAll();
      syncUrl();
    });

    elQuestion.addEventListener("input", () => {
      state.question = elQuestion.value;
      if (state.drawn) renderAll();
      syncUrl();
    });

    elRevRate.addEventListener("input", () => {
      state.revRate = clampInt(elRevRate.value, 0, 100, 50);
      elRevRateText.textContent = `${state.revRate}%`;
      syncUrl();
    });

    elRandomRev.addEventListener("change", () => {
      state.randomRev = !!elRandomRev.checked;
      elRevRate.disabled = state.randomRev;
      elRevRateText.textContent = state.randomRev ? "随机" : `${state.revRate}%`;
      syncUrl();
    });

    btnSpreadOne.addEventListener("click", () => setActiveSpread("one"));
    btnSpreadThree.addEventListener("click", () => setActiveSpread("three"));
    btnSpreadYesno.addEventListener("click", () => setActiveSpread("yesno"));

    btnDraw.addEventListener("click", () => {
      doDraw();
      toast("抽牌完成");
    });
    btnRedraw.addEventListener("click", () => {
      doDraw();
      toast("已重新抽牌");
    });
    btnReset.addEventListener("click", () => {
      resetAll();
      toast("已清空");
    });

    btnCopy.addEventListener("click", async () => {
      await copyText(buildShareText(false));
    });

    btnShare.addEventListener("click", async () => {
      if (!state.drawn) {
        toast("请先抽牌再分享");
        return;
      }
      await copyText(buildShareText(true));
    });
  }

  function init() {
    if (!Array.isArray(window.TAROT_DECK) || window.TAROT_DECK.length < 10) {
      elReadingText.textContent = "牌库加载失败：请确认 `tarot-data.js` 是否存在且可读取。";
      return;
    }

    parseQueryToState();

    // sync UI from state
    elQuestion.value = state.question || "";
    elMode.value = state.mode;
    elRevRate.value = String(state.revRate);
    elRandomRev.checked = !!state.randomRev;
    elRevRate.disabled = !!state.randomRev;
    elRevRateText.textContent = state.randomRev ? "随机" : `${state.revRate}%`;
    setActiveSpread(state.spread);

    bind();

    if (state.drawn) {
      renderAll();
      toast("已从分享链接还原抽牌结果");
    } else {
      resetAll();
    }
  }

  init();
})();

