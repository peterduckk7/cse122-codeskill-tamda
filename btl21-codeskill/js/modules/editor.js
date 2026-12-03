/* Module Cách 1 (Editor tô màu cú pháp, đếm dòng) & Cách 2 (Chạy test từng ca đạt/không đạt) */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();
  const params = new URLSearchParams(window.location.search);
  const problemSelect = document.getElementById("editor-problem-select");
  const codeInput = document.getElementById("code-editor-textarea");
  const lineNumbers = document.getElementById("editor-line-numbers");
  const syntaxPreview = document.getElementById("syntax-preview-code");
  const problemStatement = document.getElementById("editor-problem-statement");
  const runBtn = document.getElementById("btn-run-tests");
  const submitBtn = document.getElementById("btn-submit-code");
  const resetBtn = document.getElementById("btn-reset-code");
  const charCountEl = document.getElementById("editor-char-count");
  const resultsBox = document.getElementById("editor-inline-results");

  if (!problemSelect || !codeInput) return;

  const activeProblems = db.problems.filter((p) => p.status !== "archived");
  problemSelect.innerHTML = activeProblems
    .map((p) => `<option value="${p.id}">${p.title} (${p.difficulty})</option>`)
    .join("");

  const requestedId = params.get("problemId");
  if (requestedId && activeProblems.some((p) => p.id === requestedId)) {
    problemSelect.value = requestedId;
  }

  function syncEditorVisual() {
    const val = codeInput.value;
    const lines = val.split("\n");
    if (lineNumbers) {
      lineNumbers.innerHTML = lines.map((_, idx) => idx + 1).join("<br>");
    }
    if (syntaxPreview) {
      syntaxPreview.innerHTML = window.CodeSkillUI.highlightCodeHtml(val);
    }
    if (charCountEl) {
      charCountEl.textContent = `${lines.length} dòng · ${val.length} ký tự`;
    }
  }

  function loadSelectedProblem() {
    const prob = activeProblems.find((p) => p.id === problemSelect.value) || activeProblems[0];
    if (!prob) return;
    if (problemStatement) problemStatement.textContent = prob.statement;
    codeInput.value = prob.starterCode || "";
    syncEditorVisual();
    if (resultsBox) {
      resultsBox.innerHTML = `<p class="page-subtitle">Nhấn <strong>Chạy kiểm thử</strong> để kiểm tra từng test-case.</p>`;
    }
  }

  /* Tự động đóng ngoặc đơn/nhọn/vuông khi gõ */
  codeInput.addEventListener("keydown", (e) => {
    const pairs = { "(": ")", "{": "}", "[": "]" };
    if (pairs[e.key]) {
      const start = codeInput.selectionStart;
      const end = codeInput.selectionEnd;
      e.preventDefault();
      codeInput.value =
        codeInput.value.slice(0, start) + e.key + pairs[e.key] + codeInput.value.slice(end);
      codeInput.selectionStart = codeInput.selectionEnd = start + 1;
      syncEditorVisual();
    }
  });

  codeInput.addEventListener("input", syncEditorVisual);
  problemSelect.addEventListener("change", loadSelectedProblem);

  function evaluateTestCases(prob, userCode) {
    const cases = db.testCases.filter((tc) => tc.problemId === prob.id);
    const outputs = [];
    for (const tc of cases) {
      const t0 = performance.now();
      try {
        const parsedArg = JSON.parse(tc.input);
        const runner = new Function("arg", `"use strict";\n${userCode}\nreturn solve(arg);`);
        const actual = runner(parsedArg);
        const actualStr = String(actual);
        const passed = actualStr === String(tc.expectedOutput);
        outputs.push({
          testCaseId: tc.id,
          input: tc.input,
          expected: tc.expectedOutput,
          actual: actualStr,
          passed,
          runtimeMs: Math.max(1, Math.round(performance.now() - t0))
        });
      } catch (err) {
        outputs.push({
          testCaseId: tc.id,
          input: tc.input,
          expected: tc.expectedOutput,
          actual: `Lỗi: ${err.message}`,
          passed: false,
          runtimeMs: 0
        });
      }
    }
    return outputs;
  }

  function renderResults(outputs) {
    if (!resultsBox) return;
    if (outputs.length === 0) {
      resultsBox.innerHTML = `<div class="state-box">Bài tập này chưa có test-case.</div>`;
      return;
    }
    const passedCount = outputs.filter((o) => o.passed).length;
    resultsBox.innerHTML = `
      <div class="flex-between mb-16">
        <strong>Kết quả: ${passedCount}/${outputs.length} test đạt</strong>
        <span class="badge ${passedCount === outputs.length ? "badge-green" : "badge-red"}">
          ${passedCount === outputs.length ? "Đạt tất cả" : "Cần sửa lỗi"}
        </span>
      </div>
      ${outputs
        .map(
          (o, idx) => `
          <div class="card card-elevated mb-16" style="padding:12px;">
            <div class="flex-between">
              <span class="mono" style="font-size:12px;">Test #${idx + 1} · Input: ${window.CodeSkillUI.escapeHtml(o.input)}</span>
              <span class="badge ${o.passed ? "badge-green" : "badge-red"}">${o.passed ? "Đạt" : "Không đạt"}</span>
            </div>
            <div class="mono mt-16" style="font-size:12px;color:var(--text-secondary);">
              Mong đợi: <strong style="color:var(--text-primary);">${window.CodeSkillUI.escapeHtml(o.expected)}</strong> |
              Thực tế: <strong style="color:${o.passed ? "var(--success)" : "var(--danger)"};">${window.CodeSkillUI.escapeHtml(o.actual)}</strong>
            </div>
          </div>`
        )
        .join("")}
    `;
  }

  if (runBtn) {
    runBtn.addEventListener("click", () => {
      const prob = activeProblems.find((p) => p.id === problemSelect.value);
      if (!prob) return;
      if (!codeInput.value.trim()) {
        window.CodeSkillUI.showToast("Vui lòng nhập mã nguồn trước khi chạy!", "red");
        return;
      }
      const outputs = evaluateTestCases(prob, codeInput.value);
      renderResults(outputs);
      window.CodeSkillUI.showToast("Đã chạy kiểm thử bộ test!", "cyan");
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const prob = activeProblems.find((p) => p.id === problemSelect.value);
      if (!prob) return;
      const outputs = evaluateTestCases(prob, codeInput.value);
      renderResults(outputs);
      const passedCount = outputs.filter((o) => o.passed).length;
      const score = outputs.length > 0 ? Math.round((passedCount / outputs.length) * 100) : 0;
      const user = window.CodeSkillAPI.getAuthUser();
      const subId = window.CodeSkillAPI.makeId("sub");

      db.submissions.unshift({
        id: subId,
        userId: user.id || "u-sv3",
        problemId: prob.id,
        languageId: prob.languageId,
        code: codeInput.value,
        status: "pending",
        score,
        teacherNote: "",
        createdAt: window.CodeSkillAPI.nowIso()
      });

      outputs.forEach((o) => {
        db.submissionResults.push({
          id: window.CodeSkillAPI.makeId("sr"),
          submissionId: subId,
          testCaseId: o.testCaseId,
          passed: o.passed,
          actualOutput: o.actual,
          runtimeMs: o.runtimeMs
        });
      });

      window.CodeSkillAPI.saveDb(db);
      localStorage.setItem("btl21:lastSubmissionId", subId);
      window.CodeSkillUI.showToast(`Đã nộp bài (${score}/100 điểm). Đang chuyển xem chi tiết!`, "green");
      setTimeout(() => {
        window.location.href = `student-test-result.html?submissionId=${subId}`;
      }, 650);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", loadSelectedProblem);
  }

  loadSelectedProblem();
});
