/* Mock API Layer: đọc từ ../db.json kết hợp LocalStorage để CRUD bền vững */
(function (global) {
  const DB_STORAGE_KEY = "btl21:codeskill:db:v1";
  const AUTH_STORAGE_KEY = "btl21:codeskill:auth:v1";

  const FALLBACK_DB = {
    users: [
      { id: "u-sv1", name: "Vũ Thế Đan", studentCode: "2551260998", email: "danvt@e.tlu.edu.vn", role: "student", status: "active", xp: 240, streak: 7, createdAt: "2026-11-01T08:00:00Z", updatedAt: "2026-12-03T09:00:00Z" },
      { id: "u-sv2", name: "Trần Văn Cường", studentCode: "2551260995", email: "cuongtv@e.tlu.edu.vn", role: "student", status: "active", xp: 185, streak: 5, createdAt: "2026-11-01T08:00:00Z", updatedAt: "2026-12-03T09:00:00Z" },
      { id: "u-sv3", name: "Đinh Văn Đức", studentCode: "2551261005", email: "2551261005@e.tlu.edu.vn", role: "student", status: "active", xp: 210, streak: 6, createdAt: "2026-11-01T08:00:00Z", updatedAt: "2026-12-03T09:00:00Z" },
      { id: "u-gv1", name: "TS. Nguyễn Quang Minh", studentCode: "GV-CSE122", email: "minhnq@tlu.edu.vn", role: "teacher", status: "active", xp: 0, streak: 0, createdAt: "2026-10-15T08:00:00Z", updatedAt: "2026-12-01T08:00:00Z" },
      { id: "u-ad1", name: "Quản trị viên Hệ thống", studentCode: "ADMIN-01", email: "admin@codeskill.vn", role: "admin", status: "active", xp: 0, streak: 0, createdAt: "2026-10-01T08:00:00Z", updatedAt: "2026-12-01T08:00:00Z" },
      { id: "u-sv4", name: "Lê Thị Thu Hà", studentCode: "2551261018", email: "halt@e.tlu.edu.vn", role: "student", status: "disabled", xp: 40, streak: 0, createdAt: "2026-11-05T08:00:00Z", updatedAt: "2026-11-28T08:00:00Z" }
    ],
    languages: [
      { id: "lang-js", name: "JavaScript", version: "ES2023", status: "active" },
      { id: "lang-py", name: "Python", version: "3.12", status: "active" },
      { id: "lang-cpp", name: "C++", version: "C++17", status: "active" },
      { id: "lang-java", name: "Java", version: "JDK 21", status: "active" },
      { id: "lang-c", name: "C", version: "C11", status: "archived" }
    ],
    topics: [
      { id: "top-vars", name: "Biến & Kiểu dữ liệu", slug: "bien-kieu-du-lieu", status: "active" },
      { id: "top-cond", name: "Rẽ nhánh điều kiện", slug: "re-nhanh", status: "active" },
      { id: "top-loop", name: "Vòng lặp", slug: "vong-lap", status: "active" },
      { id: "top-func", name: "Hàm & Đệ quy", slug: "ham", status: "active" },
      { id: "top-array", name: "Mảng & Chuỗi", slug: "mang-chuoi", status: "active" },
      { id: "top-algo", name: "Tìm kiếm & Sắp xếp", slug: "thuat-toan", status: "active" }
    ],
    problems: [
      {
        id: "prob-01",
        title: "Tính tổng dãy số từ 1 đến N",
        topicId: "top-loop",
        languageId: "lang-js",
        difficulty: "Dễ",
        status: "active",
        xp: 10,
        statement: "Viết hàm solve(n) nhận vào số nguyên dương n và trả về tổng các số nguyên từ 1 đến n.",
        starterCode: "function solve(n) {\n  let tong = 0;\n  for (let i = 1; i <= n; i++) {\n    tong += i;\n  }\n  return tong;\n}",
        solutionLines: [
          { line: 1, code: "function solve(n) {", explain: "Khai báo hàm solve nhận tham số đầu vào n." },
          { line: 2, code: "  let tong = 0;", explain: "Khởi tạo biến tích lũy tong bằng 0 trước khi lặp." },
          { line: 3, code: "  for (let i = 1; i <= n; i++) {", explain: "Duyệt biến đếm i từ 1 đến hết n." },
          { line: 4, code: "    tong += i;", explain: "Cộng dồn giá trị i hiện tại vào tong." },
          { line: 5, code: "  }", explain: "Kết thúc một lượt lặp." },
          { line: 6, code: "  return tong;", explain: "Trả về tổng cuối cùng." },
          { line: 7, code: "}", explain: "Đóng thân hàm solve. Độ phức tạp O(n)." }
        ],
        traceSteps: [
          { step: 1, line: 2, vars: { n: 3, tong: 0, i: "-" }, note: "Khởi tạo tong = 0" },
          { step: 2, line: 3, vars: { n: 3, tong: 0, i: 1 }, note: "Bắt đầu vòng 1: i = 1 <= 3" },
          { step: 3, line: 4, vars: { n: 3, tong: 1, i: 1 }, note: "tong = 0 + 1 = 1" },
          { step: 4, line: 4, vars: { n: 3, tong: 3, i: 2 }, note: "Vòng 2 (i = 2): tong = 3" },
          { step: 5, line: 4, vars: { n: 3, tong: 6, i: 3 }, note: "Vòng 3 (i = 3): tong = 6" },
          { step: 6, line: 6, vars: { n: 3, tong: 6, i: 4 }, note: "i = 4 > 3 dừng lặp, trả về 6" }
        ]
      },
      {
        id: "prob-02",
        title: "Kiểm tra số chẵn hay lẻ",
        topicId: "top-cond",
        languageId: "lang-js",
        difficulty: "Dễ",
        status: "active",
        xp: 10,
        statement: "Viết hàm solve(n) trả về chuỗi 'Chan' nếu n chia hết cho 2, ngược lại trả về 'Le'.",
        starterCode: "function solve(n) {\n  if (n % 2 === 0) {\n    return \"Chan\";\n  }\n  return \"Le\";\n}",
        solutionLines: [
          { line: 1, code: "function solve(n) {", explain: "Nhận số nguyên n cần kiểm tra." },
          { line: 2, code: "  if (n % 2 === 0) {", explain: "Kiểm tra số dư khi chia 2." },
          { line: 3, code: "    return \"Chan\";", explain: "Nếu dư 0 thì trả về Chan." },
          { line: 4, code: "  }", explain: "Đóng nhánh if." },
          { line: 5, code: "  return \"Le\";", explain: "Ngược lại trả về Le." },
          { line: 6, code: "}", explain: "Độ phức tạp O(1)." }
        ],
        traceSteps: [
          { step: 1, line: 1, vars: { n: 8 }, note: "Truyền n = 8" },
          { step: 2, line: 2, vars: { n: 8, "n % 2": 0 }, note: "8 % 2 === 0 là Đúng" },
          { step: 3, line: 3, vars: { n: 8, return: "Chan" }, note: "Trả về Chan" }
        ]
      },
      {
        id: "prob-03",
        title: "Tìm giá trị lớn nhất trong mảng",
        topicId: "top-array",
        languageId: "lang-js",
        difficulty: "Trung bình",
        status: "active",
        xp: 15,
        statement: "Viết hàm solve(arr) nhận vào mảng số nguyên không rỗng và trả về phần tử lớn nhất.",
        starterCode: "function solve(arr) {\n  let maxVal = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    if (arr[i] > maxVal) {\n      maxVal = arr[i];\n    }\n  }\n  return maxVal;\n}",
        solutionLines: [
          { line: 1, code: "function solve(arr) {", explain: "Nhận vào mảng số nguyên arr." },
          { line: 2, code: "  let maxVal = arr[0];", explain: "Khởi tạo kỷ lục là phần tử đầu tiên." },
          { line: 3, code: "  for (let i = 1; i < arr.length; i++) {", explain: "Duyệt từ phần tử thứ hai." },
          { line: 4, code: "    if (arr[i] > maxVal) {", explain: "So sánh phần tử hiện tại với maxVal." },
          { line: 5, code: "      maxVal = arr[i];", explain: "Cập nhật maxVal mới nếu lớn hơn." },
          { line: 6, code: "    }", explain: "Đóng nhánh if." },
          { line: 7, code: "  }", explain: "Đóng vòng lặp." },
          { line: 8, code: "  return maxVal;", explain: "Trả về kết quả. Độ phức tạp O(n)." }
        ],
        traceSteps: [
          { step: 1, line: 2, vars: { maxVal: 3, i: "-" }, note: "Khởi tạo maxVal = 3" },
          { step: 2, line: 4, vars: { maxVal: 3, i: 1, "arr[i]": 9 }, note: "9 > 3 Đúng -> maxVal = 9" },
          { step: 3, line: 4, vars: { maxVal: 9, i: 2, "arr[i]": 5 }, note: "5 > 9 Sai -> giữ 9" },
          { step: 4, line: 8, vars: { maxVal: 9, return: 9 }, note: "Trả về 9" }
        ]
      }
    ],
    testCases: [
      { id: "tc-01", problemId: "prob-01", input: "5", expectedOutput: "15", isPublic: true },
      { id: "tc-02", problemId: "prob-01", input: "10", expectedOutput: "55", isPublic: true },
      { id: "tc-03", problemId: "prob-01", input: "1", expectedOutput: "1", isPublic: false },
      { id: "tc-04", problemId: "prob-02", input: "8", expectedOutput: "Chan", isPublic: true },
      { id: "tc-05", problemId: "prob-02", input: "7", expectedOutput: "Le", isPublic: true },
      { id: "tc-06", problemId: "prob-03", input: "[3, 9, 5]", expectedOutput: "9", isPublic: true },
      { id: "tc-07", problemId: "prob-03", input: "[-10, -3, -7]", expectedOutput: "-3", isPublic: false }
    ],
    submissions: [
      { id: "sub-01", userId: "u-sv1", problemId: "prob-01", languageId: "lang-js", code: "function solve(n) {\n  let tong = 0;\n  for (let i = 1; i <= n; i++) tong += i;\n  return tong;\n}", status: "approved", score: 100, teacherNote: "Code sạch, rõ ràng.", createdAt: "2026-12-01T14:20:00Z" },
      { id: "sub-02", userId: "u-sv2", problemId: "prob-02", languageId: "lang-js", code: "function solve(n) {\n  return n % 2 === 0 ? \"Chan\" : \"Le\";\n}", status: "pending", score: 100, teacherNote: "", createdAt: "2026-12-02T09:10:00Z" },
      { id: "sub-03", userId: "u-sv3", problemId: "prob-03", languageId: "lang-js", code: "function solve(arr) {\n  let maxVal = 0;\n  for (const x of arr) if (x > maxVal) maxVal = x;\n  return maxVal;\n}", status: "rejected", score: 50, teacherNote: "Sai với mảng toàn số âm vì gán maxVal = 0.", createdAt: "2026-12-02T10:30:00Z" }
    ],
    submissionResults: [
      { id: "sr-01", submissionId: "sub-01", testCaseId: "tc-01", passed: true, actualOutput: "15", runtimeMs: 2 },
      { id: "sr-02", submissionId: "sub-01", testCaseId: "tc-02", passed: true, actualOutput: "55", runtimeMs: 2 },
      { id: "sr-03", submissionId: "sub-03", testCaseId: "tc-06", passed: true, actualOutput: "9", runtimeMs: 1 },
      { id: "sr-04", submissionId: "sub-03", testCaseId: "tc-07", passed: false, actualOutput: "0", runtimeMs: 1 }
    ],
    quizQuestions: [
      { id: "qz-01", topicId: "top-loop", question: "Độ phức tạp thời gian của vòng lặp for (let i = 1; i <= n; i++) là gì?", options: ["O(1)", "O(n)", "O(n^2)", "O(log n)"], correctIndex: 1, explanation: "Vòng lặp chạy đúng n lần tỷ lệ tuyến tính với n." },
      { id: "qz-02", topicId: "top-array", question: "Vì sao không nên gán maxVal = 0 khi tìm số lớn nhất trong mảng?", options: ["Vì tốn bộ nhớ", "Vì mảng có thể chứa toàn số âm", "Vì 0 không phải số nguyên", "Vì vòng lặp vô hạn"], correctIndex: 1, explanation: "Nếu mảng toàn số âm như [-10, -3], gán maxVal = 0 sẽ cho kết quả sai là 0." },
      { id: "qz-03", topicId: "top-cond", question: "Phép toán nào kiểm tra số n là số chẵn?", options: ["n / 2 === 0", "n % 2 === 0", "n * 2 === 0", "n + 2 === 0"], correctIndex: 1, explanation: "Toán tử chia lấy dư % 2 bằng 0 xác định số chẵn." }
    ],
    topicFeedbacks: [
      { id: "fb-01", sender: "Sinh viên K67", topicName: "Con trỏ & Bộ nhớ trong C", note: "Mong bổ sung ví dụ minh họa địa chỉ ô nhớ.", createdAt: "2026-12-01T10:00:00Z" }
    ]
  };

  async function initDb() {
    const cached = localStorage.getItem(DB_STORAGE_KEY);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (_) {
        /* fallback bên dưới */
      }
    }
    try {
      const res = await fetch("../db.json");
      if (res.ok) {
        const json = await res.json();
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(json));
        return json;
      }
    } catch (_) {
      /* Khi mở trực tiếp file:// sẽ dùng FALLBACK_DB */
    }
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(FALLBACK_DB));
    return JSON.parse(JSON.stringify(FALLBACK_DB));
  }

  function saveDb(db) {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
  }

  async function resetDb() {
    localStorage.removeItem(DB_STORAGE_KEY);
    return initDb();
  }

  function getAuthUser() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { id: "u-sv3", name: "Đinh Văn Đức", role: "student" };
  }

  function setAuthUser(user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  }

  global.CodeSkillAPI = {
    initDb,
    saveDb,
    resetDb,
    getAuthUser,
    setAuthUser,
    nowIso: () => new Date().toISOString(),
    makeId: (prefix) => `${prefix}-${Date.now().toString(36)}`
  };
})(window);
