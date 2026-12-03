/* Module Giảng viên: Quản lý bài tập, Cấu hình bộ test & Chấm bài nộp */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();

  /* 1. Quản lý bài tập (teacher-problem-manage.html) */
  const probTableBody = document.getElementById("teacher-problem-tbody");
  const probForm = document.getElementById("teacher-problem-form");
  if (probTableBody && probForm) {
    function renderProblems() {
      if (db.problems.length === 0) {
        probTableBody.innerHTML = `<tr><td colspan="5">Chưa có bài tập nào. Hãy tạo bài mới ở trên.</td></tr>`;
        return;
      }
      probTableBody.innerHTML = db.problems
        .map((p) => {
          const topic = db.topics.find((t) => t.id === p.topicId);
          return `
            <tr>
              <td><strong>${window.CodeSkillUI.escapeHtml(p.title)}</strong></td>
              <td>${window.CodeSkillUI.escapeHtml(topic ? topic.name : p.topicId)}</td>
              <td><span class="badge badge-cyan">${p.difficulty}</span></td>
              <td><span class="badge ${p.status === "archived" ? "badge-red" : "badge-green"}">${p.status === "archived" ? "Đã lưu trữ" : "Đang mở"}</span></td>
              <td>
                <button type="button" class="btn btn-secondary btn-sm toggle-arch-btn" data-id="${p.id}">
                  ${p.status === "archived" ? "Mở lại" : "Lưu trữ"}
                </button>
              </td>
            </tr>
          `;
        })
        .join("");

      document.querySelectorAll(".toggle-arch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = db.problems.find((item) => item.id === btn.dataset.id);
          if (!target) return;
          target.status = target.status === "archived" ? "active" : "archived";
          window.CodeSkillAPI.saveDb(db);
          renderProblems();
          window.CodeSkillUI.showToast("Đã cập nhật trạng thái bài tập!", "cyan");
        });
      });
    }

    const topicSel = document.getElementById("prob-topic-input");
    if (topicSel) {
      topicSel.innerHTML = db.topics.map((t) => `<option value="${t.id}">${t.name}</option>`).join("");
    }

    probForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("prob-title-input").value.trim();
      const statement = document.getElementById("prob-stmt-input").value.trim();
      const difficulty = document.getElementById("prob-diff-input").value;
      const topicId = document.getElementById("prob-topic-input").value;
      if (title.length < 5 || statement.length < 10) {
        window.CodeSkillUI.showToast("Tiêu đề (>=5 ký tự) và đề bài (>=10 ký tự) là bắt buộc.", "red");
        return;
      }
      db.problems.unshift({
        id: window.CodeSkillAPI.makeId("prob"),
        title,
        topicId,
        languageId: "lang-js",
        difficulty,
        status: "active",
        xp: difficulty === "Khó" ? 20 : 10,
        statement,
        starterCode: "function solve(n) {\n  return n;\n}",
        solutionLines: [{ line: 1, code: "function solve(n) { return n; }", explain: "Đáp án mẫu cơ bản." }],
        traceSteps: [{ step: 1, line: 1, vars: { n: 5 }, note: "Trả về đầu vào n" }]
      });
      window.CodeSkillAPI.saveDb(db);
      probForm.reset();
      renderProblems();
      window.CodeSkillUI.showToast("Đã thêm bài tập mới thành công!", "green");
    });

    renderProblems();
  }

  /* 2. Cấu hình bộ test (teacher-test-case-build.html) */
  const tcTableBody = document.getElementById("teacher-testcase-tbody");
  const tcForm = document.getElementById("teacher-testcase-form");
  if (tcTableBody && tcForm) {
    const probSel = document.getElementById("tc-problem-select");
    probSel.innerHTML = db.problems.map((p) => `<option value="${p.id}">${p.title}</option>`).join("");

    function renderCases() {
      const filtered = db.testCases.filter((tc) => tc.problemId === probSel.value);
      tcTableBody.innerHTML =
        filtered.length === 0
          ? `<tr><td colspan="4">Bài này chưa có test-case nào.</td></tr>`
          : filtered
              .map(
                (tc) => `
                <tr>
                  <td class="mono">${window.CodeSkillUI.escapeHtml(tc.input)}</td>
                  <td class="mono">${window.CodeSkillUI.escapeHtml(tc.expectedOutput)}</td>
                  <td><span class="badge ${tc.isPublic ? "badge-cyan" : "badge-amber"}">${tc.isPublic ? "Công khai" : "Test ẩn"}</span></td>
                  <td><button type="button" class="btn btn-danger btn-sm del-tc-btn" data-id="${tc.id}">Xóa</button></td>
                </tr>
              `
              )
              .join("");

      document.querySelectorAll(".del-tc-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          db.testCases = db.testCases.filter((t) => t.id !== btn.dataset.id);
          window.CodeSkillAPI.saveDb(db);
          renderCases();
          window.CodeSkillUI.showToast("Đã xóa test-case.", "cyan");
        });
      });
    }

    probSel.addEventListener("change", renderCases);
    tcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("tc-input-val").value.trim();
      const expected = document.getElementById("tc-expected-val").value.trim();
      const isPublic = document.getElementById("tc-public-val").value === "true";
      if (!input || !expected) {
        window.CodeSkillUI.showToast("Vui lòng nhập đầy đủ Input và Expected Output.", "red");
        return;
      }
      db.testCases.push({
        id: window.CodeSkillAPI.makeId("tc"),
        problemId: probSel.value,
        input,
        expectedOutput: expected,
        isPublic
      });
      window.CodeSkillAPI.saveDb(db);
      tcForm.reset();
      renderCases();
      window.CodeSkillUI.showToast("Đã thêm test-case mới!", "green");
    });

    renderCases();
  }

  /* 3. Chấm bài nộp (teacher-grading.html) */
  const gradeBody = document.getElementById("teacher-grading-tbody");
  if (gradeBody) {
    function renderGrading() {
      gradeBody.innerHTML = db.submissions
        .map((sub) => {
          const sv = db.users.find((u) => u.id === sub.userId);
          const prob = db.problems.find((p) => p.id === sub.problemId);
          const badgeClass =
            sub.status === "approved" ? "badge-green" : sub.status === "rejected" ? "badge-red" : "badge-amber";
          const statusLabel =
            sub.status === "approved" ? "Đã duyệt" : sub.status === "rejected" ? "Bị từ chối" : "Đang chờ";
          return `
            <tr>
              <td>${window.CodeSkillUI.escapeHtml(sv ? sv.name : sub.userId)}</td>
              <td>${window.CodeSkillUI.escapeHtml(prob ? prob.title : sub.problemId)}</td>
              <td class="mono">${sub.score}/100</td>
              <td><span class="badge ${badgeClass}">${statusLabel}</span></td>
              <td class="flex-gap">
                <button type="button" class="btn btn-primary btn-sm grade-btn" data-id="${sub.id}" data-status="approved">Duyệt</button>
                <button type="button" class="btn btn-danger btn-sm grade-btn" data-id="${sub.id}" data-status="rejected">Từ chối</button>
              </td>
            </tr>
          `;
        })
        .join("");

      document.querySelectorAll(".grade-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = db.submissions.find((s) => s.id === btn.dataset.id);
          if (!target) return;
          target.status = btn.dataset.status;
          target.teacherNote =
            btn.dataset.status === "approved" ? "Giảng viên xác nhận đạt." : "Cần kiểm tra lại ca biên.";
          window.CodeSkillAPI.saveDb(db);
          renderGrading();
          window.CodeSkillUI.showToast("Đã cập nhật kết quả chấm bài!", "green");
        });
      });
    }
    renderGrading();
  }
});
