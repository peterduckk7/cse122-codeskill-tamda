/* Module Trắc nghiệm thuật toán cho Sinh viên */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();
  const listEl = document.getElementById("quiz-list-container");
  const scoreBadge = document.getElementById("quiz-score-badge");
  const submitQuizBtn = document.getElementById("btn-submit-quiz");

  if (!listEl) return;

  const picked = {};

  function renderQuiz(showFeedback = false) {
    listEl.innerHTML = db.quizQuestions
      .map(
        (q, idx) => `
        <article class="card mb-16">
          <p style="font-weight:600;margin-top:0;">Câu ${idx + 1}. ${window.CodeSkillUI.escapeHtml(q.question)}</p>
          <div class="grid-2">
            ${q.options
              .map((opt, optIdx) => {
                const isSelected = picked[q.id] === optIdx;
                let border = "var(--border-subtle)";
                if (showFeedback) {
                  if (optIdx === q.correctIndex) border = "var(--success)";
                  else if (isSelected) border = "var(--danger)";
                } else if (isSelected) {
                  border = "var(--primary)";
                }
                return `
                  <button type="button" class="btn btn-secondary quiz-opt-btn" data-qid="${q.id}" data-idx="${optIdx}" style="justify-content:flex-start;border-color:${border};">
                    ${window.CodeSkillUI.escapeHtml(opt)}
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            showFeedback
              ? `<p class="mt-16" style="font-size:13px;color:var(--text-secondary);"><strong>Giải thích:</strong> ${window.CodeSkillUI.escapeHtml(q.explanation)}</p>`
              : ""
          }
        </article>
      `
      )
      .join("");

    document.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        picked[btn.dataset.qid] = Number(btn.dataset.idx);
        renderQuiz(false);
      });
    });
  }

  if (submitQuizBtn) {
    submitQuizBtn.addEventListener("click", () => {
      const correct = db.quizQuestions.filter((q) => picked[q.id] === q.correctIndex).length;
      if (scoreBadge) {
        scoreBadge.textContent = `Đúng ${correct}/${db.quizQuestions.length} câu (+${correct * 5} XP)`;
        scoreBadge.className = `badge ${correct === db.quizQuestions.length ? "badge-green" : "badge-cyan"}`;
      }
      renderQuiz(true);
      window.CodeSkillUI.showToast(`Hoàn thành quiz: đúng ${correct}/${db.quizQuestions.length} câu!`, "green");
    });
  }

  renderQuiz(false);
});
