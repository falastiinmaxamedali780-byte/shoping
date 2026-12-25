/* =====================================================================
   UniSmart – Smart Student Management System
   Data Layer, Sample Dataset & localStorage Persistence
   ===================================================================== */

const STORAGE_KEY = "unismart_sms_data_v1";
const SESSION_KEY = "unismart_sms_session_v1";

const DEPARTMENTS = [
  "Computer Science",
  "Software Engineering",
  "Data Science",
  "Information Technology",
  "Cybersecurity"
];

const SEMESTERS = [
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4",
  "Semester 5",
  "Semester 6",
  "Semester 7",
  "Semester 8"
];

function getRelativeISODate(daysAgo = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayISO() {
  return getRelativeISODate(0);
}

function createInitialData() {
  const d0 = getRelativeISODate(0);
  const d1 = getRelativeISODate(1);
  const d2 = getRelativeISODate(2);
  const d3 = getRelativeISODate(3);
  const d4 = getRelativeISODate(4);

  const students = [
    { id: "ST-2026-001", name: "Ahmed Hassan Ali", email: "ahmed.hassan@unismart.edu", phone: "+252 61 5401122", department: "Computer Science", semester: "Semester 5", status: "Active" },
    { id: "ST-2026-002", name: "Amina Mohamed Omar", email: "amina.mohamed@unismart.edu", phone: "+252 61 5402233", department: "Software Engineering", semester: "Semester 5", status: "Active" },
    { id: "ST-2026-003", name: "Yusuf Abdirahman Farah", email: "yusuf.farah@unismart.edu", phone: "+252 61 5403344", department: "Computer Science", semester: "Semester 3", status: "Active" },
    { id: "ST-2026-004", name: "Hodan Ibrahim Warsame", email: "hodan.ibrahim@unismart.edu", phone: "+252 61 5404455", department: "Data Science", semester: "Semester 5", status: "Active" },
    { id: "ST-2026-005", name: "Omar Abdullahi Nur", email: "omar.nur@unismart.edu", phone: "+252 61 5405566", department: "Cybersecurity", semester: "Semester 4", status: "Active" },
    { id: "ST-2026-006", name: "Fadumo Said Jama", email: "fadumo.jama@unismart.edu", phone: "+252 61 5406677", department: "Information Technology", semester: "Semester 2", status: "Active" },
    { id: "ST-2026-007", name: "Khalid Mahad Yusuf", email: "khalid.yusuf@unismart.edu", phone: "+252 61 5407788", department: "Computer Science", semester: "Semester 5", status: "Active" },
    { id: "ST-2026-008", name: "Naima Abdi Hussein", email: "naima.hussein@unismart.edu", phone: "+252 61 5408899", department: "Software Engineering", semester: "Semester 3", status: "Active" },
    { id: "ST-2026-009", name: "Bilal Osman Aden", email: "bilal.aden@unismart.edu", phone: "+252 61 5409900", department: "Data Science", semester: "Semester 6", status: "Active" },
    { id: "ST-2026-010", name: "Sahra Ismail Barre", email: "sahra.barre@unismart.edu", phone: "+252 61 5411122", department: "Cybersecurity", semester: "Semester 4", status: "Active" },
    { id: "ST-2026-011", name: "Mustafa Dahir Mohamud", email: "mustafa.dahir@unismart.edu", phone: "+252 61 5412233", department: "Computer Science", semester: "Semester 1", status: "Inactive" },
    { id: "ST-2026-012", name: "Maryam Nur Elmi", email: "maryam.elmi@unismart.edu", phone: "+252 61 5413344", department: "Information Technology", semester: "Semester 5", status: "Active" }
  ];

  const courses = [
    { id: "CRS-101", code: "CS301", name: "Data Structures & Algorithms", department: "Computer Science", semester: "Semester 5", credits: 4 },
    { id: "CRS-102", code: "CS302", name: "Database Management Systems", department: "Computer Science", semester: "Semester 5", credits: 3 },
    { id: "CRS-103", code: "SE305", name: "Web Application Engineering", department: "Software Engineering", semester: "Semester 5", credits: 3 },
    { id: "CRS-104", code: "DS310", name: "Introduction to Machine Learning", department: "Data Science", semester: "Semester 5", credits: 4 },
    { id: "CRS-105", code: "CY204", name: "Network Security Fundamentals", department: "Cybersecurity", semester: "Semester 4", credits: 3 },
    { id: "CRS-106", code: "IT201", name: "Operating Systems", department: "Information Technology", semester: "Semester 3", credits: 3 },
    { id: "CRS-107", code: "CS104", name: "Object-Oriented Programming", department: "Computer Science", semester: "Semester 2", credits: 4 }
  ];

  const teachers = [
    {
      id: "TC-101",
      name: "Dr. Abdiqani Mohamed Farah",
      email: "abdiqani.farah@unismart.edu",
      phone: "+252 61 5501001",
      department: "Computer Science",
      title: "Senior Lecturer",
      courseIds: ["CRS-101", "CRS-102"]
    },
    {
      id: "TC-102",
      name: "Eng. Yasmin Ali Warsame",
      email: "yasmin.warsame@unismart.edu",
      phone: "+252 61 5501002",
      department: "Software Engineering",
      title: "Lecturer",
      courseIds: ["CRS-103", "CRS-107"]
    },
    {
      id: "TC-103",
      name: "Dr. Liban Hassan Nur",
      email: "liban.nur@unismart.edu",
      phone: "+252 61 5501003",
      department: "Data Science",
      title: "Associate Professor",
      courseIds: ["CRS-104"]
    },
    {
      id: "TC-104",
      name: "Prof. Safiya Omar Egal",
      email: "safiya.egal@unismart.edu",
      phone: "+252 61 5501004",
      department: "Cybersecurity",
      title: "Professor",
      courseIds: ["CRS-105", "CRS-106"]
    }
  ];

  // Attendance records stored by date + courseId
  const attendance = [
    {
      id: "ATT-1", date: d4, courseId: "CRS-101",
      records: {
        "ST-2026-001": "Present", "ST-2026-002": "Present", "ST-2026-003": "Present", "ST-2026-004": "Present",
        "ST-2026-005": "Absent", "ST-2026-006": "Present", "ST-2026-007": "Present", "ST-2026-008": "Present",
        "ST-2026-009": "Late", "ST-2026-010": "Present", "ST-2026-011": "Absent", "ST-2026-012": "Present"
      }
    },
    {
      id: "ATT-2", date: d3, courseId: "CRS-102",
      records: {
        "ST-2026-001": "Present", "ST-2026-002": "Present", "ST-2026-003": "Absent", "ST-2026-004": "Present",
        "ST-2026-005": "Present", "ST-2026-006": "Present", "ST-2026-007": "Present", "ST-2026-008": "Present",
        "ST-2026-009": "Present", "ST-2026-010": "Absent", "ST-2026-011": "Absent", "ST-2026-012": "Present"
      }
    },
    {
      id: "ATT-3", date: d2, courseId: "CRS-103",
      records: {
        "ST-2026-001": "Present", "ST-2026-002": "Present", "ST-2026-003": "Present", "ST-2026-004": "Absent",
        "ST-2026-005": "Present", "ST-2026-006": "Late", "ST-2026-007": "Present", "ST-2026-008": "Present",
        "ST-2026-009": "Present", "ST-2026-010": "Present", "ST-2026-011": "Absent", "ST-2026-012": "Present"
      }
    },
    {
      id: "ATT-4", date: d1, courseId: "CRS-101",
      records: {
        "ST-2026-001": "Present", "ST-2026-002": "Present", "ST-2026-003": "Present", "ST-2026-004": "Present",
        "ST-2026-005": "Present", "ST-2026-006": "Absent", "ST-2026-007": "Late", "ST-2026-008": "Present",
        "ST-2026-009": "Present", "ST-2026-010": "Present", "ST-2026-011": "Absent", "ST-2026-012": "Present"
      }
    },
    {
      id: "ATT-5", date: d0, courseId: "CRS-102",
      records: {
        "ST-2026-001": "Present", "ST-2026-002": "Present", "ST-2026-003": "Present", "ST-2026-004": "Present",
        "ST-2026-005": "Absent", "ST-2026-006": "Present", "ST-2026-007": "Present", "ST-2026-008": "Present",
        "ST-2026-009": "Present", "ST-2026-010": "Present", "ST-2026-011": "Absent", "ST-2026-012": "Late"
      }
    }
  ];

  // Exam results
  const results = [
    { id: "RES-1", studentId: "ST-2026-001", courseId: "CRS-101", examType: "Final Exam", marks: 92, date: d2 },
    { id: "RES-2", studentId: "ST-2026-001", courseId: "CRS-102", examType: "Final Exam", marks: 88, date: d1 },
    { id: "RES-3", studentId: "ST-2026-001", courseId: "CRS-103", examType: "Midterm", marks: 84, date: d3 },
    { id: "RES-4", studentId: "ST-2026-002", courseId: "CRS-101", examType: "Final Exam", marks: 95, date: d2 },
    { id: "RES-5", studentId: "ST-2026-002", courseId: "CRS-103", examType: "Final Exam", marks: 91, date: d1 },
    { id: "RES-6", studentId: "ST-2026-003", courseId: "CRS-101", examType: "Final Exam", marks: 74, date: d2 },
    { id: "RES-7", studentId: "ST-2026-003", courseId: "CRS-102", examType: "Final Exam", marks: 68, date: d1 },
    { id: "RES-8", studentId: "ST-2026-004", courseId: "CRS-104", examType: "Final Exam", marks: 89, date: d2 },
    { id: "RES-9", studentId: "ST-2026-004", courseId: "CRS-102", examType: "Final Exam", marks: 83, date: d1 },
    { id: "RES-10", studentId: "ST-2026-005", courseId: "CRS-105", examType: "Final Exam", marks: 62, date: d3 },
    { id: "RES-11", studentId: "ST-2026-006", courseId: "CRS-106", examType: "Midterm", marks: 77, date: d2 },
    { id: "RES-12", studentId: "ST-2026-007", courseId: "CRS-101", examType: "Final Exam", marks: 81, date: d2 },
    { id: "RES-13", studentId: "ST-2026-007", courseId: "CRS-102", examType: "Final Exam", marks: 79, date: d1 },
    { id: "RES-14", studentId: "ST-2026-008", courseId: "CRS-103", examType: "Final Exam", marks: 86, date: d1 },
    { id: "RES-15", studentId: "ST-2026-009", courseId: "CRS-104", examType: "Final Exam", marks: 71, date: d2 },
    { id: "RES-16", studentId: "ST-2026-010", courseId: "CRS-105", examType: "Final Exam", marks: 90, date: d3 },
    { id: "RES-17", studentId: "ST-2026-011", courseId: "CRS-107", examType: "Midterm", marks: 44, date: d4 },
    { id: "RES-18", studentId: "ST-2026-012", courseId: "CRS-103", examType: "Final Exam", marks: 82, date: d1 },
    { id: "RES-19", studentId: "ST-2026-012", courseId: "CRS-102", examType: "Final Exam", marks: 76, date: d1 },
    { id: "RES-20", studentId: "ST-2026-005", courseId: "CRS-101", examType: "Midterm", marks: 55, date: d2 }
  ];

  // Demo Login Accounts
  const users = [
    {
      username: "admin",
      password: "admin123",
      role: "admin",
      displayName: "System Administrator",
      roleLabel: "Admin • Academic Office",
      refId: null
    },
    {
      username: "teacher1",
      password: "teacher123",
      role: "teacher",
      displayName: "Dr. Abdiqani Mohamed Farah",
      roleLabel: "Teacher • Computer Science",
      refId: "TC-101"
    },
    {
      username: "teacher2",
      password: "teacher123",
      role: "teacher",
      displayName: "Eng. Yasmin Ali Warsame",
      roleLabel: "Teacher • Software Engineering",
      refId: "TC-102"
    },
    {
      username: "student1",
      password: "student123",
      role: "student",
      displayName: "Ahmed Hassan Ali",
      roleLabel: "Student • ST-2026-001",
      refId: "ST-2026-001"
    },
    {
      username: "student2",
      password: "student123",
      role: "student",
      displayName: "Amina Mohamed Omar",
      roleLabel: "Student • ST-2026-002",
      refId: "ST-2026-002"
    }
  ];

  const activities = [
    { id: "ACT-1", text: "Attendance saved for CS302 – Database Management Systems", time: "Today, 09:40 AM" },
    { id: "ACT-2", text: "Final exam marks published for CS301 – Data Structures", time: "Yesterday, 03:15 PM" },
    { id: "ACT-3", text: "New student Maryam Nur Elmi enrolled in IT department", time: "2 days ago" },
    { id: "ACT-4", text: "Eng. Yasmin assigned to SE305 – Web Application Engineering", time: "3 days ago" }
  ];

  return { users, students, teachers, courses, attendance, results, activities };
}

/* =====================================================================
   Store (localStorage wrapper)
   ===================================================================== */
const Store = {
  data: null,

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        this.data = JSON.parse(raw);
        // Basic shape safety
        if (!this.data.students || !this.data.teachers || !this.data.courses || !this.data.users) {
          this.data = createInitialData();
          this.save();
        }
      } else {
        this.data = createInitialData();
        this.save();
      }
    } catch (err) {
      console.error("Failed to load UniSmart data:", err);
      this.data = createInitialData();
    }
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (err) {
      console.error("Failed to save UniSmart data:", err);
    }
  },

  reset() {
    this.data = createInitialData();
    this.save();
    return this.data;
  },

  getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  setSession(user) {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  },

  logActivity(text) {
    const now = new Date();
    const timeStr = `Today, ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    this.data.activities.unshift({
      id: `ACT-${Date.now()}`,
      text,
      time: timeStr
    });
    if (this.data.activities.length > 20) {
      this.data.activities.length = 20;
    }
    this.save();
  }
};

/* =====================================================================
   Shared Utilities
   ===================================================================== */
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name) {
  const parts = String(name || "U").replace(/^(Dr\.|Eng\.|Prof\.)\s*/i, "").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || parts[0]?.[1] || "")).toUpperCase();
}

function formatReadableDate(iso) {
  if (!iso) return "-";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function calculateGrade(marks) {
  const m = Number(marks);
  if (Number.isNaN(m)) return { grade: "-", gpa: 0, status: "Pending", badge: "badge-neutral" };
  if (m >= 90) return { grade: "A+", gpa: 4.0, status: "Pass", badge: "badge-success" };
  if (m >= 85) return { grade: "A", gpa: 3.7, status: "Pass", badge: "badge-success" };
  if (m >= 80) return { grade: "B+", gpa: 3.3, status: "Pass", badge: "badge-primary" };
  if (m >= 75) return { grade: "B", gpa: 3.0, status: "Pass", badge: "badge-primary" };
  if (m >= 70) return { grade: "C+", gpa: 2.7, status: "Pass", badge: "badge-primary" };
  if (m >= 60) return { grade: "C", gpa: 2.3, status: "Pass", badge: "badge-warning" };
  if (m >= 50) return { grade: "D", gpa: 1.5, status: "Pass", badge: "badge-warning" };
  return { grade: "F", gpa: 0.0, status: "Fail", badge: "badge-danger" };
}

function generateId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

function nextStudentId() {
  const nums = Store.data.students
    .map(s => {
      const m = s.id.match(/(\d+)$/);
      return m ? parseInt(m[1], 10) : 0;
    });
  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return `ST-2026-${String(next).padStart(3, "0")}`;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

function exportToCSV(filename, headers, rows) {
  const escapeCSV = (val) => {
    const s = String(val ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const csv = [
    headers.map(escapeCSV).join(","),
    ...rows.map(r => r.map(escapeCSV).join(","))
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
