/* Module Cách 3 (Giải thích từng dòng) & Cách 4 (Tracing từng bước biến đổi biến) */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();
  const selectEl = document.getElementById("explain-problem-select");
  const linesWrap = document.getElementById("explain-lines-wrap");
  const traceVarsEl = document.getElementById("trace-vars-box");
  const traceNoteEl = document.getElementById("trace-step-note");
  const stepLabelEl = document.getElementById("trace-step-label");
  const btnPrev = document.getElementById("btn-trace-prev");
  const btnNext = document.getElementById("btn-trace-next");
  const btnAuto = document.getElementById("btn-trace-auto");

  if (!selectEl || !linesWrap) return;

  selectEl.innerHTML = db.problems
    .map((p) => `<option value="${p.id}">${p.title}</option>`)
    .join("");

  let currentStepIdx = 0;
  let autoTimer = null;

  function renderExplainAndTrace() {
    const prob = db.problems.find((p) => p.id === selectEl.value) || db.problems[0];
    if (!prob) return;
    const steps = prob.traceSteps || [];
    if (currentStepIdx >= steps.length) currentStepIdx = 0;
    const activeTrace = steps[currentStepIdx];

    linesWrap.innerHTML = (prob.solutionLines || [])
      .map((item) => {
        const isActive = activeTrace && activeTrace.line === item.line;
        return `
          <div class="explain-row ${isActive ? "is-active" : ""}">
            <span class="mono" style="color:var(--text-secondary);font-size:12px;">Dòng ${item.line}</span>
            <code class="mono" style="font-size:13px;">${window.CodeSkillUI.highlightCodeHtml(item.code)}</code>
            <span class="explain-desc" style="font-size:13px;color:var(--text-secondary);">${window.CodeSkillUI.escapeHtml(item.explain)}</span>
          </div>
        `;
      })
      .join("");

    if (activeTrace && traceVarsEl && traceNoteEl && stepLabelEl) {
      stepLabelEl.textContent = `Bước ${currentStepIdx + 1}/${steps.length} · Dòng ${activeTrace.line}`;
      traceNoteEl.textContent = activeTrace.note;
      traceVarsEl.innerHTML = Object.entries(activeTrace.vars)
        .map(
          ([k, v]) => `
            <div class="card card-elevated" style="padding:10px 14px;">
              <div style="font-size:11px;color:var(--text-secondary);" class="mono">${window.CodeSkillUI.escapeHtml(k)}</div>
              <div style="font-size:16px;font-weight:700;color:var(--primary);" class="mono">${window.CodeSkillUI.escapeHtml(String(v))}</div>
            </div>
          `
        )
        .join("");
    }
  }

  selectEl.addEventListener("change", () => {
    currentStepIdx = 0;
    clearInterval(autoTimer);
    renderExplainAndTrace();
  });

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentStepIdx > 0) currentStepIdx--;
      renderExplainAndTrace();
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      const prob = db.problems.find((p) => p.id === selectEl.value) || db.problems[0];
      const steps = prob ? prob.traceSteps || [] : [];
      currentStepIdx = (currentStepIdx + 1) % Math.max(1, steps.length);
      renderExplainAndTrace();
    });
  }

  if (btnAuto) {
    btnAuto.addEventListener("click", () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        btnAuto.textContent = "Tự động chạy";
        return;
      }
      btnAuto.textContent = "Tạm dừng";
      autoTimer = setInterval(() => {
        const prob = db.problems.find((p) => p.id === selectEl.value) || db.problems[0];
        const steps = prob ? prob.traceSteps || [] : [];
        currentStepIdx = (currentStepIdx + 1) % Math.max(1, steps.length);
        renderExplainAndTrace();
      }, 1200);
    });
  }

  renderExplainAndTrace();
});
