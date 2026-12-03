/* Module Dashboard Sinh viên & Phân tích năng lực Giảng viên */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();

  const svSummary = document.getElementById("student-dashboard-stats");
  const svSubmissions = document.getElementById("student-recent-submissions");
  if (svSummary && svSubmissions) {
    const authUser = window.CodeSkillAPI.getAuthUser();
    const me = db.users.find((u) => u.id === authUser.id) || db.users[0];
    const mySubs = db.submissions.filter((s) => s.userId === me.id);
    const approvedCount = mySubs.filter((s) => s.status === "approved").length;

    svSummary.innerHTML = `
      <div class="card"><div class="page-subtitle">Tổng XP</div><strong class="mono" style="font-size:26px;color:var(--primary);">${me.xp || 210} XP</strong></div>
      <div class="card"><div class="page-subtitle">Chuỗi học</div><strong class="mono" style="font-size:26px;color:var(--warning);">${me.streak || 6} ngày</strong></div>
      <div class="card"><div class="page-subtitle">Bài đã nộp</div><strong class="mono" style="font-size:26px;">${mySubs.length} bài</strong></div>
      <div class="card"><div class="page-subtitle">Được duyệt</div><strong class="mono" style="font-size:26px;color:var(--success);">${approvedCount} bài</strong></div>
    `;

    svSubmissions.innerHTML =
      mySubs.length === 0
        ? `<tr><td colspan="4">Bạn chưa nộp bài nào. Hãy vào mục Danh sách bài tập để bắt đầu!</td></tr>`
        : mySubs
            .map((s) => {
              const prob = db.problems.find((p) => p.id === s.problemId);
              const badgeClass =
                s.status === "approved" ? "badge-green" : s.status === "rejected" ? "badge-red" : "badge-amber";
              const statusText =
                s.status === "approved" ? "Đã duyệt" : s.status === "rejected" ? "Bị từ chối" : "Đang chờ";
              return `
                <tr>
                  <td>${window.CodeSkillUI.escapeHtml(prob ? prob.title : s.problemId)}</td>
                  <td class="mono">${s.score}/100</td>
                  <td><span class="badge ${badgeClass}">${statusText}</span></td>
                  <td><a class="btn btn-secondary btn-sm" href="student-test-result.html?submissionId=${s.id}">Xem test</a></td>
                </tr>
              `;
            })
            .join("");
  }

  const analysisWrap = document.getElementById("teacher-topic-analysis");
  if (analysisWrap) {
    analysisWrap.innerHTML = db.topics
      .map((topic) => {
        const topicProblems = db.problems.filter((p) => p.topicId === topic.id);
        const topicSubs = db.submissions.filter((s) => topicProblems.some((p) => p.id === s.problemId));
        const avgScore =
          topicSubs.length > 0
            ? Math.round(topicSubs.reduce((acc, cur) => acc + cur.score, 0) / topicSubs.length)
            : 0;
        return `
          <div class="card">
            <div class="flex-between">
              <strong>${window.CodeSkillUI.escapeHtml(topic.name)}</strong>
              <span class="badge badge-cyan mono">${avgScore}% đạt</span>
            </div>
            <p class="page-subtitle mt-16">${topicProblems.length} bài tập · ${topicSubs.length} lượt nộp</p>
            <div style="height:8px;border-radius:999px;background:var(--bg-elevated);margin-top:10px;overflow:hidden;">
              <div style="height:100%;width:${avgScore}%;background:linear-gradient(90deg,#22d3ee,#a78bfa);"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }
});
