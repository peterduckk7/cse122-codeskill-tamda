/* Điều hướng dùng chung, chuyển Dark/Light, Toast thông báo & Vai trò hiện tại */
(function (global) {
  const THEME_KEY = "btl21:codeskill:theme";

  const ROLE_NAVS = {
    visitor: [
      { href: "index.html", label: "Trang chủ" },
      { href: "visitor-problem-overview.html", label: "Thư viện bài tập" },
      { href: "visitor-problem-statements.html", label: "Đề bài mẫu" },
      { href: "visitor-topic-feedback.html", label: "Góp ý chủ đề" }
    ],
    student: [
      { href: "student-dashboard.html", label: "Bảng điều khiển" },
      { href: "student-problem-list.html", label: "Danh sách bài tập" },
      { href: "student-code-editor.html", label: "Soạn thảo Code" },
      { href: "student-test-result.html", label: "Kết quả Test" },
      { href: "student-code-explain.html", label: "Giải thích & Tracing" },
      { href: "student-program-quiz.html", label: "Trắc nghiệm" }
    ],
    teacher: [
      { href: "teacher-dashboard.html", label: "Tổng quan lớp" },
      { href: "teacher-problem-manage.html", label: "Quản lý bài tập" },
      { href: "teacher-test-case-build.html", label: "Cấu hình Test" },
      { href: "teacher-grading.html", label: "Chấm bài" },
      { href: "teacher-analysis.html", label: "Phân tích năng lực" }
    ],
    admin: [
      { href: "admin-dashboard.html", label: "Tổng quan QT" },
      { href: "admin-user-management.html", label: "Người dùng" },
      { href: "admin-problem-config.html", label: "Cấu hình hệ thống" }
    ]
  };

  const ROLE_LABEL = {
    visitor: "Khách",
    student: "Sinh viên",
    teacher: "Giảng viên",
    admin: "Quản trị viên"
  };

  function detectCurrentRole() {
    const file = window.location.pathname.split("/").pop() || "index.html";
    if (file.startsWith("visitor-")) return "visitor";
    if (file.startsWith("student-")) return "student";
    if (file.startsWith("teacher-")) return "teacher";
    if (file.startsWith("admin-")) return "admin";
    return global.CodeSkillAPI ? global.CodeSkillAPI.getAuthUser().role || "student" : "student";
  }

  function applyTheme(theme) {
    document.body.classList.toggle("theme-light", theme === "light");
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.textContent = theme === "light" ? "Giao diện Tối" : "Giao diện Sáng";
  }

  function renderChrome() {
    const header = document.getElementById("app-header");
    const footer = document.getElementById("app-footer");
    const role = detectCurrentRole();
    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navItems = ROLE_NAVS[role] || ROLE_NAVS.student;

    if (header) {
      header.className = "site-header";
      header.innerHTML = `
        <div class="container header-inner">
          <a href="index.html" class="brand-logo">
            <span class="brand-mark">&lt;/&gt;</span>
            <span>CodeSkill</span>
            <span class="badge badge-cyan">${ROLE_LABEL[role]}</span>
          </a>
          <nav class="main-nav" aria-label="Điều hướng theo vai trò">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="nav-link ${currentFile === item.href ? "active" : ""}">${item.label}</a>`
              )
              .join("")}
          </nav>
          <div class="header-actions">
            <select id="role-quick-switch" class="select" aria-label="Chuyển nhanh vai trò demo" style="width:auto;padding:6px 10px;font-size:12px;">
              <option value="visitor-problem-overview.html" ${role === "visitor" ? "selected" : ""}>Khách</option>
              <option value="student-dashboard.html" ${role === "student" ? "selected" : ""}>Sinh viên</option>
              <option value="teacher-dashboard.html" ${role === "teacher" ? "selected" : ""}>Giảng viên</option>
              <option value="admin-dashboard.html" ${role === "admin" ? "selected" : ""}>Quản trị viên</option>
            </select>
            <button type="button" id="theme-toggle-btn" class="btn btn-secondary btn-sm">Giao diện Sáng</button>
          </div>
        </div>
      `;

      const switcher = document.getElementById("role-quick-switch");
      if (switcher) {
        switcher.addEventListener("change", (e) => {
          window.location.href = e.target.value;
        });
      }
      const themeBtn = document.getElementById("theme-toggle-btn");
      if (themeBtn) {
        themeBtn.addEventListener("click", () => {
          const isLight = document.body.classList.contains("theme-light");
          applyTheme(isLight ? "dark" : "light");
        });
      }
    }

    if (footer) {
      footer.className = "site-footer";
      footer.innerHTML = `
        <div class="container flex-between">
          <div>
            <strong>CodeSkill · BTL-21 (CSE122)</strong> — Nhóm Tam Đa (Vũ Thế Đan · Trần Văn Cường · Đinh Văn Đức)
          </div>
          <div class="flex-gap">
            <a href="index.html">Trang chủ</a>
            <a href="login.html">Đăng nhập</a>
            <a href="student-code-editor.html">Editor</a>
            <a href="teacher-grading.html">Chấm bài</a>
          </div>
        </div>
      `;
    }

    const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(savedTheme);
  }

  function showToast(message, tone = "cyan") {
    let stack = document.getElementById("toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toast-stack";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.style.borderColor =
      tone === "green"
        ? "rgba(52,211,153,0.5)"
        : tone === "red"
          ? "rgba(248,113,113,0.5)"
          : "rgba(34,211,238,0.5)";
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightCodeHtml(code) {
    const escaped = escapeHtml(code);
    return escaped
      .replace(/(\/\/[^\n]*)/g, '<span class="tok-cmt">$1</span>')
      .replace(/(&quot;[^&]*&quot;|'[^']*')/g, '<span class="tok-str">$1</span>')
      .replace(/\b(function|let|const|var|if|else|for|of|return|true|false)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  }

  document.addEventListener("DOMContentLoaded", renderChrome);

  global.CodeSkillUI = {
    showToast,
    escapeHtml,
    highlightCodeHtml
  };
})(window);
