/* =====================================================================
   CyberSecurity Academy — Engine
   Data-driven learning app: routing, progress, quizzes, spaced
   repetition, cumulative checkpoints, and a mastery dashboard.
   No build step, no dependencies. Opens from file://.
   ===================================================================== */
(function () {
  "use strict";

  // ---------------------------------------------------------------
  // 0. Guard: content must be present
  // ---------------------------------------------------------------
  const COURSE = window.COURSE || { modules: [], checkpoints: [] };
  if (!COURSE.modules.length) {
    document.getElementById("main").innerHTML =
      '<div class="card"><h2>No content loaded</h2><p>The lesson files did not load. ' +
      "If you opened this from a strange location, keep the folder structure intact.</p></div>";
    return;
  }

  // ---------------------------------------------------------------
  // 1. Build a flat question bank with origin metadata
  //    Every exercise + quiz + checkpoint question becomes a record.
  // ---------------------------------------------------------------
  const BANK = {}; // id -> { q, originType, moduleId, moduleNum, lessonId, label }
  function register(q, meta) {
    if (!q.id) q.id = meta.fallbackId;
    if (BANK[q.id]) {
      // ensure uniqueness if author duplicated an id
      q.id = q.id + "_" + meta.fallbackId;
    }
    BANK[q.id] = Object.assign({ q: q }, meta);
  }
  COURSE.modules.forEach(function (m, mi) {
    (m.lessons || []).forEach(function (l, li) {
      (l.exercises || []).forEach(function (q, qi) {
        register(q, {
          originType: "lesson",
          moduleId: m.id,
          moduleNum: m.num,
          lessonId: l.id,
          label: "M" + m.num + " · " + l.title,
          fallbackId: m.id + "_" + l.id + "_ex" + qi,
        });
      });
    });
    (m.quiz || []).forEach(function (q, qi) {
      register(q, {
        originType: "quiz",
        moduleId: m.id,
        moduleNum: m.num,
        lessonId: null,
        label: "M" + m.num + " Quiz · " + m.title,
        fallbackId: m.id + "_quiz" + qi,
      });
    });
  });
  (COURSE.checkpoints || []).forEach(function (c) {
    // checkpoints reference questions by pool, but may also define their own
    (c.questions || []).forEach(function (q, qi) {
      register(q, {
        originType: "checkpoint",
        moduleId: null,
        moduleNum: null,
        lessonId: null,
        label: c.title,
        fallbackId: c.id + "_q" + qi,
      });
    });
  });

  // ---------------------------------------------------------------
  // 2. Persistent progress
  // ---------------------------------------------------------------
  const STORE_KEY = "csa_progress_v1";
  const DEFAULT = {
    completedLessons: {},
    stats: {}, // qid -> {seen, correct, wrong, streak, last}
    quizBest: {}, // moduleId -> pct
    checkpointBest: {}, // checkpointId -> pct
    lastRoute: "#/",
    started: null,
  };
  let P;
  function load() {
    try {
      P = Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(STORE_KEY) || "{}"));
    } catch (e) {
      P = Object.assign({}, DEFAULT);
    }
    P.completedLessons = P.completedLessons || {};
    P.stats = P.stats || {};
    P.quizBest = P.quizBest || {};
    P.checkpointBest = P.checkpointBest || {};
    if (!P.started) P.started = new Date().toISOString().slice(0, 10);
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(P));
    } catch (e) {
      /* storage may be blocked on file://; app still works for the session */
    }
  }
  function statOf(qid) {
    return P.stats[qid] || { seen: 0, correct: 0, wrong: 0, streak: 0, last: null };
  }
  function recordAnswer(qid, correct) {
    const s = statOf(qid);
    s.seen++;
    if (correct) {
      s.correct++;
      s.streak = Math.max(1, s.streak + 1);
      s.last = "correct";
    } else {
      s.wrong++;
      s.streak = 0;
      s.last = "wrong";
    }
    P.stats[qid] = s;
    save();
  }
  function isMastered(qid) {
    const s = statOf(qid);
    return s.last === "correct" && s.streak >= 1;
  }

  // ---------------------------------------------------------------
  // 3. Mastery + progress maths
  // ---------------------------------------------------------------
  function moduleQuestionIds(m) {
    const ids = [];
    (m.lessons || []).forEach(function (l) {
      (l.exercises || []).forEach(function (q) { ids.push(q.id); });
    });
    (m.quiz || []).forEach(function (q) { ids.push(q.id); });
    return ids;
  }
  function moduleMastery(m) {
    const ids = moduleQuestionIds(m);
    if (!ids.length) return 0;
    const mastered = ids.filter(isMastered).length;
    return Math.round((mastered / ids.length) * 100);
  }
  function moduleLessonProgress(m) {
    const total = (m.lessons || []).length;
    if (!total) return 0;
    const done = (m.lessons || []).filter(function (l) { return P.completedLessons[l.id]; }).length;
    return Math.round((done / total) * 100);
  }
  function overallReadiness() {
    // Blend lesson completion (40%) and question mastery (60%) across all modules.
    let lessonPct = 0, masteryPct = 0;
    COURSE.modules.forEach(function (m) {
      lessonPct += moduleLessonProgress(m);
      masteryPct += moduleMastery(m);
    });
    const n = COURSE.modules.length;
    return Math.round((lessonPct / n) * 0.4 + (masteryPct / n) * 0.6);
  }

  // Questions due for spaced-repetition review, highest priority first.
  function reviewQueue() {
    const seen = Object.keys(P.stats);
    const due = [];
    seen.forEach(function (qid) {
      if (!BANK[qid]) return; // content changed
      const s = P.stats[qid];
      let priority = 0;
      if (s.last === "wrong") priority += 100;
      if (s.streak === 0) priority += 30;
      priority += Math.max(0, s.wrong - s.correct) * 10;
      priority += s.seen <= 1 ? 5 : 0;
      if (priority > 0) due.push({ qid: qid, priority: priority });
    });
    due.sort(function (a, b) { return b.priority - a.priority; });
    return due.map(function (d) { return d.qid; });
  }

  // ---------------------------------------------------------------
  // 4. Tiny DOM helpers
  // ---------------------------------------------------------------
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bar(pct, cls) {
    return '<div class="bar"><span class="' + (cls || "") + '" style="width:' + pct + '%"></span></div>';
  }

  // ---- Math rendering (KaTeX, vendored locally for offline use) ----
  function renderMath(root) {
    if (!root || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea"],
      });
    } catch (e) {
      /* KaTeX missing or parse error — content still readable as raw text */
    }
  }

  // ---- Python runner (Pyodide, lazy-loaded from CDN on first Run) ----
  var _pyodidePromise = null;
  var PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/";
  function loadPyodideOnce() {
    if (_pyodidePromise) return _pyodidePromise;
    _pyodidePromise = new Promise(function (resolve, reject) {
      function init() { window.loadPyodide({ indexURL: PYODIDE_URL }).then(resolve, reject); }
      if (window.loadPyodide) return init();
      var s = document.createElement("script");
      s.src = PYODIDE_URL + "pyodide.js";
      s.onload = init;
      s.onerror = function () { reject(new Error("network")); };
      document.head.appendChild(s);
    });
    return _pyodidePromise;
  }

  function makeCodeRunner(snippet) {
    var wrap = el('<div class="lab card"></div>');
    if (snippet.caption) wrap.appendChild(el('<div class="lab-caption">' + snippet.caption + "</div>"));
    var rows = Math.min(24, Math.max(4, (snippet.code.match(/\n/g) || []).length + 1));
    var ta = el('<textarea class="lab-code" spellcheck="false" rows="' + rows + '"></textarea>');
    ta.value = snippet.code;
    wrap.appendChild(ta);
    var controls = el('<div class="lab-controls"></div>');
    var runBtn = el('<button type="button" class="btn primary lab-run">▶ Run Python</button>');
    var resetBtn = el('<button type="button" class="btn lab-reset">Reset</button>');
    var status = el('<span class="lab-status muted"></span>');
    controls.appendChild(runBtn);
    controls.appendChild(resetBtn);
    controls.appendChild(status);
    wrap.appendChild(controls);
    var out = el('<pre class="lab-output" hidden></pre>');
    wrap.appendChild(out);

    resetBtn.addEventListener("click", function () {
      ta.value = snippet.code;
      out.hidden = true; out.textContent = "";
    });

    runBtn.addEventListener("click", function () {
      runBtn.disabled = true;
      out.hidden = false;
      var code = ta.value;
      var collected = "";
      status.textContent = window.__pyReady ? "Running…" : "Loading Python (first run only, needs internet)…";
      loadPyodideOnce().then(function (py) {
        window.__pyReady = true;
        status.textContent = "Running…";
        py.setStdout({ batched: function (s) { collected += s + "\n"; } });
        py.setStderr({ batched: function (s) { collected += s + "\n"; } });
        return py.loadPackagesFromImports(code).then(function () {
          return py.runPythonAsync(code);
        }).then(function (res) {
          if (res !== undefined && res !== null) collected += String(res) + "\n";
          out.textContent = collected.trim() || "(ran with no output)";
          status.textContent = "✓ Done";
          runBtn.disabled = false;
        });
      }).catch(function (err) {
        if (err && err.message === "network") {
          out.textContent =
            "Couldn't load the Python runtime — this feature needs internet on first use.\n" +
            "Everything else works offline. You can copy the code above into your own Python (Jupyter/Colab).";
        } else {
          out.textContent = (collected ? collected + "\n" : "") + "Error:\n" + (err && err.message ? err.message : String(err));
        }
        status.textContent = "⚠ See output";
        runBtn.disabled = false;
      });
    });
    return wrap;
  }

  // ---------------------------------------------------------------
  // 5. Quiz component (reusable)
  //    questions: array of question objects (already in BANK)
  //    onDone(scorePct): callback
  // ---------------------------------------------------------------
  function renderQuiz(questions, onDone, opts) {
    opts = opts || {};
    const wrap = el('<form class="quiz" novalidate></form>');
    const state = {}; // qid -> selected (number or Set)

    questions.forEach(function (q, idx) {
      const card = el('<div class="q card" data-qid="' + esc(q.id) + '"></div>');
      const multi = q.type === "multi";
      card.appendChild(
        el(
          '<div class="q-head"><span class="q-num">Q' +
            (idx + 1) +
            "</span><span class=\"q-text\">" +
            q.q +
            "</span></div>"
        )
      );
      if (multi) card.appendChild(el('<div class="q-hint">Select all that apply.</div>'));
      const list = el('<div class="choices"></div>');
      q.choices.forEach(function (choice, ci) {
        const opt = el(
          '<label class="choice"><input type="' +
            (multi ? "checkbox" : "radio") +
            '" name="' +
            esc(q.id) +
            '" value="' +
            ci +
            '"><span>' +
            choice +
            "</span></label>"
        );
        opt.querySelector("input").addEventListener("change", function (e) {
          if (multi) {
            state[q.id] = state[q.id] || new Set();
            if (e.target.checked) state[q.id].add(ci);
            else state[q.id].delete(ci);
          } else {
            state[q.id] = ci;
          }
        });
        list.appendChild(opt);
      });
      card.appendChild(list);
      card.appendChild(el('<div class="explain" hidden></div>'));
      wrap.appendChild(card);
    });

    const submit = el(
      '<button type="submit" class="btn primary">' + (opts.submitLabel || "Submit answers") + "</button>"
    );
    const result = el('<div class="quiz-result" hidden></div>');
    wrap.appendChild(submit);
    wrap.appendChild(result);

    wrap.addEventListener("submit", function (e) {
      e.preventDefault();
      if (wrap.dataset.graded === "1") {
        // second click = continue
        if (onDone) onDone(parseInt(wrap.dataset.score, 10));
        return;
      }
      let correctCount = 0;
      questions.forEach(function (q) {
        const card = wrap.querySelector('[data-qid="' + cssEscape(q.id) + '"]');
        const sel = state[q.id];
        let isCorrect;
        if (q.type === "multi") {
          const ans = new Set(q.answer);
          const chosen = sel || new Set();
          isCorrect =
            ans.size === chosen.size &&
            Array.from(ans).every(function (a) { return chosen.has(a); });
        } else {
          isCorrect = sel === q.answer;
        }
        if (isCorrect) correctCount++;
        recordAnswer(q.id, isCorrect);

        // mark choices
        card.querySelectorAll(".choice").forEach(function (c, ci) {
          c.querySelector("input").disabled = true;
          const correctChoice = q.type === "multi" ? q.answer.indexOf(ci) > -1 : ci === q.answer;
          const chosen =
            q.type === "multi" ? sel && sel.has(ci) : sel === ci;
          if (correctChoice) c.classList.add("correct");
          if (chosen && !correctChoice) c.classList.add("wrong");
        });
        const ex = card.querySelector(".explain");
        ex.innerHTML =
          '<strong>' + (isCorrect ? "✓ Correct. " : "✗ Not quite. ") + "</strong>" + (q.explain || "");
        ex.hidden = false;
        card.classList.add(isCorrect ? "graded-ok" : "graded-bad");
      });

      const pct = Math.round((correctCount / questions.length) * 100);
      wrap.dataset.graded = "1";
      wrap.dataset.score = pct;
      result.hidden = false;
      result.className = "quiz-result " + (pct >= 80 ? "good" : pct >= 50 ? "ok" : "poor");
      result.innerHTML =
        "<h3>Score: " +
        correctCount +
        "/" +
        questions.length +
        " (" +
        pct +
        "%)</h3><p>" +
        (pct >= 80
          ? "Strong understanding. Missed questions will resurface in your Review tab."
          : pct >= 50
          ? "Decent — revisit the explanations above. These will come back in Review."
          : "Re-read the lesson, then try again. These questions are now queued in Review.") +
        "</p>";
      submit.textContent = opts.continueLabel || "Continue";
      renderMath(wrap);
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    return wrap;
  }

  // CSS.escape fallback for attribute selectors with weird ids
  function cssEscape(s) {
    if (window.CSS && CSS.escape) return CSS.escape(s);
    return String(s).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
  }

  // ---------------------------------------------------------------
  // 6. Views
  // ---------------------------------------------------------------
  const main = document.getElementById("main");

  function viewDashboard() {
    const readiness = overallReadiness();
    const dueCount = reviewQueue().length;
    const totalLessons = COURSE.modules.reduce(function (n, m) { return n + (m.lessons || []).length; }, 0);
    const doneLessons = COURSE.modules.reduce(function (n, m) {
      return n + (m.lessons || []).filter(function (l) { return P.completedLessons[l.id]; }).length;
    }, 0);

    const next = firstIncompleteLesson();

    let html =
      '<div class="hero card">' +
      "<h1>Your Electrical &amp; Computer Engineering Path</h1>" +
      "<p class=\"muted\">Math &amp; Computing → Physics &amp; Circuits → Digital Logic → Electronics → Signals &amp; Systems → Architecture → Electromagnetics → Embedded → Control → Communications → Power → Graduate DSP, Linear Systems, VLSI/RF &amp; Capstone. " +
      "Combining NYU's BS in Electrical &amp; Computer Engineering with the MS in Electrical Engineering.</p>" +
      '<div class="stat-row">' +
      statBox("Readiness", readiness + "%", "Lessons + mastery combined") +
      statBox("Lessons done", doneLessons + "/" + totalLessons, "Across " + COURSE.modules.length + " modules") +
      statBox("Due for review", dueCount, dueCount ? "Questions to reinforce" : "All caught up") +
      "</div>" +
      bar(readiness, "accent") +
      '<div class="hero-actions">' +
      (next
        ? '<a class="btn primary" href="#/lesson/' + next.lessonId + '">▶ ' +
          (doneLessons ? "Continue" : "Start") + ": " + esc(next.title) + "</a>"
        : '<a class="btn primary" href="#/review">Everything started — go to Review</a>') +
      (dueCount ? ' <a class="btn" href="#/review">Review ' + dueCount + " items</a>" : "") +
      "</div></div>";

    html += '<h2 class="section-title">Modules</h2><div class="module-grid">';
    COURSE.modules.forEach(function (m) {
      const lp = moduleLessonProgress(m);
      const mm = moduleMastery(m);
      const best = P.quizBest[m.id];
      html +=
        '<a class="module-card card" href="#/module/' + m.id + '">' +
        '<div class="mc-num">Module ' + m.num + "</div>" +
        "<h3>" + esc(m.title) + "</h3>" +
        '<div class="mc-source">' + esc(m.source) + "</div>" +
        '<div class="mc-meta"><span>Lessons ' + lp + "%</span>" + bar(lp, "") + "</div>" +
        '<div class="mc-meta"><span>Mastery ' + mm + "%</span>" + bar(mm, "accent") + "</div>" +
        (best != null ? '<div class="mc-badge">Quiz best: ' + best + "%</div>" : "") +
        "</a>";
    });
    html += "</div>";

    if ((COURSE.checkpoints || []).length) {
      html += '<h2 class="section-title">Cumulative Checkpoints</h2><div class="module-grid">';
      COURSE.checkpoints.forEach(function (c) {
        const best = P.checkpointBest[c.id];
        const unlocked = checkpointUnlocked(c);
        html +=
          '<a class="module-card card checkpoint ' + (unlocked ? "" : "locked") + '" href="' +
          (unlocked ? "#/checkpoint/" + c.id : "#/") + '">' +
          '<div class="mc-num">Checkpoint</div><h3>' + esc(c.title) + "</h3>" +
          '<div class="mc-source">' + esc(c.desc || "Tests everything up to this point") + "</div>" +
          (best != null ? '<div class="mc-badge">Best: ' + best + "%</div>" :
            unlocked ? '<div class="mc-badge new">Ready</div>' :
            '<div class="mc-badge locked">Finish prior modules</div>') +
          "</a>";
      });
      html += "</div>";
    }

    main.innerHTML = html;
  }

  function statBox(label, value, sub) {
    return (
      '<div class="stat-box"><div class="stat-value">' + value + "</div><div class=\"stat-label\">" +
      label + '</div><div class="stat-sub muted">' + sub + "</div></div>"
    );
  }

  function firstIncompleteLesson() {
    for (let i = 0; i < COURSE.modules.length; i++) {
      const m = COURSE.modules[i];
      for (let j = 0; j < (m.lessons || []).length; j++) {
        const l = m.lessons[j];
        if (!P.completedLessons[l.id]) return { lessonId: l.id, title: l.title };
      }
    }
    return null;
  }

  function checkpointUnlocked(c) {
    if (!c.after) return true;
    // unlocked when all modules up to and including c.after have all lessons complete
    const idx = COURSE.modules.findIndex(function (m) { return m.id === c.after; });
    if (idx < 0) return true;
    for (let i = 0; i <= idx; i++) {
      const m = COURSE.modules[i];
      const allDone = (m.lessons || []).every(function (l) { return P.completedLessons[l.id]; });
      if (!allDone) return false;
    }
    return true;
  }

  function findModule(id) { return COURSE.modules.find(function (m) { return m.id === id; }); }
  function findLesson(id) {
    for (const m of COURSE.modules) {
      const l = (m.lessons || []).find(function (x) { return x.id === id; });
      if (l) return { module: m, lesson: l };
    }
    return null;
  }

  function viewModule(id) {
    const m = findModule(id);
    if (!m) return viewDashboard();
    let html =
      '<div class="crumb"><a href="#/">Dashboard</a> / Module ' + m.num + "</div>" +
      '<div class="card module-head">' +
      '<div class="mc-num">Module ' + m.num + " · " + esc(m.source) + "</div>" +
      "<h1>" + esc(m.title) + "</h1>" +
      "<p>" + m.summary + "</p>" +
      '<div class="mc-meta"><span>Lesson progress ' + moduleLessonProgress(m) + "%</span>" +
      bar(moduleLessonProgress(m), "") + "</div>" +
      '<div class="mc-meta"><span>Question mastery ' + moduleMastery(m) + "%</span>" +
      bar(moduleMastery(m), "accent") + "</div></div>";

    html += '<ol class="lesson-list">';
    (m.lessons || []).forEach(function (l) {
      const done = P.completedLessons[l.id];
      html +=
        '<li class="card lesson-row ' + (done ? "done" : "") + '">' +
        '<a href="#/lesson/' + l.id + '"><span class="tick">' + (done ? "✓" : "○") + "</span>" +
        '<span class="ll-title">' + esc(l.title) + "</span>" +
        '<span class="ll-meta muted">' + ((l.exercises || []).length) + " exercises · ~" + (l.minutes || 12) + " min</span></a></li>";
    });
    html += "</ol>";

    if ((m.quiz || []).length) {
      const best = P.quizBest[m.id];
      html +=
        '<a class="btn primary block" href="#/quiz/' + m.id + '">Take the Module ' + m.num + " Quiz (" +
        m.quiz.length + " questions)" + (best != null ? " · best " + best + "%" : "") + "</a>";
    }
    main.innerHTML = html;
  }

  function viewLesson(id) {
    const found = findLesson(id);
    if (!found) return viewDashboard();
    const m = found.module, l = found.lesson;
    const lessons = m.lessons;
    const idx = lessons.indexOf(l);
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const nextL = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    let html =
      '<div class="crumb"><a href="#/">Dashboard</a> / <a href="#/module/' + m.id + '">Module ' +
      m.num + "</a> / Lesson</div>";
    html += '<article class="card lesson">';
    html += "<h1>" + esc(l.title) + "</h1>";
    html += '<div class="muted lesson-sub">Module ' + m.num + " · " + esc(m.title) + "</div>";

    html += '<section class="concept"><h2>Concept</h2>' + l.concept + "</section>";

    if (l.terms && l.terms.length) {
      html += '<section class="terms"><h2>Key terms</h2><dl>';
      l.terms.forEach(function (t) {
        html += "<dt>" + esc(t.term) + "</dt><dd>" + t.def + "</dd>";
      });
      html += "</dl></section>";
    }

    if (l.scenario) {
      html +=
        '<section class="scenario"><h2>🎯 Real-world scenario' +
        (l.scenario.title ? ": " + esc(l.scenario.title) : "") + "</h2>" + l.scenario.body + "</section>";
    }

    if (l.takeaways && l.takeaways.length) {
      html += '<section class="takeaways"><h2>Key takeaways</h2><ul>';
      l.takeaways.forEach(function (t) { html += "<li>" + t + "</li>"; });
      html += "</ul></section>";
    }
    html += "</article>";

    const container = el('<div>' + html + "</div>");

    if (l.code && l.code.length) {
      const labWrap = el('<section class="labs-section"><h2 class="section-title">🧪 Interactive Python lab</h2>' +
        '<p class="muted">Edit and run real Python in your browser. The first run downloads the Python runtime (needs internet once); after that it is cached.</p></section>');
      l.code.forEach(function (snippet) { labWrap.appendChild(makeCodeRunner(snippet)); });
      container.appendChild(labWrap);
    }

    if (l.exercises && l.exercises.length) {
      const exWrap = el('<section class="exercises"><h2 class="section-title">Practice exercises</h2></section>');
      exWrap.appendChild(
        renderQuiz(l.exercises, function () {
          /* on done: nothing special — completion handled by button */
        }, { submitLabel: "Check answers", continueLabel: "Re-check" })
      );
      container.appendChild(exWrap);
    }

    // completion + nav
    const navWrap = el('<div class="lesson-nav"></div>');
    const completeBtn = el(
      '<button class="btn ' + (P.completedLessons[l.id] ? "" : "primary") + '">' +
        (P.completedLessons[l.id] ? "✓ Completed (click to unmark)" : "Mark lesson complete") +
        "</button>"
    );
    completeBtn.addEventListener("click", function () {
      P.completedLessons[l.id] = !P.completedLessons[l.id];
      save();
      if (P.completedLessons[l.id] && nextL) location.hash = "#/lesson/" + nextL.id;
      else router();
    });
    navWrap.appendChild(completeBtn);
    const navLinks = el('<div class="lesson-nav-links"></div>');
    if (prev) navLinks.appendChild(el('<a class="btn" href="#/lesson/' + prev.id + '">← ' + esc(prev.title) + "</a>"));
    if (nextL) navLinks.appendChild(el('<a class="btn" href="#/lesson/' + nextL.id + '">' + esc(nextL.title) + " →</a>"));
    else navLinks.appendChild(el('<a class="btn primary" href="#/quiz/' + m.id + '">Module ' + m.num + " Quiz →</a>"));
    navWrap.appendChild(navLinks);
    container.appendChild(navWrap);

    main.innerHTML = "";
    main.appendChild(container);
    window.scrollTo(0, 0);
  }

  function viewQuiz(moduleId) {
    const m = findModule(moduleId);
    if (!m || !(m.quiz || []).length) return viewModule(moduleId);
    const head = el(
      '<div><div class="crumb"><a href="#/">Dashboard</a> / <a href="#/module/' + m.id +
        '">Module ' + m.num + '</a> / Quiz</div><div class="card"><h1>Module ' + m.num +
        " Quiz</h1><p class=\"muted\">" + esc(m.title) + " — " + m.quiz.length +
        " questions. Your best score is saved.</p></div></div>"
    );
    head.appendChild(
      renderQuiz(m.quiz, function (pct) {
        P.quizBest[m.id] = Math.max(P.quizBest[m.id] || 0, pct);
        save();
        location.hash = "#/module/" + m.id;
      }, { submitLabel: "Submit quiz", continueLabel: "Finish & save score" })
    );
    main.innerHTML = "";
    main.appendChild(head);
    window.scrollTo(0, 0);
  }

  function viewCheckpoint(id) {
    const c = (COURSE.checkpoints || []).find(function (x) { return x.id === id; });
    if (!c) return viewDashboard();
    // Build the question pool: explicit questions + sampled from prior modules
    const pool = collectCheckpointQuestions(c);
    const head = el(
      '<div><div class="crumb"><a href="#/">Dashboard</a> / Checkpoint</div>' +
        '<div class="card"><h1>' + esc(c.title) + "</h1><p>" + (c.desc || "") +
        '</p><p class="muted">' + pool.length + " cumulative questions drawn from everything you've covered so far. " +
        "Weighted toward topics you've missed before.</p></div></div>"
    );
    head.appendChild(
      renderQuiz(pool, function (pct) {
        P.checkpointBest[c.id] = Math.max(P.checkpointBest[c.id] || 0, pct);
        save();
        location.hash = "#/";
      }, { submitLabel: "Submit checkpoint", continueLabel: "Finish & save" })
    );
    main.innerHTML = "";
    main.appendChild(head);
    window.scrollTo(0, 0);
  }

  function collectCheckpointQuestions(c) {
    const explicit = (c.questions || []).slice();
    // pool of candidate ids from modules up to c.after
    let candidates = [];
    const idx = c.after ? COURSE.modules.findIndex(function (m) { return m.id === c.after; }) : COURSE.modules.length - 1;
    for (let i = 0; i <= idx; i++) {
      candidates = candidates.concat(moduleQuestionIds(COURSE.modules[i]));
    }
    // weight: prioritize previously-missed, then unseen, then random
    candidates.sort(function (a, b) {
      const sa = statOf(a), sb = statOf(b);
      const wa = (sa.last === "wrong" ? 3 : 0) + (sa.seen === 0 ? 1 : 0);
      const wb = (sb.last === "wrong" ? 3 : 0) + (sb.seen === 0 ? 1 : 0);
      if (wb !== wa) return wb - wa;
      return idHash(a) - idHash(b); // deterministic shuffle, no Math.random
    });
    const want = c.count || 12;
    const sampled = candidates.slice(0, Math.max(0, want - explicit.length)).map(function (qid) { return BANK[qid].q; });
    return explicit.concat(sampled);
  }
  function idHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000;
    return h;
  }

  function viewReview() {
    const queue = reviewQueue();
    let html =
      '<div class="crumb"><a href="#/">Dashboard</a> / Review</div>' +
      '<div class="card"><h1>Spaced Repetition Review</h1>' +
      "<p>This session resurfaces questions you've missed or haven't mastered, across every module. " +
      "Doing this regularly is how the material sticks.</p>";
    if (!queue.length) {
      html +=
        "<p class=\"muted\">Nothing is due right now. Either you haven't answered questions yet, or you've mastered what you've seen. " +
        "Work through some lessons and come back.</p></div>";
      main.innerHTML = html;
      return;
    }
    html += "<p class=\"muted\">" + queue.length + " items queued. This session shows up to 15.</p></div>";
    const sessionIds = queue.slice(0, 15);
    const questions = sessionIds.map(function (qid) { return BANK[qid].q; });
    const head = el("<div>" + html + "</div>");
    head.appendChild(
      renderQuiz(questions, function () { router(); }, { submitLabel: "Check review answers", continueLabel: "Refresh review" })
    );
    main.innerHTML = "";
    main.appendChild(head);
    window.scrollTo(0, 0);
  }

  function viewReset() {
    if (confirm("Reset ALL progress, scores, and review history? This cannot be undone.")) {
      localStorage.removeItem(STORE_KEY);
      load();
      location.hash = "#/";
      router();
    } else {
      location.hash = P.lastRoute || "#/";
    }
  }

  // ---------------------------------------------------------------
  // 7. Sidebar
  // ---------------------------------------------------------------
  function renderSidebar() {
    const nav = document.getElementById("nav");
    let html =
      '<a class="brand" href="#/"><span class="logo">⚡</span><span>ECE + EE Academy</span></a>' +
      '<a class="nav-link" href="#/">Dashboard</a>' +
      '<a class="nav-link" href="#/review">Review <span class="pill" id="reviewPill"></span></a>' +
      '<div class="nav-section">Modules</div>';
    COURSE.modules.forEach(function (m) {
      html +=
        '<a class="nav-link nav-module" href="#/module/' + m.id + '"><span class="nm-num">' +
        m.num + "</span>" + esc(m.title) + "</a>";
    });
    if ((COURSE.checkpoints || []).length) {
      html += '<div class="nav-section">Checkpoints</div>';
      COURSE.checkpoints.forEach(function (c) {
        html += '<a class="nav-link" href="#/checkpoint/' + c.id + '">◆ ' + esc(c.title) + "</a>";
      });
    }
    html += '<div class="nav-section">Account</div>';
    html += '<a class="nav-link danger" href="#/reset">Reset progress</a>';
    nav.innerHTML = html;
  }

  function refreshChrome() {
    const due = reviewQueue().length;
    const pill = document.getElementById("reviewPill");
    if (pill) pill.textContent = due ? due : "";
    document.querySelectorAll("#nav .nav-link").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === location.hash);
    });
  }

  // ---------------------------------------------------------------
  // 8. Router
  // ---------------------------------------------------------------
  function router() {
    const hash = location.hash || "#/";
    P.lastRoute = hash;
    save();
    const parts = hash.replace(/^#\//, "").split("/");
    const route = parts[0];
    if (route === "" ) viewDashboard();
    else if (route === "module") viewModule(parts[1]);
    else if (route === "lesson") viewLesson(parts[1]);
    else if (route === "quiz") viewQuiz(parts[1]);
    else if (route === "checkpoint") viewCheckpoint(parts[1]);
    else if (route === "review") viewReview();
    else if (route === "reset") viewReset();
    else viewDashboard();
    renderMath(document.getElementById("main"));
    refreshChrome();
    // close mobile nav
    document.body.classList.remove("nav-open");
  }

  // ---------------------------------------------------------------
  // 9. Boot
  // ---------------------------------------------------------------
  load();
  renderSidebar();
  window.addEventListener("hashchange", router);
  const menuBtn = document.getElementById("menuBtn");
  if (menuBtn) menuBtn.addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
  router();
})();
