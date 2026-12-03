/* Module Quản trị viên: Quản lý người dùng & Cấu hình ngôn ngữ/chủ đề */
document.addEventListener("DOMContentLoaded", async () => {
  const db = await window.CodeSkillAPI.initDb();

  /* 1. Quản lý tài khoản (admin-user-management.html) */
  const userTbody = document.getElementById("admin-users-tbody");
  const userForm = document.getElementById("admin-user-form");
  if (userTbody && userForm) {
    function renderUsers() {
      userTbody.innerHTML = db.users
        .map(
          (u) => `
          <tr>
            <td><strong>${window.CodeSkillUI.escapeHtml(u.name)}</strong><br><span style="font-size:12px;color:var(--text-secondary);">${window.CodeSkillUI.escapeHtml(u.email)}</span></td>
            <td class="mono">${window.CodeSkillUI.escapeHtml(u.studentCode)}</td>
            <td><span class="badge badge-violet">${u.role}</span></td>
            <td><span class="badge ${u.status === "disabled" ? "badge-red" : "badge-green"}">${u.status === "disabled" ? "Vô hiệu hóa" : "Hoạt động"}</span></td>
            <td>
              <button type="button" class="btn btn-secondary btn-sm toggle-user-btn" data-id="${u.id}">
                ${u.status === "disabled" ? "Kích hoạt" : "Vô hiệu hóa"}
              </button>
            </td>
          </tr>
        `
        )
        .join("");

      document.querySelectorAll(".toggle-user-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const u = db.users.find((item) => item.id === btn.dataset.id);
          if (!u) return;
          u.status = u.status === "disabled" ? "active" : "disabled";
          window.CodeSkillAPI.saveDb(db);
          renderUsers();
          window.CodeSkillUI.showToast("Đã cập nhật trạng thái tài khoản!", "cyan");
        });
      });
    }

    userForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("ad-user-name").value.trim();
      const email = document.getElementById("ad-user-email").value.trim();
      const code = document.getElementById("ad-user-code").value.trim();
      const role = document.getElementById("ad-user-role").value;
      if (!name || !email.includes("@")) {
        window.CodeSkillUI.showToast("Họ tên và Email hợp lệ là bắt buộc.", "red");
        return;
      }
      db.users.unshift({
        id: window.CodeSkillAPI.makeId("u"),
        name,
        email,
        studentCode: code || "SV-MOI",
        role,
        status: "active",
        xp: 0,
        streak: 0
      });
      window.CodeSkillAPI.saveDb(db);
      userForm.reset();
      renderUsers();
      window.CodeSkillUI.showToast("Đã thêm tài khoản mới!", "green");
    });

    renderUsers();
  }

  /* 2. Cấu hình ngôn ngữ & chủ đề (admin-problem-config.html) */
  const langBody = document.getElementById("admin-lang-tbody");
  const topicBody = document.getElementById("admin-topic-tbody");
  const topicForm = document.getElementById("admin-topic-form");
  if (langBody && topicBody) {
    function renderConfig() {
      langBody.innerHTML = db.languages
        .map(
          (l) => `
          <tr>
            <td><strong>${window.CodeSkillUI.escapeHtml(l.name)}</strong></td>
            <td class="mono">${window.CodeSkillUI.escapeHtml(l.version)}</td>
            <td><span class="badge ${l.status === "archived" ? "badge-red" : "badge-green"}">${l.status === "archived" ? "Lưu trữ" : "Hoạt động"}</span></td>
            <td><button type="button" class="btn btn-secondary btn-sm toggle-lang-btn" data-id="${l.id}">${l.status === "archived" ? "Mở lại" : "Lưu trữ"}</button></td>
          </tr>
        `
        )
        .join("");

      topicBody.innerHTML = db.topics
        .map(
          (t) => `
          <tr>
            <td><strong>${window.CodeSkillUI.escapeHtml(t.name)}</strong></td>
            <td class="mono">${window.CodeSkillUI.escapeHtml(t.slug)}</td>
            <td><span class="badge ${t.status === "archived" ? "badge-red" : "badge-green"}">${t.status === "archived" ? "Lưu trữ" : "Hoạt động"}</span></td>
            <td><button type="button" class="btn btn-secondary btn-sm toggle-topic-btn" data-id="${t.id}">${t.status === "archived" ? "Mở lại" : "Lưu trữ"}</button></td>
          </tr>
        `
        )
        .join("");

      document.querySelectorAll(".toggle-lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = db.languages.find((l) => l.id === btn.dataset.id);
          if (!item) return;
          item.status = item.status === "archived" ? "active" : "archived";
          window.CodeSkillAPI.saveDb(db);
          renderConfig();
        });
      });

      document.querySelectorAll(".toggle-topic-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = db.topics.find((t) => t.id === btn.dataset.id);
          if (!item) return;
          item.status = item.status === "archived" ? "active" : "archived";
          window.CodeSkillAPI.saveDb(db);
          renderConfig();
        });
      });
    }

    if (topicForm) {
      topicForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("ad-topic-name").value.trim();
        if (name.length < 3) {
          window.CodeSkillUI.showToast("Tên chủ đề phải có ít nhất 3 ký tự.", "red");
          return;
        }
        db.topics.push({
          id: window.CodeSkillAPI.makeId("top"),
          name,
          slug: name.toLowerCase().replace(/\s+/g, "-"),
          status: "active"
        });
        window.CodeSkillAPI.saveDb(db);
        topicForm.reset();
        renderConfig();
        window.CodeSkillUI.showToast("Đã thêm chủ đề mới!", "green");
      });
    }

    renderConfig();
  }
});
