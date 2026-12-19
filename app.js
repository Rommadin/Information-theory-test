(() => {
  "use strict";

  const STORAGE_KEYS = {
    mistakes: "it_trainer_mistakes_v1",
    stats: "it_trainer_stats_v1"
  };

  const LETTERS = ["A", "B", "C", "D"];
  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
  const ALL_IDS = QUESTIONS.map((q) => q.id);

  const RANGES = {
    all: { from: 1, to: 110, mode: "full", label: null },
    "1-25": { from: 1, to: 25, mode: "range", label: "1–25" },
    "26-50": { from: 26, to: 50, mode: "range", label: "26–50" },
    "51-75": { from: 51, to: 75, mode: "range", label: "51–75" },
    "76-110": { from: 76, to: 110, mode: "range", label: "76–110" }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const storage = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (error) {
        /* localStorage может быть недоступен — тогда просто не сохраняем */
      }
    }
  };

  function loadMistakes() {
    try {
      const parsed = JSON.parse(storage.get(STORAGE_KEYS.mistakes) || "null");
      if (!parsed || typeof parsed !== "object") return {};
      const clean = {};
      Object.keys(parsed).forEach((key) => {
        const id = Number(key);
        if (!byId.has(id)) return;
        const entry = parsed[key];
        const count = Math.max(1, Math.floor(Number(entry && entry.count) || 1));
        const last = Number(entry && entry.last) || 0;
        clean[id] = { count, last };
      });
      return clean;
    } catch (error) {
      return {};
    }
  }

  function loadStats() {
    try {
      const parsed = JSON.parse(storage.get(STORAGE_KEYS.stats) || "null");
      if (!parsed || typeof parsed !== "object") return { answered: 0, correct: 0 };
      const answered = Math.max(0, Math.floor(Number(parsed.answered) || 0));
      const correct = Math.min(answered, Math.max(0, Math.floor(Number(parsed.correct) || 0)));
      return { answered, correct };
    } catch (error) {
      return { answered: 0, correct: 0 };
    }
  }

  let mistakes = loadMistakes();
  let stats = loadStats();
  let run = null;
  let lastRun = null;
  let currentScreen = "start";
  let baseFilter = "all";
  let baseQuery = "";
  let selectedRange = "all";
  let toastTimer = 0;

  const els = {
    tabs: $$(".tab"),
    brandBtn: $("#brandBtn"),
    mistakesBadge: $("#mistakesBadge"),

    startBtn: $("#startBtn"),
    startMistakesBtn: $("#startMistakesBtn"),
    startMistakesCount: $("#startMistakesCount"),
    rangeBtns: $$("[data-range]"),
    rangeNote: $("#rangeNote"),
    statTotal: $("#statTotal"),
    statMistakes: $("#statMistakes"),
    statAccuracy: $("#statAccuracy"),
    statAnswered: $("#statAnswered"),

    quizModeLabel: $("#quizModeLabel"),
    quizCounter: $("#quizCounter"),
    liveCorrect: $("#liveCorrect"),
    liveWrong: $("#liveWrong"),
    progressTrack: $("#progressTrack"),
    progressFill: $("#progressFill"),
    questionKicker: $("#questionKicker"),
    questionText: $("#questionText"),
    options: $("#options"),
    feedback: $("#feedback"),
    feedbackHead: $("#feedbackHead"),
    feedbackWhy: $("#feedbackWhy"),
    quitBtn: $("#quitBtn"),
    nextBtn: $("#nextBtn"),

    resultRing: $("#resultRing"),
    resultPercent: $("#resultPercent"),
    resultEyebrow: $("#resultEyebrow"),
    resultTitle: $("#resultTitle"),
    resultSubtitle: $("#resultSubtitle"),
    resultChips: $("#resultChips"),
    retryMistakesBtn: $("#retryMistakesBtn"),
    retryAgainBtn: $("#retryAgainBtn"),
    resultBaseBtn: $("#resultBaseBtn"),
    resultHomeBtn: $("#resultHomeBtn"),
    resultMistakesCard: $("#resultMistakesCard"),
    resultMistakesCount: $("#resultMistakesCount"),
    resultMistakesList: $("#resultMistakesList"),
    resultPerfectCard: $("#resultPerfectCard"),

    repeatAllMistakesBtn: $("#repeatAllMistakesBtn"),
    clearMistakesBtn: $("#clearMistakesBtn"),
    mistakesEmpty: $("#mistakesEmpty"),
    mistakesList: $("#mistakesList"),
    emptyStartBtn: $("#emptyStartBtn"),

    baseSearch: $("#baseSearch"),
    baseFilterBtns: $$("[data-base-filter]"),
    baseAllCount: $("#baseAllCount"),
    baseMistakesCount: $("#baseMistakesCount"),
    baseCount: $("#baseCount"),
    baseList: $("#baseList"),
    baseEmpty: $("#baseEmpty"),

    toast: $("#toast")
  };

  const views = {
    start: $("#view-start"),
    quiz: $("#view-quiz"),
    result: $("#view-result"),
    mistakes: $("#view-mistakes"),
    base: $("#view-base")
  };

  /* ---------- вспомогательные функции ---------- */

  function plural(n, one, few, many) {
    const n10 = n % 10;
    const n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }

  function questionsWord(n) {
    return plural(n, "вопрос", "вопроса", "вопросов");
  }

  function questionsGenitive(n) {
    return n % 10 === 1 && n % 100 !== 11 ? "вопроса" : "вопросов";
  }

  function shuffle(array) {
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = result[i];
      result[i] = result[j];
      result[j] = tmp;
    }
    return result;
  }

  function normalizeText(value) {
    return String(value).toLowerCase().replace(/ё/g, "е");
  }

  function getMistakeIds() {
    return Object.keys(mistakes)
      .map(Number)
      .filter((id) => byId.has(id))
      .sort((a, b) => a - b);
  }

  function saveMistakes() {
    storage.set(STORAGE_KEYS.mistakes, JSON.stringify(mistakes));
  }

  function saveStats() {
    storage.set(STORAGE_KEYS.stats, JSON.stringify(stats));
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ---------- диапазон вопросов ---------- */

  function getRangeIds(key) {
    const range = RANGES[key] || RANGES.all;
    return ALL_IDS.filter((id) => id >= range.from && id <= range.to);
  }

  function setSelectedRange(key) {
    const nextKey = RANGES[key] ? key : "all";
    selectedRange = nextKey;
    const range = RANGES[nextKey];
    const count = getRangeIds(nextKey).length;

    els.rangeBtns.forEach((button) => {
      const active = button.dataset.range === nextKey;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (els.rangeNote) {
      els.rangeNote.textContent = nextKey === "all"
        ? `${count} ${questionsWord(count)}`
        : `№${range.from}–${range.to} · ${count} ${questionsWord(count)}`;
    }
  }

  function startSelectedRange() {
    const range = RANGES[selectedRange] || RANGES.all;
    startRun(getRangeIds(selectedRange), range.mode, range.label);
  }

  /* ---------- навигация и счетчики ---------- */

  function showScreen(name) {
    currentScreen = name;
    Object.keys(views).forEach((key) => {
      views[key].hidden = key !== name;
    });
    const tabView = name === "start" || name === "quiz" || name === "result" ? "train" : name;
    els.tabs.forEach((tab) => {
      const active = tab.dataset.view === tabView;
      tab.classList.toggle("is-active", active);
      if (active) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshCounters() {
    const count = getMistakeIds().length;

    els.mistakesBadge.textContent = String(count);
    els.mistakesBadge.classList.toggle("is-zero", count === 0);

    els.startMistakesBtn.disabled = count === 0;
    els.startMistakesCount.textContent = String(count);

    els.statTotal.textContent = String(QUESTIONS.length);
    els.statMistakes.textContent = String(count);
    els.statAccuracy.textContent = stats.answered
      ? Math.round((stats.correct / stats.answered) * 100) + "%"
      : "—";
    els.statAnswered.textContent = stats.answered
      ? "отвечено: " + stats.answered + " " + questionsWord(stats.answered)
      : "пока нет ответов";

    els.baseAllCount.textContent = String(QUESTIONS.length);
    els.baseMistakesCount.textContent = String(count);

    els.repeatAllMistakesBtn.disabled = count === 0;
    els.clearMistakesBtn.disabled = count === 0;
    els.repeatAllMistakesBtn.textContent = count
      ? `Повторить все ошибки (${count})`
      : "Повторить все ошибки";
  }

  function navigate(view) {
    if (view === "train") {
      if (run) {
        showScreen("quiz");
      } else {
        refreshCounters();
        showScreen("start");
      }
    } else if (view === "mistakes") {
      refreshCounters();
      renderMistakes();
      showScreen("mistakes");
    } else if (view === "base") {
      refreshCounters();
      resetBaseControls();
      renderBase();
      showScreen("base");
    }
  }

  function resetBaseControls() {
    baseFilter = "all";
    baseQuery = "";
    els.baseSearch.value = "";
    els.baseFilterBtns.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.baseFilter === "all");
    });
  }

  /* ---------- запуск теста и вопросы ---------- */

  function startRun(ids, mode, label) {
    const validIds = [];
    const seen = new Set();
    ids.forEach((rawId) => {
      const id = Number(rawId);
      if (byId.has(id) && !seen.has(id)) {
        seen.add(id);
        validIds.push(id);
      }
    });

    if (validIds.length === 0) {
      showToast("Нет вопросов для прохождения");
      return;
    }

    if (run && run.answers.length > 0) {
      const ok = window.confirm("Начать новый тест? Неоконченный текущий тест будет потерян.");
      if (!ok) return;
    }

    const runMode = mode === "mistakes" ? "mistakes" : mode === "range" ? "range" : "full";

    run = {
      ids: validIds,
      mode: runMode,
      label: runMode === "range" ? String(label || "") : null,
      index: 0,
      answers: [],
      currentAnswered: false,
      currentOptions: [],
      resolved: new Set()
    };

    showScreen("quiz");
    renderQuestion();
  }

  function updateNextLabel() {
    if (!run) return;
    const isLast = run.index === run.ids.length - 1;
    els.nextBtn.textContent = isLast ? "Показать результат →" : "Далее →";
  }

  function updateLiveScore() {
    if (!run) return;
    const correct = run.answers.filter((answer) => answer.ok).length;
    const wrong = run.answers.length - correct;
    els.liveCorrect.textContent = String(correct);
    els.liveWrong.textContent = String(wrong);
  }

  function renderQuestion() {
    if (!run) return;
    const q = byId.get(run.ids[run.index]);
    if (!q) {
      finishRun();
      return;
    }

    run.currentAnswered = false;
    run.currentOptions = shuffle([
      { text: q.correct, ok: true },
      ...q.wrong.map((text) => ({ text, ok: false }))
    ]);

    els.quizModeLabel.textContent = run.mode === "mistakes"
      ? "Разбор ошибок"
      : run.mode === "range"
        ? `Диапазон ${run.label}`
        : "Полный тест";
    els.quizCounter.textContent = `Вопрос ${run.index + 1} из ${run.ids.length}`;
    els.questionKicker.textContent = `Вопрос №${q.id} · всего в базе ${QUESTIONS.length}`;
    els.questionText.textContent = q.q;

    els.options.innerHTML = "";
    els.options.classList.remove("is-answered");

    run.currentOptions.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.index = String(index);

      const key = document.createElement("span");
      key.className = "option-key";
      key.setAttribute("aria-hidden", "true");
      key.textContent = LETTERS[index];

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = option.text;

      button.append(key, text);
      button.addEventListener("click", () => selectOption(index));
      els.options.appendChild(button);
    });

    els.feedback.hidden = true;
    els.feedback.classList.remove("is-correct", "is-wrong");
    els.feedbackHead.textContent = "";
    els.feedbackWhy.textContent = "";

    els.nextBtn.disabled = true;
    updateNextLabel();
    updateLiveScore();

    const progress = Math.round(((run.index + 1) / run.ids.length) * 100);
    els.progressFill.style.width = progress + "%";
    els.progressTrack.setAttribute("aria-valuenow", String(progress));

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectOption(index) {
    if (!run || run.currentAnswered) return;
    const q = byId.get(run.ids[run.index]);
    const chosen = run.currentOptions[index];
    if (!q || !chosen) return;

    run.currentAnswered = true;

    Array.from(els.options.children).forEach((button, optionIndex) => {
      button.disabled = true;
      const option = run.currentOptions[optionIndex];
      if (option.ok) button.classList.add("is-correct");
      if (optionIndex === index && !option.ok) button.classList.add("is-wrong");
    });
    els.options.classList.add("is-answered");

    const record = {
      id: q.id,
      chosen: chosen.text,
      ok: chosen.ok,
      correct: q.correct,
      why: q.why
    };
    run.answers.push(record);

    stats.answered += 1;
    if (chosen.ok) {
      stats.correct += 1;
      if (mistakes[q.id]) {
        delete mistakes[q.id];
        run.resolved.add(q.id);
      }
    } else {
      const previous = mistakes[q.id];
      mistakes[q.id] = {
        count: (previous ? previous.count : 0) + 1,
        last: Date.now()
      };
    }

    saveMistakes();
    saveStats();
    refreshCounters();

    els.feedback.hidden = false;
    els.feedback.classList.toggle("is-correct", chosen.ok);
    els.feedback.classList.toggle("is-wrong", !chosen.ok);
    els.feedbackHead.textContent = chosen.ok
      ? "Верно!"
      : `Ошибка. Правильный ответ: ${q.correct}`;
    els.feedbackWhy.textContent = q.why;

    updateLiveScore();
    els.nextBtn.disabled = false;
    updateNextLabel();
    els.nextBtn.focus({ preventScroll: true });
  }

  function nextQuestion() {
    if (!run || !run.currentAnswered) return;
    if (run.index >= run.ids.length - 1) {
      finishRun();
      return;
    }
    run.index += 1;
    renderQuestion();
  }

  function quitQuiz() {
    if (!run) return;
    if (run.answers.length === 0) {
      const ok = window.confirm("Выйти из теста? Вы ещё не ответили ни на один вопрос.");
      if (!ok) return;
      run = null;
      refreshCounters();
      showScreen("start");
      return;
    }
    const ok = window.confirm("Завершить тест досрочно? Уже полученные ответы будут учтены в результате.");
    if (!ok) return;
    finishRun();
  }

  /* ---------- результат ---------- */

  function createReviewItem(record) {
    const item = document.createElement("article");
    item.className = "review-item";

    const head = document.createElement("div");
    head.className = "review-head";

    const num = document.createElement("span");
    num.className = "review-num";
    num.textContent = "№" + record.id;

    const question = document.createElement("h3");
    question.className = "review-q";
    question.textContent = (byId.get(record.id) || {}).q || "";

    head.append(num, question);

    const answers = document.createElement("div");
    answers.className = "review-answers";

    const bad = document.createElement("div");
    bad.className = "review-answer bad";
    const badLabel = document.createElement("span");
    badLabel.textContent = "Ваш ответ";
    const badText = document.createElement("p");
    badText.textContent = record.chosen;
    bad.append(badLabel, badText);

    const good = document.createElement("div");
    good.className = "review-answer good";
    const goodLabel = document.createElement("span");
    goodLabel.textContent = "Правильный ответ";
    const goodText = document.createElement("p");
    goodText.textContent = record.correct;
    good.append(goodLabel, goodText);

    answers.append(bad, good);

    const why = document.createElement("p");
    why.className = "review-why";
    why.textContent = record.why;

    item.append(head, answers, why);
    return item;
  }

  function addResultChip(text, variant) {
    const chip = document.createElement("span");
    chip.className = "result-chip" + (variant ? " " + variant : "");
    chip.textContent = text;
    els.resultChips.appendChild(chip);
  }

  function finishRun() {
    if (!run) return;

    const finished = run;
    const total = finished.answers.length;
    const correct = finished.answers.filter((answer) => answer.ok).length;
    const wrongRecords = finished.answers.filter((answer) => !answer.ok);
    const skipped = finished.ids.length - total;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    lastRun = {
      mode: finished.mode,
      label: finished.label,
      ids: finished.ids.slice(),
      answers: finished.answers.slice(),
      wrongRecords: wrongRecords.slice(),
      total,
      correct,
      skipped,
      pct
    };
    run = null;

    showScreen("result");
    refreshCounters();

    els.resultRing.style.setProperty("--value", pct + "%");
    els.resultRing.dataset.level = pct >= 80 ? "high" : pct >= 55 ? "mid" : "low";
    els.resultPercent.textContent = pct + "%";
    els.resultEyebrow.textContent =
      finished.mode === "mistakes" ? "Повтор ошибок завершён" : "Тест завершён";

    let title = "Тест завершён";
    if (total > 0 && pct === 100) title = "Идеальный результат!";
    else if (total > 0 && pct >= 80) title = "Отличный результат!";
    else if (total > 0 && pct >= 60) title = "Хороший результат";
    else if (total > 0 && pct >= 40) title = "Есть над чем поработать";
    else if (total > 0) title = "Стоит повторить теорию";
    els.resultTitle.textContent = title;

    let subtitle = `Вы ответили правильно на ${correct} из ${total} ${questionsGenitive(total)}.`;
    if (total > 0 && wrongRecords.length > 0) {
      subtitle += ` Неверных ответов: ${wrongRecords.length}.`;
    } else if (total > 0) {
      subtitle += " Ошибок нет — отличная работа!";
    } else {
      subtitle = "Вы не ответили ни на один вопрос. Начните тест заново.";
    }

    if (finished.mode === "mistakes" && total > 0) {
      const remaining = finished.ids.filter((id) => mistakes[id]).length;
      const resolved = finished.ids.length - remaining;
      subtitle += ` Разобрано: ${resolved}, осталось: ${remaining}.`;
    }
    if (skipped > 0) {
      subtitle += ` Пропущено вопросов: ${skipped}.`;
    }
    els.resultSubtitle.textContent = subtitle;

    els.resultChips.innerHTML = "";
    addResultChip(`✓ Верно: ${correct}`, "good");
    addResultChip(`✕ Ошибок: ${wrongRecords.length}`, wrongRecords.length ? "bad" : "");
    addResultChip(`Точность: ${pct}%`, "info");
    if (finished.mode === "range" && finished.label) {
      addResultChip(`Диапазон: ${finished.label}`, "info");
    }
    if (finished.mode === "mistakes" && total > 0) {
      const remaining = finished.ids.filter((id) => mistakes[id]).length;
      addResultChip(`Осталось в ошибках: ${remaining}`, remaining ? "bad" : "good");
    }
    if (skipped > 0) addResultChip(`Пропущено: ${skipped}`, "");

    if (wrongRecords.length > 0) {
      els.resultMistakesCard.hidden = false;
      els.resultPerfectCard.hidden = true;
      els.resultMistakesCount.textContent = String(wrongRecords.length);
      els.resultMistakesList.innerHTML = "";
      wrongRecords.forEach((record) => {
        els.resultMistakesList.appendChild(createReviewItem(record));
      });
    } else if (total > 0) {
      els.resultMistakesCard.hidden = true;
      els.resultPerfectCard.hidden = false;
    } else {
      els.resultMistakesCard.hidden = true;
      els.resultPerfectCard.hidden = true;
    }

    els.retryMistakesBtn.hidden = wrongRecords.length === 0;
    els.retryMistakesBtn.textContent = `Повторить ошибки (${wrongRecords.length})`;
    els.retryAgainBtn.textContent =
      finished.mode === "mistakes" ? "Пройти все вопросы" : "Пройти заново";
  }

  /* ---------- список ошибок ---------- */

  function renderMistakes() {
    const ids = getMistakeIds();
    els.mistakesList.innerHTML = "";

    if (ids.length === 0) {
      els.mistakesEmpty.hidden = false;
      return;
    }
    els.mistakesEmpty.hidden = true;

    ids.forEach((id) => {
      const q = byId.get(id);
      const entry = mistakes[id] || { count: 1 };

      const card = document.createElement("article");
      card.className = "mistake-item";

      const body = document.createElement("div");
      body.className = "mistake-body";

      const num = document.createElement("span");
      num.className = "mistake-num";
      num.textContent = `Вопрос №${q.id}`;

      const title = document.createElement("h3");
      title.textContent = q.q;

      const answer = document.createElement("p");
      answer.className = "mistake-answer";
      const answerLabel = document.createElement("b");
      answerLabel.textContent = "Правильный ответ: ";
      answer.append(answerLabel, document.createTextNode(q.correct));

      const why = document.createElement("p");
      why.className = "mistake-why";
      why.textContent = q.why;

      const meta = document.createElement("span");
      meta.className = "mistake-meta";
      meta.textContent = `Ошибок: ${entry.count}`;

      body.append(num, title, answer, why, meta);

      const actions = document.createElement("div");
      actions.className = "mistake-actions";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-secondary btn-sm";
      button.textContent = "Повторить";
      button.addEventListener("click", () => startRun([id], "mistakes"));
      actions.appendChild(button);

      card.append(body, actions);
      els.mistakesList.appendChild(card);
    });
  }

  function clearMistakes() {
    if (getMistakeIds().length === 0) return;
    const ok = window.confirm("Очистить список ошибок? Это действие нельзя отменить.");
    if (!ok) return;
    mistakes = {};
    saveMistakes();
    refreshCounters();
    renderMistakes();
    showToast("Список ошибок очищен");
  }

  /* ---------- база ответов ---------- */

  function createBaseItem(q) {
    const mistakeEntry = mistakes[q.id];

    const item = document.createElement("article");
    item.className = "base-item" + (mistakeEntry ? " is-mistake" : "");
    item.id = "base-q-" + q.id;

    const head = document.createElement("div");
    head.className = "base-head";

    const num = document.createElement("span");
    num.className = "base-num";
    num.textContent = String(q.id).padStart(2, "0");

    const title = document.createElement("h3");
    title.className = "base-q";
    title.textContent = q.q;

    head.append(num, title);

    if (mistakeEntry) {
      const flag = document.createElement("span");
      flag.className = "base-flag";
      flag.textContent = `в ошибках ×${mistakeEntry.count}`;
      head.appendChild(flag);
    }

    const answer = document.createElement("div");
    answer.className = "base-a";
    const answerLabel = document.createElement("span");
    answerLabel.className = "base-a-label";
    answerLabel.textContent = "✓ Ответ";
    const answerText = document.createElement("p");
    answerText.textContent = q.correct;
    answer.append(answerLabel, answerText);

    const why = document.createElement("p");
    why.className = "base-why";
    why.textContent = q.why;

    item.append(head, answer, why);
    return item;
  }

  function renderBase() {
    const query = normalizeText(baseQuery.trim());
    els.baseList.innerHTML = "";

    const filtered = QUESTIONS.filter((q) => {
      if (baseFilter === "mistakes" && !mistakes[q.id]) return false;
      if (!query) return true;
      const haystack = normalizeText([q.q, q.correct, ...q.wrong, q.why].join(" "));
      return haystack.includes(query);
    });

    let countText = `Показано ${filtered.length} из ${QUESTIONS.length} вопросов`;
    if (query) countText += ` по запросу «${baseQuery.trim()}»`;
    if (baseFilter === "mistakes") countText += " · только мои ошибки";
    els.baseCount.textContent = countText;

    els.baseEmpty.hidden = filtered.length > 0;
    filtered.forEach((q) => els.baseList.appendChild(createBaseItem(q)));

    els.baseAllCount.textContent = String(QUESTIONS.length);
    els.baseMistakesCount.textContent = String(getMistakeIds().length);
  }

  /* ---------- клавиатура и события ---------- */

  function handleKeydown(event) {
    if (currentScreen !== "quiz" || !run) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (!run.currentAnswered && ["1", "2", "3", "4"].includes(event.key)) {
      event.preventDefault();
      selectOption(Number(event.key) - 1);
    }
  }

  function bindEvents() {
    els.brandBtn.addEventListener("click", () => navigate("train"));
    els.tabs.forEach((tab) => {
      tab.addEventListener("click", () => navigate(tab.dataset.view));
    });

    els.startBtn.addEventListener("click", startSelectedRange);
    els.rangeBtns.forEach((button) => {
      button.addEventListener("click", () => setSelectedRange(button.dataset.range));
    });
    els.startMistakesBtn.addEventListener("click", () => startRun(getMistakeIds(), "mistakes"));
    els.nextBtn.addEventListener("click", nextQuestion);
    els.quitBtn.addEventListener("click", quitQuiz);

    els.retryMistakesBtn.addEventListener("click", () => {
      const ids = lastRun && lastRun.wrongRecords.length
        ? lastRun.wrongRecords.map((record) => record.id)
        : [];
      startRun(ids, "mistakes");
    });
    els.retryAgainBtn.addEventListener("click", () => {
      if (lastRun && lastRun.mode !== "mistakes") {
        startRun(lastRun.ids, lastRun.mode, lastRun.label);
      } else {
        startRun(ALL_IDS, "full");
      }
    });
    els.resultBaseBtn.addEventListener("click", () => navigate("base"));
    els.resultHomeBtn.addEventListener("click", () => navigate("train"));

    els.repeatAllMistakesBtn.addEventListener("click", () => startRun(getMistakeIds(), "mistakes"));
    els.clearMistakesBtn.addEventListener("click", clearMistakes);
    els.emptyStartBtn.addEventListener("click", () => startRun(ALL_IDS, "full"));

    els.baseSearch.addEventListener("input", () => {
      baseQuery = els.baseSearch.value;
      renderBase();
    });
    els.baseFilterBtns.forEach((button) => {
      button.addEventListener("click", () => {
        baseFilter = button.dataset.baseFilter === "mistakes" ? "mistakes" : "all";
        els.baseFilterBtns.forEach((item) => item.classList.toggle("is-active", item === button));
        renderBase();
      });
    });

    document.addEventListener("keydown", handleKeydown);
  }

  function init() {
    bindEvents();
    refreshCounters();
    setSelectedRange(selectedRange);
    renderBase();
    renderMistakes();
    showScreen("start");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
