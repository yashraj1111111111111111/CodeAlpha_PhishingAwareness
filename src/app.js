import { EMAIL_RED_FLAGS, QUIZ_QUESTIONS, URL_DRILLS } from "./data.js";

const STORAGE_KEY = "codealpha_phishing_progress_v1";
const MODULE_IDS = ["fundamentals", "email-lab", "urls", "social-eng", "prevention"];

const state = {
  reviewedModules: new Set(),
  inspectedFlags: new Set(),
  bestScore: null,
  currentQuestion: 0,
  score: 0,
  answered: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.reviewedModules)) {
      parsed.reviewedModules.forEach((id) => state.reviewedModules.add(id));
    }
    if (typeof parsed.bestScore === "number") {
      state.bestScore = parsed.bestScore;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        reviewedModules: Array.from(state.reviewedModules),
        bestScore: state.bestScore
      })
    );
  } catch {
    // Ignore storage errors
  }
}

function renderProgress() {
  const count = state.reviewedModules.size;
  const total = MODULE_IDS.length;
  const pct = Math.round((count / total) * 100);
  document.getElementById("modules-progress").textContent = `${count} / ${total}`;
  document.getElementById("modules-progress-bar").style.width = `${pct}%`;

  const bestEl = document.getElementById("best-score");
  bestEl.textContent =
    state.bestScore !== null ? `${state.bestScore} / ${QUIZ_QUESTIONS.length}` : "Not attempted";

  document.querySelectorAll(".btn-mark").forEach((btn) => {
    const mod = btn.dataset.module;
    const done = state.reviewedModules.has(mod);
    btn.classList.toggle("reviewed", done);
    btn.textContent = done ? "Reviewed ✓" : "Mark Reviewed";
  });
}

function setupModuleButtons() {
  document.querySelectorAll(".btn-mark").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mod = btn.dataset.module;
      if (state.reviewedModules.has(mod)) {
        state.reviewedModules.delete(mod);
      } else {
        state.reviewedModules.add(mod);
      }
      saveState();
      renderProgress();
    });
  });
}

function setStrongMessage(container, title, body, useLineBreaks = false) {
  container.textContent = "";
  const strong = document.createElement("strong");
  strong.textContent = title;
  container.appendChild(strong);
  if (useLineBreaks) {
    container.appendChild(document.createElement("br"));
    container.appendChild(document.createElement("br"));
    container.appendChild(document.createTextNode(body));
  } else {
    container.appendChild(document.createTextNode(` ${body}`));
  }
}

function setupEmailLab() {
  const inspectorText = document.getElementById("inspector-text");
  const flagsFound = document.getElementById("flags-found");

  document.querySelectorAll(".hotspot").forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", () => {
      const key = btn.dataset.flag;
      const info = EMAIL_RED_FLAGS[key];
      if (!info) return;

      btn.classList.add("inspected");
      btn.setAttribute("aria-pressed", "true");
      state.inspectedFlags.add(key);
      flagsFound.textContent = `${state.inspectedFlags.size} / ${Object.keys(EMAIL_RED_FLAGS).length}`;
      inspectorText.classList.remove("muted");
      setStrongMessage(inspectorText, info.title, info.detail, true);
    });
  });
}

function setupUrlDrills() {
  const container = document.getElementById("url-drill-container");
  URL_DRILLS.forEach((drill, idx) => {
    const card = document.createElement("article");
    card.className = "card";

    const heading = document.createElement("h3");
    heading.textContent = `URL Check #${idx + 1}`;

    const code = document.createElement("code");
    code.className = "url-display";
    code.textContent = drill.url;

    const btnRow = document.createElement("div");
    const safeBtn = document.createElement("button");
    safeBtn.className = "btn btn-secondary url-check-btn";
    safeBtn.dataset.guess = "safe";
    safeBtn.textContent = "Legitimate";

    const phishBtn = document.createElement("button");
    phishBtn.className = "btn btn-secondary url-check-btn";
    phishBtn.dataset.guess = "phish";
    phishBtn.textContent = "Phishing";
    btnRow.append(safeBtn, phishBtn);

    const feedback = document.createElement("p");
    feedback.className = "muted small url-feedback";
    feedback.style.marginTop = "0.75rem";

    card.append(heading, code, btnRow, feedback);

    [safeBtn, phishBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        const guessedPhish = btn.dataset.guess === "phish";
        const isCorrect = guessedPhish === drill.isPhishing;
        feedback.textContent = `${isCorrect ? "Correct! " : "Not quite. "}${drill.explanation}`;
        feedback.style.color = isCorrect ? "var(--success)" : "var(--danger)";
      });
    });
    container.appendChild(card);
  });
}

function renderQuestion() {
  const q = QUIZ_QUESTIONS[state.currentQuestion];
  state.answered = false;

  document.getElementById("quiz-progress").textContent = `Question ${state.currentQuestion + 1} of ${QUIZ_QUESTIONS.length}`;
  document.getElementById("quiz-live-score").textContent = `Score: ${state.score}`;
  document.getElementById("quiz-question").textContent = q.question;

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.textContent = "";
  const feedbackEl = document.getElementById("quiz-feedback");
  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";

  const nextBtn = document.getElementById("next-question-btn");
  nextBtn.classList.add("hidden");
  nextBtn.textContent =
    state.currentQuestion === QUIZ_QUESTIONS.length - 1 ? "View Final Score" : "Next Question";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleAnswer(idx));
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = QUIZ_QUESTIONS[state.currentQuestion];
  const optionButtons = document.querySelectorAll(".quiz-option");
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  const isCorrect = selectedIndex === q.correctIndex;
  if (isCorrect) {
    state.score += 1;
  }

  document.getElementById("quiz-live-score").textContent = `Score: ${state.score}`;
  const feedbackEl = document.getElementById("quiz-feedback");
  setStrongMessage(feedbackEl, isCorrect ? "Correct!" : "Incorrect.", q.explanation, false);
  feedbackEl.classList.remove("hidden");
  document.getElementById("next-question-btn").classList.remove("hidden");
}

function showFinalResults() {
  document.getElementById("quiz-container").classList.add("hidden");
  const resultEl = document.getElementById("quiz-result");
  resultEl.classList.remove("hidden");

  const total = QUIZ_QUESTIONS.length;
  const pct = Math.round((state.score / total) * 100);
  document.getElementById("final-score-text").textContent = `${state.score} / ${total} (${pct}%)`;

  let msg = "Good effort—review the email and URL modules and try again to aim for 80%+.";
  if (pct >= 90) {
    msg = "Excellent! You demonstrated strong phishing and social engineering awareness.";
  } else if (pct >= 70) {
    msg = "Well done! You spotted most phishing indicators. Review any missed explanations to sharpen your instincts.";
  }
  document.getElementById("final-score-message").textContent = msg;

  if (state.bestScore === null || state.score > state.bestScore) {
    state.bestScore = state.score;
    saveState();
    renderProgress();
  }
}

function restartQuiz() {
  state.currentQuestion = 0;
  state.score = 0;
  document.getElementById("quiz-result").classList.add("hidden");
  document.getElementById("quiz-container").classList.remove("hidden");
  renderQuestion();
}

function init() {
  loadState();
  renderProgress();
  setupModuleButtons();
  setupEmailLab();
  setupUrlDrills();
  renderQuestion();

  document.getElementById("next-question-btn").addEventListener("click", () => {
    if (state.currentQuestion < QUIZ_QUESTIONS.length - 1) {
      state.currentQuestion += 1;
      renderQuestion();
    } else {
      showFinalResults();
    }
  });

  document.getElementById("restart-quiz-btn").addEventListener("click", restartQuiz);
  document.getElementById("retake-quiz-btn").addEventListener("click", restartQuiz);
}

init();
