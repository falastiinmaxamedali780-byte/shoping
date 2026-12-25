/* =====================================================================
   UniSmart – Smart Student Management System
   Core Controller: Auth, Navigation, Modals, Confirmations & Toasts
   ===================================================================== */

const NAV_CONFIG = {
  admin: [
    { section: "Main" },
    { id: "dashboard", label: "Dashboard", title: "Dashboard", subtitle: "Overview of university performance & statistics", icon: "dashboard" },
    { section: "Academics" },
    { id: "students", label: "Students", title: "Student Management", subtitle: "Add, edit, search and manage student records", icon: "students" },
    { id: "teachers", label: "Teachers", title: "Teacher Management", subtitle: "Manage faculty profiles and assign courses", icon: "teachers" },
    { id: "courses", label: "Courses", title: "Course Management", subtitle: "Manage course catalog, codes and semesters", icon: "courses" },
    { section: "Operations" },
    { id: "attendance", label: "Attendance", title: "Attendance", subtitle: "Track daily student presence by course and date", icon: "attendance" },
    { id: "results", label: "Exam Results", title: "Exam Results", subtitle: "Enter student marks with automatic grade calculation", icon: "results" },
    { id: "reports", label: "Reports", title: "Reports & Analytics", subtitle: "Student performance and attendance reports", icon: "reports" }
  ],
  teacher: [
    { section: "Main" },
    { id: "dashboard", label: "Dashboard", title: "Teacher Dashboard", subtitle: "Your courses, attendance and grading overview", icon: "dashboard" },
    { section: "Academics" },
    { id: "students", label: "Students", title: "Students Directory", subtitle: "View enrolled students across departments", icon: "students" },
    { id: "courses", label: "Courses", title: "Courses", subtitle: "Browse university course catalog", icon: "courses" },
    { section: "Operations" },
    { id: "attendance", label: "Attendance", title: "Attendance", subtitle: "Mark and save daily student attendance", icon: "attendance" },
    { id: "results", label: "Exam Results", title: "Exam Results", subtitle: "Enter marks and publish student grades", icon: "results" },
    { id: "reports", label: "Reports", title: "Reports", subtitle: "Student performance and attendance summaries", icon: "reports" }
  ],
  student: [
    { section: "Student Portal" },
    { id: "dashboard", label: "Dashboard", title: "Student Dashboard", subtitle: "Your GPA, attendance rate and latest results", icon: "dashboard" },
    { id: "courses", label: "My Courses", title: "My Courses", subtitle: "View courses, instructors and grades", icon: "courses" },
    { id: "attendance", label: "My Attendance", title: "My Attendance", subtitle: "Track your class attendance log", icon: "attendance" },
    { id: "results", label: "My Results", title: "My Exam Results", subtitle: "Official grades and cumulative GPA", icon: "results" },
    { id: "reports", label: "My Report", title: "My Academic Report", subtitle: "Printable performance and attendance summary", icon: "reports" }
  ]
};

const MODULE_MAP = {
  dashboard: DashboardModule,
  students: StudentsModule,
  teachers: TeachersModule,
  courses: CoursesModule,
  attendance: AttendanceModule,
  results: ResultsModule,
  reports: ReportsModule
};

const App = {
  user: null,
  currentRoute: "dashboard",
  selectedLoginRole: "admin",
  confirmCallback: null,
  viewEl: null,

  init() {
    Store.load();
    this.viewEl = document.getElementById("appView");
    this.bindStaticEvents();
    this.updateDatePill();

    const savedSession = Store.getSession();
    if (savedSession) {
      const valid = Store.data.users.find(u => u.username === savedSession.username && u.role === savedSession.role);
      if (valid) {
        this.user = valid;
        this.showApp();
        return;
      }
      Store.setSession(null);
    }

    this.showLogin();
  },

  updateDatePill() {
    const el = document.getElementById("todayDateText");
    if (el) {
      el.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "short", month: "short", day: "numeric", year: "numeric"
      });
    }
  },

  bindStaticEvents() {
    // Login Role Tabs
    document.querySelectorAll(".role-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        this.setLoginRole(tab.dataset.role);
      });
    });

    // Quick Demo Account Chips
    document.querySelectorAll(".demo-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        this.setLoginRole(chip.dataset.demoRole);
        document.getElementById("loginUsername").value = chip.dataset.demoUser;
        document.getElementById("loginPassword").value = chip.dataset.demoPass;
        this.hideLoginError();
        this.toast("Demo Credentials Filled", `Click Sign In to enter as ${chip.dataset.demoRole}.`, "info");
      });
    });

    // Password Visibility Toggle
    const toggleBtn = document.getElementById("togglePasswordBtn");
    toggleBtn.addEventListener("click", () => {
      const input = document.getElementById("loginPassword");
      const isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      toggleBtn.style.color = isPass ? "var(--primary-600)" : "";
    });

    // Login Form Submit
    document.getElementById("loginForm").addEventListener("submit", e => {
      e.preventDefault();
      this.handleLogin();
    });

    // Logout Button
    document.getElementById("logoutBtn").addEventListener("click", () => {
      this.confirm({
        title: "Sign Out",
        message: "Are you sure you want to log out of UniSmart? Your saved data will remain intact.",
        confirmText: "Logout",
        variant: "info",
        onConfirm: () => this.logout()
      });
    });

    // Reset Demo Data Button
    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      this.confirm({
        title: "Reset Demo Data",
        message: "This will restore the original sample students, teachers, courses, attendance, and exam results.",
        confirmText: "Reset Data",
        variant: "info",
        onConfirm: () => {
          Store.reset();
          this.navigate(this.currentRoute);
          this.toast("Demo Data Restored", "Initial university dataset has been reloaded.", "success");
        }
      });
    });

    // Mobile Sidebar Drawer
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openSidebar = () => {
      sidebar.classList.add("open");
      overlay.classList.remove("hidden");
    };
    const closeSidebar = () => {
      sidebar.classList.remove("open");
      overlay.classList.add("hidden");
    };
    document.getElementById("openSidebarBtn").addEventListener("click", openSidebar);
    document.getElementById("closeSidebarBtn").addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);
    this.closeSidebar = closeSidebar;

    // Modal close events
    document.getElementById("modalCloseBtn").addEventListener("click", () => this.closeModal());
    document.getElementById("modalBackdrop").addEventListener("click", e => {
      if (e.target.id === "modalBackdrop") this.closeModal();
    });

    // Confirm modal events
    document.getElementById("confirmCancelBtn").addEventListener("click", () => this.closeConfirm());
    document.getElementById("confirmBackdrop").addEventListener("click", e => {
      if (e.target.id === "confirmBackdrop") this.closeConfirm();
    });
    document.getElementById("confirmOkBtn").addEventListener("click", () => {
      const cb = this.confirmCallback;
      this.closeConfirm();
      if (typeof cb === "function") cb();
    });

    // ESC key closes modals
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        this.closeModal();
        this.closeConfirm();
      }
    });

    // Redraw dashboard chart on window resize
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (this.user && this.currentRoute === "dashboard" && this.user.role !== "student") {
          const canvas = document.getElementById("attendanceChartCanvas");
          if (canvas) DashboardModule.drawAttendanceBarChart(canvas);
        }
      }, 150);
    });
  },

  setLoginRole(role) {
    this.selectedLoginRole = role;
    document.querySelectorAll(".role-tab").forEach(t => {
      const active = t.dataset.role === role;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
  },

  showLoginError(msg) {
    const el = document.getElementById("loginError");
    el.textContent = msg;
    el.classList.remove("hidden");
  },

  hideLoginError() {
    document.getElementById("loginError").classList.add("hidden");
  },

  handleLogin() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!username || !password) {
      return this.showLoginError("Please enter both username and password.");
    }

    const match = Store.data.users.find(u =>
      u.username.toLowerCase() === username.toLowerCase() &&
      u.password === password
    );

    if (!match) {
      return this.showLoginError("Invalid username or password. You can click a Demo Account below.");
    }

    if (match.role !== this.selectedLoginRole) {
      return this.showLoginError(`This account belongs to "${match.role}". Please select the ${match.role.charAt(0).toUpperCase() + match.role.slice(1)} tab.`);
    }

    this.hideLoginError();
    this.user = match;
    Store.setSession(match);
    this.showApp();
    this.toast("Welcome to UniSmart", `Signed in as ${match.displayName} (${match.role}).`, "success");
  },

  logout() {
    Store.setSession(null);
    this.user = null;
    this.currentRoute = "dashboard";
    document.getElementById("loginForm").reset();
    this.setLoginRole("admin");
    this.hideLoginError();
    this.showLogin();
    this.toast("Logged Out", "You have been signed out safely.", "info");
  },

  showLogin() {
    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("appShell").classList.add("hidden");
  },

  showApp() {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    const ini = getInitials(this.user.displayName);
    document.getElementById("sidebarAvatar").textContent = ini;
    document.getElementById("sidebarUserName").textContent = this.user.displayName;
    document.getElementById("sidebarUserRole").textContent = this.user.roleLabel;
    document.getElementById("topbarAvatar").textContent = ini;
    document.getElementById("topbarUserName").textContent = this.user.displayName.split(" ")[0];
    document.getElementById("topbarUserRole").textContent = this.user.role;

    const resetBtn = document.getElementById("resetDemoBtn");
    if (resetBtn) resetBtn.classList.toggle("hidden", this.user.role !== "admin");

    this.renderSidebarNav();
    this.navigate("dashboard");
  },

  renderSidebarNav() {
    const nav = document.getElementById("sidebarNav");
    const items = NAV_CONFIG[this.user.role] || NAV_CONFIG.admin;
    nav.innerHTML = items.map(item => {
      if (item.section) {
        return `<div class="nav-section-label">${escapeHtml(item.section)}</div>`;
      }
      return `
        <button type="button" class="nav-link ${this.currentRoute === item.id ? "active" : ""}" data-route="${item.id}">
          ${Icons[item.icon] || ""}
          <span>${escapeHtml(item.label)}</span>
        </button>
      `;
    }).join("");

    nav.querySelectorAll("[data-route]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.navigate(btn.dataset.route);
        this.closeSidebar();
      });
    });
  },

  navigate(routeId) {
    const items = (NAV_CONFIG[this.user.role] || []).filter(i => i.id);
    const meta = items.find(i => i.id === routeId) || items[0];
    if (!meta) return;

    this.currentRoute = meta.id;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;

    document.querySelectorAll("#sidebarNav .nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === meta.id);
    });

    const mod = MODULE_MAP[meta.id];
    if (mod && typeof mod.render === "function") {
      mod.render(this.viewEl);
    }
    this.viewEl.scrollTop = 0;
  },

  openModal({ title, subtitle = "", body }) {
    document.getElementById("modalTitle").textContent = title;
    const subEl = document.getElementById("modalSubtitle");
    if (subtitle) {
      subEl.textContent = subtitle;
      subEl.classList.remove("hidden");
    } else {
      subEl.classList.add("hidden");
    }
    document.getElementById("modalBody").innerHTML = body;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  },

  closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  },

  confirm({ title = "Confirm Action", message, confirmText = "Delete", variant = "danger", onConfirm }) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = message;
    const okBtn = document.getElementById("confirmOkBtn");
    okBtn.textContent = confirmText;
    okBtn.className = `btn ${variant === "danger" ? "btn-danger" : "btn-primary"}`;
    const icon = document.getElementById("confirmIcon");
    icon.className = `confirm-icon ${variant === "danger" ? "confirm-icon-danger" : "confirm-icon-info"}`;
    this.confirmCallback = onConfirm;
    document.getElementById("confirmBackdrop").classList.remove("hidden");
  },

  closeConfirm() {
    document.getElementById("confirmBackdrop").classList.add("hidden");
    this.confirmCallback = null;
  },

  toast(title, message = "", type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div>
        <div class="toast-title">${escapeHtml(title)}</div>
        ${message ? `<div class="toast-msg">${escapeHtml(message)}</div>` : ""}
      </div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(20px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
