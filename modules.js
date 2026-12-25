/* =====================================================================
   UniSmart – Smart Student Management System
   Feature Modules: Dashboard, Students, Teachers, Courses,
                    Attendance, Exam Results, Reports
   ===================================================================== */

const Icons = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
  students: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  teachers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  courses: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  attendance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
  results: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  xCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
  save: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  empty: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
};

/* Helper: Compute teacher assigned to a course */
function getTeacherForCourse(courseId) {
  return Store.data.teachers.find(t => Array.isArray(t.courseIds) && t.courseIds.includes(courseId)) || null;
}

/* Helper: Compute student attendance summary */
function getStudentAttendanceStats(studentId, courseFilter = "") {
  let present = 0;
  let absent = 0;
  let late = 0;
  let sessions = 0;

  Store.data.attendance.forEach(session => {
    if (courseFilter && session.courseId !== courseFilter) return;
    const status = session.records[studentId];
    if (!status) return;
    sessions++;
    if (status === "Present") present++;
    else if (status === "Absent") absent++;
    else if (status === "Late") late++;
  });

  const attended = present + late;
  const rate = sessions > 0 ? Math.round((attended / sessions) * 100) : 0;
  return { sessions, present, absent, late, rate };
}

/* Helper: Compute overall present/absent counts across latest attendance or all */
function getLatestAttendanceSnapshot() {
  if (!Store.data.attendance.length) {
    return { present: 0, absent: 0, late: 0, total: 0, rate: 0, label: "No records" };
  }
  const sorted = [...Store.data.attendance].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  let present = 0, absent = 0, late = 0;
  Object.values(latest.records).forEach(st => {
    if (st === "Present") present++;
    else if (st === "Absent") absent++;
    else if (st === "Late") late++;
  });
  const total = present + absent + late;
  const rate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
  const course = Store.data.courses.find(c => c.id === latest.courseId);
  return {
    present, absent, late, total, rate,
    label: `${course ? course.code : "Session"} • ${formatReadableDate(latest.date)}`
  };
}

/* =====================================================================
   1. DASHBOARD MODULE
   ===================================================================== */
const DashboardModule = {
  render(container) {
    const user = App.user;
    if (user.role === "student") {
      this.renderStudentDashboard(container, user);
      return;
    }

    const totalStudents = Store.data.students.length;
    const activeStudents = Store.data.students.filter(s => s.status === "Active").length;
    const totalTeachers = Store.data.teachers.length;
    const totalCourses = Store.data.courses.length;
    const snap = getLatestAttendanceSnapshot();

    // Average score
    const results = Store.data.results;
    const avgMarks = results.length
      ? Math.round(results.reduce((sum, r) => sum + Number(r.marks || 0), 0) / results.length)
      : 0;

    // Department counts
    const deptCounts = {};
    Store.data.students.forEach(s => {
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
    });
    const deptRows = Object.entries(deptCounts).sort((a, b) => b[1] - a[1]);

    // Recent activities
    const activities = Store.data.activities.slice(0, 5);

    container.innerHTML = `
      <div class="welcome-banner">
        <div>
          <h2>Welcome back, ${escapeHtml(user.displayName.split(" ")[0])}!</h2>
          <p>
            ${user.role === "admin"
              ? "Here is your live academic overview across students, faculty, courses, attendance, and exam results."
              : "Manage your assigned courses, record daily attendance, and publish student exam marks."}
          </p>
        </div>
        <div class="welcome-actions">
          ${user.role === "admin" ? `<button class="btn btn-white" id="dashAddStudent">${Icons.plus} Add Student</button>` : ""}
          <button class="btn btn-glass" id="dashTakeAtt">${Icons.attendance} Take Attendance</button>
          <button class="btn btn-glass" id="dashReports">${Icons.reports} View Reports</button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div>
            <div class="stat-label">Total Students</div>
            <div class="stat-value">${totalStudents}</div>
            <div class="stat-meta"><span class="stat-trend-up">${activeStudents} active</span> enrolled</div>
          </div>
          <div class="stat-icon stat-icon-blue">${Icons.students}</div>
        </div>

        <div class="stat-card">
          <div>
            <div class="stat-label">Total Teachers</div>
            <div class="stat-value">${totalTeachers}</div>
            <div class="stat-meta">Across ${new Set(Store.data.teachers.map(t => t.department)).size} departments</div>
          </div>
          <div class="stat-icon stat-icon-indigo">${Icons.teachers}</div>
        </div>

        <div class="stat-card">
          <div>
            <div class="stat-label">Total Courses</div>
            <div class="stat-value">${totalCourses}</div>
            <div class="stat-meta">Avg score: <strong>${avgMarks}%</strong></div>
          </div>
          <div class="stat-icon stat-icon-sky">${Icons.courses}</div>
        </div>

        <div class="stat-card">
          <div>
            <div class="stat-label">Present / Absent</div>
            <div class="stat-value">${snap.present} <span style="font-size:18px;color:var(--text-light);font-weight:600">/ ${snap.absent}</span></div>
            <div class="stat-meta"><span class="stat-trend-up">${snap.rate}% rate</span> &bull; ${escapeHtml(snap.label)}</div>
          </div>
          <div class="stat-icon stat-icon-green">${Icons.checkCircle}</div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="charts-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Attendance Overview</h3>
              <p class="card-subtitle">Present, absent, and late counts across recent sessions</p>
            </div>
            <span class="badge badge-primary">${Store.data.attendance.length} Sessions</span>
          </div>
          <div class="card-body">
            <div class="chart-canvas-wrap">
              <canvas id="attendanceChartCanvas" aria-label="Attendance bar chart"></canvas>
            </div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Present</span>
              <span class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Absent</span>
              <span class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>Late</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Grade Distribution</h3>
              <p class="card-subtitle">Automatic classification from exam marks</p>
            </div>
            <span class="badge badge-neutral">${results.length} Records</span>
          </div>
          <div class="card-body">
            <div id="gradeDonutContainer"></div>
          </div>
        </div>
      </div>

      <!-- Bottom Grid -->
      <div class="dashboard-bottom-grid">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Students by Department</h3>
              <p class="card-subtitle">Current enrollment distribution</p>
            </div>
          </div>
          <div class="card-body">
            <div class="dept-bar-list">
              ${deptRows.length ? deptRows.map(([dept, count]) => {
                const pct = totalStudents ? Math.round((count / totalStudents) * 100) : 0;
                return `
                  <div>
                    <div class="dept-bar-head">
                      <strong>${escapeHtml(dept)}</strong>
                      <span>${count} student${count === 1 ? "" : "s"} (${pct}%)</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%"></div>
                    </div>
                  </div>
                `;
              }).join("") : `<p class="text-muted">No student records yet.</p>`}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Recent Activity</h3>
              <p class="card-subtitle">Latest system actions saved locally</p>
            </div>
          </div>
          <div class="card-body">
            <div class="activity-list">
              ${activities.map(a => `
                <div class="activity-item">
                  <span class="activity-dot"></span>
                  <div>
                    <p>${escapeHtml(a.text)}</p>
                    <span>${escapeHtml(a.time)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    // Quick actions
    const addBtn = container.querySelector("#dashAddStudent");
    if (addBtn) addBtn.addEventListener("click", () => {
      App.navigate("students");
      setTimeout(() => StudentsModule.openFormModal(), 40);
    });
    container.querySelector("#dashTakeAtt").addEventListener("click", () => App.navigate("attendance"));
    container.querySelector("#dashReports").addEventListener("click", () => App.navigate("reports"));

    // Draw charts
    this.drawAttendanceBarChart(container.querySelector("#attendanceChartCanvas"));
    this.renderGradeDonut(container.querySelector("#gradeDonutContainer"), results);
  },

  renderStudentDashboard(container, user) {
    const student = Store.data.students.find(s => s.id === user.refId) || Store.data.students[0];
    if (!student) {
      container.innerHTML = `<div class="card card-body"><div class="empty-state"><h4>Student record not found</h4></div></div>`;
      return;
    }

    const att = getStudentAttendanceStats(student.id);
    const myResults = Store.data.results.filter(r => r.studentId === student.id);
    const avgMarks = myResults.length
      ? Math.round(myResults.reduce((s, r) => s + Number(r.marks), 0) / myResults.length)
      : 0;
    const gpa = myResults.length
      ? (myResults.reduce((s, r) => s + calculateGrade(r.marks).gpa, 0) / myResults.length).toFixed(2)
      : "0.00";
    const gradeInfo = myResults.length ? calculateGrade(avgMarks) : { grade: "-", badge: "badge-neutral" };

    container.innerHTML = `
      <div class="welcome-banner">
        <div>
          <h2>Welcome, ${escapeHtml(student.name)}!</h2>
          <p>${escapeHtml(student.id)} &bull; ${escapeHtml(student.department)} &bull; ${escapeHtml(student.semester)}</p>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-white" id="stuViewResults">${Icons.results} My Results</button>
          <button class="btn btn-glass" id="stuViewAtt">${Icons.attendance} My Attendance</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div>
            <div class="stat-label">Cumulative GPA</div>
            <div class="stat-value">${gpa}</div>
            <div class="stat-meta">Overall Grade: <span class="badge ${gradeInfo.badge}">${gradeInfo.grade}</span></div>
          </div>
          <div class="stat-icon stat-icon-blue">${Icons.results}</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Attendance Rate</div>
            <div class="stat-value">${att.rate}%</div>
            <div class="stat-meta">${att.present} present &bull; ${att.absent} absent &bull; ${att.late} late</div>
          </div>
          <div class="stat-icon stat-icon-green">${Icons.checkCircle}</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Average Marks</div>
            <div class="stat-value">${avgMarks}%</div>
            <div class="stat-meta">Across ${myResults.length} exam records</div>
          </div>
          <div class="stat-icon stat-icon-indigo">${Icons.reports}</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Active Courses</div>
            <div class="stat-value">${Store.data.courses.length}</div>
            <div class="stat-meta">${escapeHtml(student.semester)}</div>
          </div>
          <div class="stat-icon stat-icon-sky">${Icons.courses}</div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">My Latest Exam Results</h3>
            <p class="card-subtitle">Grades calculated automatically from recorded marks</p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Exam Type</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>GPA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${myResults.length ? myResults.map(r => {
                const course = Store.data.courses.find(c => c.id === r.courseId);
                const g = calculateGrade(r.marks);
                return `
                  <tr>
                    <td><strong>${escapeHtml(course ? course.code : r.courseId)}</strong> &mdash; ${escapeHtml(course ? course.name : "Course")}</td>
                    <td>${escapeHtml(r.examType)}</td>
                    <td><strong>${r.marks}</strong> / 100</td>
                    <td><span class="badge ${g.badge}">${g.grade}</span></td>
                    <td>${g.gpa.toFixed(1)}</td>
                    <td><span class="badge ${g.status === "Pass" ? "badge-success" : "badge-danger"}">${g.status}</span></td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="6"><div class="empty-state"><h4>No exam results published yet</h4></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector("#stuViewResults").addEventListener("click", () => App.navigate("results"));
    container.querySelector("#stuViewAtt").addEventListener("click", () => App.navigate("attendance"));
  },

  drawAttendanceBarChart(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = Math.max(300, rect.width);
    const height = 265;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    const sessions = [...Store.data.attendance]
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-6);

    if (!sessions.length) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 14px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("No attendance data available yet", width / 2, height / 2);
      return;
    }

    const data = sessions.map(s => {
      let present = 0, absent = 0, late = 0;
      Object.values(s.records).forEach(st => {
        if (st === "Present") present++;
        else if (st === "Absent") absent++;
        else if (st === "Late") late++;
      });
      const course = Store.data.courses.find(c => c.id === s.courseId);
      const shortDate = s.date.slice(5);
      return { label: `${course ? course.code : ""} (${shortDate})`, present, absent, late };
    });

    const maxVal = Math.max(4, ...data.flatMap(d => [d.present, d.absent, d.late]));
    const ySteps = 4;
    const yMax = Math.ceil(maxVal / ySteps) * ySteps;

    const pad = { top: 20, right: 16, bottom: 42, left: 36 };
    const chartW = width - pad.left - pad.right;
    const chartH = height - pad.top - pad.bottom;

    // Horizontal grid lines & labels
    ctx.font = "500 11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";

    for (let i = 0; i <= ySteps; i++) {
      const val = (yMax / ySteps) * i;
      const y = pad.top + chartH - (val / yMax) * chartH;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = "#64748b";
      ctx.fillText(Math.round(val), pad.left - 8, y);
    }

    // Bars
    const groupW = chartW / data.length;
    const barGap = 4;
    const barW = Math.min(20, Math.max(7, (groupW - 22 - barGap * 2) / 3));
    const colors = ["#2563eb", "#ef4444", "#f59e0b"];

    const drawRoundTopBar = (x, y, w, h, color) => {
      if (h <= 0) return;
      const r = Math.min(4, w / 2, h);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
    };

    data.forEach((d, idx) => {
      const centerX = pad.left + idx * groupW + groupW / 2;
      const totalBarsW = barW * 3 + barGap * 2;
      let startX = centerX - totalBarsW / 2;

      [d.present, d.absent, d.late].forEach((val, bIdx) => {
        const barH = (val / yMax) * chartH;
        const y = pad.top + chartH - barH;
        drawRoundTopBar(startX, y, barW, barH, colors[bIdx]);
        startX += barW + barGap;
      });

      // X label
      ctx.fillStyle = "#475569";
      ctx.font = "600 10.5px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(d.label, centerX, pad.top + chartH + 10);
    });
  },

  renderGradeDonut(container, results) {
    if (!container) return;
    const buckets = [
      { label: "A+ / A (85-100)", color: "#059669", count: 0 },
      { label: "B+ / B (75-84)", color: "#2563eb", count: 0 },
      { label: "C+ / C (60-74)", color: "#38bdf8", count: 0 },
      { label: "D (50-59)", color: "#f59e0b", count: 0 },
      { label: "F (Below 50)", color: "#ef4444", count: 0 }
    ];

    results.forEach(r => {
      const m = Number(r.marks);
      if (m >= 85) buckets[0].count++;
      else if (m >= 75) buckets[1].count++;
      else if (m >= 60) buckets[2].count++;
      else if (m >= 50) buckets[3].count++;
      else buckets[4].count++;
    });

    const total = results.length;
    const radius = 68;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segments = total > 0
      ? buckets.map(b => {
          const frac = b.count / total;
          const dash = frac * circumference;
          const seg = `<circle cx="94" cy="94" r="${radius}" fill="none" stroke="${b.color}" stroke-width="24"
            stroke-dasharray="${dash} ${circumference - dash}"
            stroke-dashoffset="${-offset}" transform="rotate(-90 94 94)" />`;
          offset += dash;
          return seg;
        }).join("")
      : `<circle cx="94" cy="94" r="${radius}" fill="none" stroke="#e2e8f0" stroke-width="24" />`;

    const passCount = results.filter(r => Number(r.marks) >= 50).length;
    const passRate = total > 0 ? Math.round((passCount / total) * 100) : 0;

    container.innerHTML = `
      <div class="donut-layout">
        <div class="donut-svg-wrap">
          <svg viewBox="0 0 188 188" width="188" height="188" aria-label="Grade distribution donut chart">
            <circle cx="94" cy="94" r="${radius}" fill="none" stroke="#f1f5f9" stroke-width="24" />
            ${segments}
          </svg>
          <div class="donut-center">
            <strong>${passRate}%</strong>
            <span>Pass Rate</span>
          </div>
        </div>
        <div class="donut-list">
          ${buckets.map(b => `
            <div class="donut-list-item">
              <span class="label"><span class="legend-dot" style="background:${b.color}"></span>${b.label}</span>
              <span class="val">${b.count}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }
};

/* =====================================================================
   2. STUDENT MANAGEMENT MODULE
   ===================================================================== */
const StudentsModule = {
  search: "",
  deptFilter: "",
  semesterFilter: "",

  render(container) {
    const isAdmin = App.user.role === "admin";
    container.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-filters">
          <div class="search-box">
            ${Icons.search}
            <input type="search" id="studentSearch" class="form-control" placeholder="Search by ID, name, or email..." value="${escapeHtml(this.search)}" />
          </div>
          <select id="studentDeptFilter" class="form-control filter-select">
            <option value="">All Departments</option>
            ${DEPARTMENTS.map(d => `<option value="${escapeHtml(d)}" ${this.deptFilter === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
          </select>
          <select id="studentSemFilter" class="form-control filter-select">
            <option value="">All Semesters</option>
            ${SEMESTERS.map(s => `<option value="${escapeHtml(s)}" ${this.semesterFilter === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" id="exportStudentsBtn" class="btn btn-outline">${Icons.download} Export CSV</button>
          ${isAdmin ? `<button type="button" id="addStudentBtn" class="btn btn-primary">${Icons.plus} Add Student</button>` : ""}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Student Directory</h3>
            <p class="card-subtitle" id="studentCountLabel"></p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Status</th>
                ${isAdmin ? `<th style="text-align:right">Actions</th>` : ""}
              </tr>
            </thead>
            <tbody id="studentsTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const refresh = () => this.renderRows(container, isAdmin);
    refresh();

    container.querySelector("#studentSearch").addEventListener("input", e => {
      this.search = e.target.value;
      refresh();
    });
    container.querySelector("#studentDeptFilter").addEventListener("change", e => {
      this.deptFilter = e.target.value;
      refresh();
    });
    container.querySelector("#studentSemFilter").addEventListener("change", e => {
      this.semesterFilter = e.target.value;
      refresh();
    });

    const addBtn = container.querySelector("#addStudentBtn");
    if (addBtn) addBtn.addEventListener("click", () => this.openFormModal());

    container.querySelector("#exportStudentsBtn").addEventListener("click", () => {
      const list = this.getFiltered();
      exportToCSV(
        "unismart-students.csv",
        ["Student ID", "Name", "Email", "Phone", "Department", "Semester", "Status"],
        list.map(s => [s.id, s.name, s.email, s.phone || "", s.department, s.semester, s.status])
      );
      App.toast("CSV Exported", `${list.length} student records downloaded.`, "success");
    });
  },

  getFiltered() {
    const q = this.search.trim().toLowerCase();
    return Store.data.students.filter(s => {
      const matchQ = !q ||
        s.id.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q);
      const matchDept = !this.deptFilter || s.department === this.deptFilter;
      const matchSem = !this.semesterFilter || s.semester === this.semesterFilter;
      return matchQ && matchDept && matchSem;
    });
  },

  renderRows(container, isAdmin) {
    const list = this.getFiltered();
    const tbody = container.querySelector("#studentsTableBody");
    const countLabel = container.querySelector("#studentCountLabel");
    countLabel.textContent = `Showing ${list.length} of ${Store.data.students.length} students`;

    if (!list.length) {
      tbody.innerHTML = `
        <tr><td colspan="${isAdmin ? 6 : 5}">
          <div class="empty-state">${Icons.empty}<h4>No students found</h4><p>Try adjusting your search or filter criteria.</p></div>
        </td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(s => `
      <tr>
        <td>
          <div class="cell-person">
            <div class="avatar avatar-table">${escapeHtml(getInitials(s.name))}</div>
            <div>
              <div class="cell-person-name">${escapeHtml(s.name)}</div>
              <div class="cell-person-sub">${escapeHtml(s.email)}</div>
            </div>
          </div>
        </td>
        <td><code>${escapeHtml(s.id)}</code></td>
        <td>${escapeHtml(s.department)}</td>
        <td><span class="badge badge-primary">${escapeHtml(s.semester)}</span></td>
        <td><span class="badge ${s.status === "Active" ? "badge-success" : "badge-neutral"}">${escapeHtml(s.status)}</span></td>
        ${isAdmin ? `
          <td style="text-align:right">
            <div class="action-btns">
              <button type="button" class="icon-btn icon-btn-edit" data-edit="${escapeHtml(s.id)}" title="Edit student">${Icons.edit}</button>
              <button type="button" class="icon-btn icon-btn-delete" data-delete="${escapeHtml(s.id)}" title="Delete student">${Icons.trash}</button>
            </div>
          </td>` : ""}
      </tr>
    `).join("");

    if (isAdmin) {
      tbody.querySelectorAll("[data-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
          const st = Store.data.students.find(x => x.id === btn.dataset.edit);
          if (st) this.openFormModal(st);
        });
      });
      tbody.querySelectorAll("[data-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
          const st = Store.data.students.find(x => x.id === btn.dataset.delete);
          if (!st) return;
          App.confirm({
            title: "Delete Student",
            message: `Are you sure you want to permanently remove "${st.name}" (${st.id}) and their exam records?`,
            confirmText: "Delete",
            onConfirm: () => {
              Store.data.students = Store.data.students.filter(x => x.id !== st.id);
              Store.data.results = Store.data.results.filter(r => r.studentId !== st.id);
              Store.data.attendance.forEach(a => delete a.records[st.id]);
              Store.logActivity(`Removed student ${st.name} (${st.id})`);
              this.render(App.viewEl);
              App.toast("Student Deleted", `${st.name} has been removed.`, "success");
            }
          });
        });
      });
    }
  },

  openFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const defaultId = isEdit ? existing.id : nextStudentId();

    App.openModal({
      title: isEdit ? "Edit Student" : "Add New Student",
      subtitle: isEdit ? `Update details for ${existing.id}` : "Fill in student academic details below",
      body: `
        <form id="studentForm" novalidate>
          <div id="studentFormError" class="alert alert-danger hidden"></div>
          <div class="form-grid">
            <div class="form-group">
              <label for="stId">Student ID <span class="required-star">*</span></label>
              <input id="stId" class="form-control" value="${escapeHtml(defaultId)}" ${isEdit ? "readonly style='background:var(--bg-page)'" : ""} required />
            </div>
            <div class="form-group">
              <label for="stStatus">Status</label>
              <select id="stStatus" class="form-control">
                <option value="Active" ${(!isEdit || existing.status === "Active") ? "selected" : ""}>Active</option>
                <option value="Inactive" ${(isEdit && existing.status === "Inactive") ? "selected" : ""}>Inactive</option>
              </select>
            </div>
            <div class="form-group span-2">
              <label for="stName">Full Name <span class="required-star">*</span></label>
              <input id="stName" class="form-control" placeholder="e.g. Mohamed Ali Hassan" value="${escapeHtml(existing?.name || "")}" required />
            </div>
            <div class="form-group">
              <label for="stEmail">Email Address <span class="required-star">*</span></label>
              <input id="stEmail" type="email" class="form-control" placeholder="name@unismart.edu" value="${escapeHtml(existing?.email || "")}" required />
            </div>
            <div class="form-group">
              <label for="stPhone">Phone Number</label>
              <input id="stPhone" class="form-control" placeholder="+252 61 5000000" value="${escapeHtml(existing?.phone || "")}" />
            </div>
            <div class="form-group">
              <label for="stDept">Department <span class="required-star">*</span></label>
              <select id="stDept" class="form-control" required>
                <option value="">Select department...</option>
                ${DEPARTMENTS.map(d => `<option value="${escapeHtml(d)}" ${existing?.department === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="stSem">Semester <span class="required-star">*</span></label>
              <select id="stSem" class="form-control" required>
                <option value="">Select semester...</option>
                ${SEMESTERS.map(s => `<option value="${escapeHtml(s)}" ${existing?.semester === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" id="cancelStudentModal">Cancel</button>
            <button type="submit" class="btn btn-primary">${Icons.save} ${isEdit ? "Save Changes" : "Add Student"}</button>
          </div>
        </form>
      `
    });

    document.getElementById("cancelStudentModal").addEventListener("click", App.closeModal);
    document.getElementById("studentForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("stId").value.trim();
      const name = document.getElementById("stName").value.trim();
      const email = document.getElementById("stEmail").value.trim();
      const phone = document.getElementById("stPhone").value.trim();
      const department = document.getElementById("stDept").value;
      const semester = document.getElementById("stSem").value;
      const status = document.getElementById("stStatus").value;
      const errBox = document.getElementById("studentFormError");

      const showErr = (msg) => {
        errBox.textContent = msg;
        errBox.classList.remove("hidden");
      };

      if (!id || !name || !email || !department || !semester) {
        return showErr("Please fill in all required fields marked with *.");
      }
      if (!isValidEmail(email)) {
        return showErr("Please enter a valid university email address.");
      }
      if (!isEdit && Store.data.students.some(s => s.id.toLowerCase() === id.toLowerCase())) {
        return showErr(`Student ID "${id}" already exists. Please use a unique ID.`);
      }
      if (Store.data.students.some(s => s.email.toLowerCase() === email.toLowerCase() && (!isEdit || s.id !== existing.id))) {
        return showErr(`Email "${email}" is already registered to another student.`);
      }

      if (isEdit) {
        Object.assign(existing, { name, email, phone, department, semester, status });
        Store.logActivity(`Updated student profile: ${name} (${id})`);
        App.toast("Student Updated", `${name}'s record has been updated.`, "success");
      } else {
        Store.data.students.unshift({ id, name, email, phone, department, semester, status });
        Store.logActivity(`Added new student: ${name} (${id})`);
        App.toast("Student Added", `${name} enrolled successfully.`, "success");
      }

      Store.save();
      App.closeModal();
      this.render(App.viewEl);
    });
  }
};

/* =====================================================================
   3. TEACHER MANAGEMENT MODULE
   ===================================================================== */
const TeachersModule = {
  search: "",

  render(container) {
    container.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-filters">
          <div class="search-box">
            ${Icons.search}
            <input type="search" id="teacherSearch" class="form-control" placeholder="Search teachers by name, email or dept..." value="${escapeHtml(this.search)}" />
          </div>
        </div>
        <button type="button" id="addTeacherBtn" class="btn btn-primary">${Icons.plus} Add Teacher</button>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Faculty &amp; Teachers</h3>
            <p class="card-subtitle" id="teacherCountLabel"></p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Department</th>
                <th>Title</th>
                <th>Assigned Courses</th>
                <th style="text-align:right">Actions</th>
              </tr>
            </thead>
            <tbody id="teachersTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const refresh = () => this.renderRows(container);
    refresh();

    container.querySelector("#teacherSearch").addEventListener("input", e => {
      this.search = e.target.value;
      refresh();
    });
    container.querySelector("#addTeacherBtn").addEventListener("click", () => this.openFormModal());
  },

  renderRows(container) {
    const q = this.search.trim().toLowerCase();
    const list = Store.data.teachers.filter(t =>
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q) ||
      t.department.toLowerCase().includes(q)
    );
    container.querySelector("#teacherCountLabel").textContent = `${list.length} teacher${list.length === 1 ? "" : "s"} listed`;
    const tbody = container.querySelector("#teachersTableBody");

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state">${Icons.empty}<h4>No teachers found</h4></div></td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(t => {
      const assigned = (t.courseIds || [])
        .map(cid => Store.data.courses.find(c => c.id === cid))
        .filter(Boolean);
      return `
        <tr>
          <td>
            <div class="cell-person">
              <div class="avatar avatar-table">${escapeHtml(getInitials(t.name))}</div>
              <div>
                <div class="cell-person-name">${escapeHtml(t.name)}</div>
                <div class="cell-person-sub">${escapeHtml(t.email)}</div>
              </div>
            </div>
          </td>
          <td>${escapeHtml(t.department)}</td>
          <td><span class="badge badge-neutral">${escapeHtml(t.title || "Lecturer")}</span></td>
          <td>
            <div class="course-tags">
              ${assigned.length
                ? assigned.map(c => `<span class="course-tag" title="${escapeHtml(c.name)}">${escapeHtml(c.code)}</span>`).join("")
                : `<span class="cell-person-sub">No courses assigned</span>`}
            </div>
          </td>
          <td style="text-align:right">
            <div class="action-btns">
              <button type="button" class="icon-btn icon-btn-edit" data-edit="${escapeHtml(t.id)}" title="Edit teacher & assign courses">${Icons.edit}</button>
              <button type="button" class="icon-btn icon-btn-delete" data-delete="${escapeHtml(t.id)}" title="Delete teacher">${Icons.trash}</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const t = Store.data.teachers.find(x => x.id === btn.dataset.edit);
        if (t) this.openFormModal(t);
      });
    });

    tbody.querySelectorAll("[data-delete]").forEach(btn => {
      btn.addEventListener("click", () => {
        const t = Store.data.teachers.find(x => x.id === btn.dataset.delete);
        if (!t) return;
        App.confirm({
          title: "Delete Teacher",
          message: `Remove "${t.name}" from the faculty list? Their assigned courses will remain available.`,
          confirmText: "Delete",
          onConfirm: () => {
            Store.data.teachers = Store.data.teachers.filter(x => x.id !== t.id);
            Store.logActivity(`Removed teacher: ${t.name}`);
            this.render(App.viewEl);
            App.toast("Teacher Deleted", `${t.name} has been removed.`, "success");
          }
        });
      });
    });
  },

  openFormModal(existing = null) {
    const isEdit = Boolean(existing);
    const selectedIds = new Set(existing?.courseIds || []);

    App.openModal({
      title: isEdit ? "Edit Teacher & Courses" : "Add New Teacher",
      subtitle: "Assign one or more courses directly to this faculty member",
      body: `
        <form id="teacherForm" novalidate>
          <div id="teacherFormError" class="alert alert-danger hidden"></div>
          <div class="form-grid">
            <div class="form-group span-2">
              <label for="tcName">Full Name <span class="required-star">*</span></label>
              <input id="tcName" class="form-control" placeholder="e.g. Dr. Hassan Omar Ali" value="${escapeHtml(existing?.name || "")}" required />
            </div>
            <div class="form-group">
              <label for="tcEmail">Email Address <span class="required-star">*</span></label>
              <input id="tcEmail" type="email" class="form-control" placeholder="teacher@unismart.edu" value="${escapeHtml(existing?.email || "")}" required />
            </div>
            <div class="form-group">
              <label for="tcPhone">Phone</label>
              <input id="tcPhone" class="form-control" placeholder="+252 61 5500000" value="${escapeHtml(existing?.phone || "")}" />
            </div>
            <div class="form-group">
              <label for="tcDept">Department <span class="required-star">*</span></label>
              <select id="tcDept" class="form-control" required>
                <option value="">Select department...</option>
                ${DEPARTMENTS.map(d => `<option value="${escapeHtml(d)}" ${existing?.department === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="tcTitle">Academic Title</label>
              <select id="tcTitle" class="form-control">
                ${["Lecturer", "Senior Lecturer", "Assistant Professor", "Associate Professor", "Professor"].map(title =>
                  `<option value="${title}" ${(existing?.title || "Lecturer") === title ? "selected" : ""}>${title}</option>`
                ).join("")}
              </select>
            </div>
            <div class="form-group span-2">
              <label>Assign Courses</label>
              <div class="checkbox-grid">
                ${Store.data.courses.length ? Store.data.courses.map(c => `
                  <label class="checkbox-card">
                    <input type="checkbox" name="tcCourses" value="${escapeHtml(c.id)}" ${selectedIds.has(c.id) ? "checked" : ""} />
                    <div>
                      <strong>${escapeHtml(c.code)}</strong>
                      <span>${escapeHtml(c.name)}</span>
                    </div>
                  </label>
                `).join("") : `<span class="form-hint">No courses available yet. Create courses first.</span>`}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" id="cancelTeacherModal">Cancel</button>
            <button type="submit" class="btn btn-primary">${Icons.save} ${isEdit ? "Save Changes" : "Add Teacher"}</button>
          </div>
        </form>
      `
    });

    document.getElementById("cancelTeacherModal").addEventListener("click", App.closeModal);
    document.getElementById("teacherForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("tcName").value.trim();
      const email = document.getElementById("tcEmail").value.trim();
      const phone = document.getElementById("tcPhone").value.trim();
      const department = document.getElementById("tcDept").value;
      const title = document.getElementById("tcTitle").value;
      const courseIds = [...document.querySelectorAll('input[name="tcCourses"]:checked')].map(el => el.value);
      const errBox = document.getElementById("teacherFormError");

      const showErr = msg => {
        errBox.textContent = msg;
        errBox.classList.remove("hidden");
      };

      if (!name || !email || !department) {
        return showErr("Please enter teacher name, email, and department.");
      }
      if (!isValidEmail(email)) {
        return showErr("Please provide a valid email address.");
      }

      if (isEdit) {
        Object.assign(existing, { name, email, phone, department, title, courseIds });
        Store.logActivity(`Updated teacher ${name} (${courseIds.length} courses assigned)`);
        App.toast("Teacher Updated", `${name} saved with ${courseIds.length} assigned course(s).`, "success");
      } else {
        Store.data.teachers.unshift({ id: generateId("TC"), name, email, phone, department, title, courseIds });
        Store.logActivity(`Added new teacher: ${name}`);
        App.toast("Teacher Added", `${name} added to faculty.`, "success");
      }

      Store.save();
      App.closeModal();
      this.render(App.viewEl);
    });
  }
};

/* =====================================================================
   4. COURSE MANAGEMENT MODULE
   ===================================================================== */
const CoursesModule = {
  search: "",
  semFilter: "",

  render(container) {
    const isAdmin = App.user.role === "admin";
    const isStudent = App.user.role === "student";

    if (isStudent) {
      container.innerHTML = `
        <div class="cards-grid">
          ${Store.data.courses.map(c => {
            const teacher = getTeacherForCourse(c.id);
            const myRes = Store.data.results.find(r => r.courseId === c.id && r.studentId === App.user.refId);
            const grade = myRes ? calculateGrade(myRes.marks) : null;
            return `
              <div class="course-card">
                <div class="course-card-top">
                  <span class="course-code-pill">${escapeHtml(c.code)}</span>
                  <span class="badge badge-neutral">${c.credits} Credits</span>
                </div>
                <h3>${escapeHtml(c.name)}</h3>
                <div class="course-card-meta">
                  <span><strong>Department:</strong> ${escapeHtml(c.department)}</span>
                  <span><strong>Semester:</strong> ${escapeHtml(c.semester)}</span>
                  <span><strong>Instructor:</strong> ${escapeHtml(teacher ? teacher.name : "TBA")}</span>
                  <span><strong>My Grade:</strong> ${grade ? `<span class="badge ${grade.badge}">${grade.grade} (${myRes.marks}%)</span>` : "Not graded yet"}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-filters">
          <div class="search-box">
            ${Icons.search}
            <input type="search" id="courseSearch" class="form-control" placeholder="Search course code or name..." value="${escapeHtml(this.search)}" />
          </div>
          <select id="courseSemFilter" class="form-control filter-select">
            <option value="">All Semesters</option>
            ${SEMESTERS.map(s => `<option value="${escapeHtml(s)}" ${this.semFilter === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
          </select>
        </div>
        ${isAdmin ? `<button type="button" id="addCourseBtn" class="btn btn-primary">${Icons.plus} Add Course</button>` : ""}
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Course Catalog</h3>
            <p class="card-subtitle" id="courseCountLabel"></p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Credits</th>
                <th>Assigned Teacher</th>
                ${isAdmin ? `<th style="text-align:right">Actions</th>` : ""}
              </tr>
            </thead>
            <tbody id="coursesTableBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const refresh = () => this.renderRows(container, isAdmin);
    refresh();

    container.querySelector("#courseSearch").addEventListener("input", e => {
      this.search = e.target.value;
      refresh();
    });
    container.querySelector("#courseSemFilter").addEventListener("change", e => {
      this.semFilter = e.target.value;
      refresh();
    });
    const addBtn = container.querySelector("#addCourseBtn");
    if (addBtn) addBtn.addEventListener("click", () => this.openFormModal());
  },

  renderRows(container, isAdmin) {
    const q = this.search.trim().toLowerCase();
    const list = Store.data.courses.filter(c => {
      const matchQ = !q ||
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q);
      const matchSem = !this.semFilter || c.semester === this.semFilter;
      return matchQ && matchSem;
    });

    container.querySelector("#courseCountLabel").textContent = `${list.length} of ${Store.data.courses.length} courses`;
    const tbody = container.querySelector("#coursesTableBody");

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="${isAdmin ? 7 : 6}"><div class="empty-state">${Icons.empty}<h4>No courses found</h4></div></td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(c => {
      const teacher = getTeacherForCourse(c.id);
      return `
        <tr>
          <td><span class="course-code-pill">${escapeHtml(c.code)}</span></td>
          <td><strong>${escapeHtml(c.name)}</strong></td>
          <td>${escapeHtml(c.department)}</td>
          <td><span class="badge badge-primary">${escapeHtml(c.semester)}</span></td>
          <td>${escapeHtml(c.credits)}</td>
          <td>${teacher ? escapeHtml(teacher.name) : `<span class="cell-person-sub">Unassigned</span>`}</td>
          ${isAdmin ? `
            <td style="text-align:right">
              <div class="action-btns">
                <button type="button" class="icon-btn icon-btn-edit" data-edit="${escapeHtml(c.id)}" title="Edit course">${Icons.edit}</button>
                <button type="button" class="icon-btn icon-btn-delete" data-delete="${escapeHtml(c.id)}" title="Delete course">${Icons.trash}</button>
              </div>
            </td>` : ""}
        </tr>
      `;
    }).join("");

    if (isAdmin) {
      tbody.querySelectorAll("[data-edit]").forEach(btn => {
        btn.addEventListener("click", () => {
          const c = Store.data.courses.find(x => x.id === btn.dataset.edit);
          if (c) this.openFormModal(c);
        });
      });
      tbody.querySelectorAll("[data-delete]").forEach(btn => {
        btn.addEventListener("click", () => {
          const c = Store.data.courses.find(x => x.id === btn.dataset.delete);
          if (!c) return;
          App.confirm({
            title: "Delete Course",
            message: `Delete "${c.code} – ${c.name}"? Related attendance and result entries for this course will also be removed.`,
            confirmText: "Delete",
            onConfirm: () => {
              Store.data.courses = Store.data.courses.filter(x => x.id !== c.id);
              Store.data.teachers.forEach(t => {
                t.courseIds = (t.courseIds || []).filter(cid => cid !== c.id);
              });
              Store.data.attendance = Store.data.attendance.filter(a => a.courseId !== c.id);
              Store.data.results = Store.data.results.filter(r => r.courseId !== c.id);
              Store.logActivity(`Deleted course ${c.code} – ${c.name}`);
              this.render(App.viewEl);
              App.toast("Course Deleted", `${c.code} removed from catalog.`, "success");
            }
          });
        });
      });
    }
  },

  openFormModal(existing = null) {
    const isEdit = Boolean(existing);
    App.openModal({
      title: isEdit ? "Edit Course" : "Add New Course",
      subtitle: "Configure course code, name, department, and semester",
      body: `
        <form id="courseForm" novalidate>
          <div id="courseFormError" class="alert alert-danger hidden"></div>
          <div class="form-grid">
            <div class="form-group">
              <label for="crsCode">Course Code <span class="required-star">*</span></label>
              <input id="crsCode" class="form-control" placeholder="e.g. CS401" value="${escapeHtml(existing?.code || "")}" required />
            </div>
            <div class="form-group">
              <label for="crsCredits">Credits</label>
              <input id="crsCredits" type="number" min="1" max="6" class="form-control" value="${escapeHtml(existing?.credits ?? 3)}" />
            </div>
            <div class="form-group span-2">
              <label for="crsName">Course Name <span class="required-star">*</span></label>
              <input id="crsName" class="form-control" placeholder="e.g. Artificial Intelligence" value="${escapeHtml(existing?.name || "")}" required />
            </div>
            <div class="form-group">
              <label for="crsDept">Department <span class="required-star">*</span></label>
              <select id="crsDept" class="form-control" required>
                <option value="">Select department...</option>
                ${DEPARTMENTS.map(d => `<option value="${escapeHtml(d)}" ${existing?.department === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="crsSem">Semester <span class="required-star">*</span></label>
              <select id="crsSem" class="form-control" required>
                <option value="">Select semester...</option>
                ${SEMESTERS.map(s => `<option value="${escapeHtml(s)}" ${existing?.semester === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" id="cancelCourseModal">Cancel</button>
            <button type="submit" class="btn btn-primary">${Icons.save} ${isEdit ? "Save Changes" : "Add Course"}</button>
          </div>
        </form>
      `
    });

    document.getElementById("cancelCourseModal").addEventListener("click", App.closeModal);
    document.getElementById("courseForm").addEventListener("submit", e => {
      e.preventDefault();
      const code = document.getElementById("crsCode").value.trim().toUpperCase();
      const name = document.getElementById("crsName").value.trim();
      const department = document.getElementById("crsDept").value;
      const semester = document.getElementById("crsSem").value;
      const credits = parseInt(document.getElementById("crsCredits").value, 10) || 3;
      const errBox = document.getElementById("courseFormError");

      const showErr = msg => {
        errBox.textContent = msg;
        errBox.classList.remove("hidden");
      };

      if (!code || !name || !department || !semester) {
        return showErr("Please complete all required course fields.");
      }
      if (credits < 1 || credits > 6) {
        return showErr("Credits must be between 1 and 6.");
      }
      if (Store.data.courses.some(c => c.code.toUpperCase() === code && (!isEdit || c.id !== existing.id))) {
        return showErr(`Course code "${code}" already exists.`);
      }

      if (isEdit) {
        Object.assign(existing, { code, name, department, semester, credits });
        Store.logActivity(`Updated course ${code} – ${name}`);
        App.toast("Course Updated", `${code} saved successfully.`, "success");
      } else {
        Store.data.courses.push({ id: generateId("CRS"), code, name, department, semester, credits });
        Store.logActivity(`Added new course ${code} – ${name}`);
        App.toast("Course Added", `${code} – ${name} created.`, "success");
      }

      Store.save();
      App.closeModal();
      this.render(App.viewEl);
    });
  }
};

/* =====================================================================
   5. ATTENDANCE MODULE
   ===================================================================== */
const AttendanceModule = {
  selectedCourseId: "",
  selectedDate: "",
  draftRecords: {},

  render(container) {
    if (App.user.role === "student") {
      this.renderStudentAttendance(container);
      return;
    }

    if (!this.selectedCourseId && Store.data.courses.length) {
      this.selectedCourseId = Store.data.courses[0].id;
    }
    if (!this.selectedDate) {
      this.selectedDate = todayISO();
    }

    this.loadDraft();

    container.innerHTML = `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Mark Class Attendance</h3>
            <p class="card-subtitle">Select a course and date, mark each student, then click Save Attendance</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" id="markAllPresentBtn" class="btn btn-soft btn-sm">All Present</button>
            <button type="button" id="markAllAbsentBtn" class="btn btn-outline btn-sm">All Absent</button>
            <button type="button" id="saveAttendanceBtn" class="btn btn-primary">${Icons.save} Save Attendance</button>
          </div>
        </div>
        <div class="card-body">
          <div class="form-grid" style="max-width:620px;margin-bottom:6px">
            <div class="form-group">
              <label for="attCourseSelect">Course</label>
              <select id="attCourseSelect" class="form-control">
                ${Store.data.courses.map(c => `<option value="${escapeHtml(c.id)}" ${this.selectedCourseId === c.id ? "selected" : ""}>${escapeHtml(c.code)} – ${escapeHtml(c.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="attDateInput">Date</label>
              <input id="attDateInput" type="date" class="form-control" value="${escapeHtml(this.selectedDate)}" />
            </div>
          </div>

          <div class="mini-stats-row" id="attSummaryRow"></div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Department</th>
                <th style="text-align:right">Attendance Status</th>
              </tr>
            </thead>
            <tbody id="attSheetBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Saved Attendance History</h3>
            <p class="card-subtitle">Click Load to review or edit any previous session</p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Late</th>
                <th>Rate</th>
                <th style="text-align:right">Action</th>
              </tr>
            </thead>
            <tbody id="attHistoryBody"></tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector("#attCourseSelect").addEventListener("change", e => {
      this.selectedCourseId = e.target.value;
      this.loadDraft();
      this.renderSheet(container);
    });
    container.querySelector("#attDateInput").addEventListener("change", e => {
      this.selectedDate = e.target.value;
      this.loadDraft();
      this.renderSheet(container);
    });
    container.querySelector("#markAllPresentBtn").addEventListener("click", () => {
      Store.data.students.forEach(s => { this.draftRecords[s.id] = "Present"; });
      this.renderSheet(container);
    });
    container.querySelector("#markAllAbsentBtn").addEventListener("click", () => {
      Store.data.students.forEach(s => { this.draftRecords[s.id] = "Absent"; });
      this.renderSheet(container);
    });
    container.querySelector("#saveAttendanceBtn").addEventListener("click", () => {
      if (!this.selectedCourseId || !this.selectedDate) {
        App.toast("Missing Selection", "Please choose both a course and date.", "warning");
        return;
      }
      const existing = Store.data.attendance.find(a => a.courseId === this.selectedCourseId && a.date === this.selectedDate);
      if (existing) {
        existing.records = { ...this.draftRecords };
      } else {
        Store.data.attendance.push({
          id: generateId("ATT"),
          date: this.selectedDate,
          courseId: this.selectedCourseId,
          records: { ...this.draftRecords }
        });
      }
      const course = Store.data.courses.find(c => c.id === this.selectedCourseId);
      Store.logActivity(`Attendance saved for ${course ? course.code : "course"} (${formatReadableDate(this.selectedDate)})`);
      Store.save();
      this.renderHistory(container);
      App.toast("Attendance Saved", `Records saved for ${course ? course.code : "course"} on ${formatReadableDate(this.selectedDate)}.`, "success");
    });

    this.renderSheet(container);
    this.renderHistory(container);
  },

  loadDraft() {
    const existing = Store.data.attendance.find(a => a.courseId === this.selectedCourseId && a.date === this.selectedDate);
    this.draftRecords = {};
    Store.data.students.forEach(s => {
      this.draftRecords[s.id] = existing?.records?.[s.id] || "Present";
    });
  },

  renderSheet(container) {
    const tbody = container.querySelector("#attSheetBody");
    const summaryRow = container.querySelector("#attSummaryRow");

    let present = 0, absent = 0, late = 0;
    Store.data.students.forEach(s => {
      const v = this.draftRecords[s.id] || "Present";
      if (v === "Present") present++;
      else if (v === "Absent") absent++;
      else if (v === "Late") late++;
    });
    const total = Store.data.students.length;
    const rate = total ? Math.round(((present + late) / total) * 100) : 0;

    summaryRow.innerHTML = `
      <div class="mini-stat"><span>Total Students</span><strong>${total}</strong></div>
      <div class="mini-stat"><span>Present</span><strong style="color:var(--success-600)">${present}</strong></div>
      <div class="mini-stat"><span>Absent</span><strong style="color:var(--danger-600)">${absent}</strong></div>
      <div class="mini-stat"><span>Attendance Rate</span><strong style="color:var(--primary-700)">${rate}%</strong></div>
    `;

    tbody.innerHTML = Store.data.students.map(s => {
      const status = this.draftRecords[s.id] || "Present";
      return `
        <tr>
          <td>
            <div class="cell-person">
              <div class="avatar avatar-table">${escapeHtml(getInitials(s.name))}</div>
              <div>
                <div class="cell-person-name">${escapeHtml(s.name)}</div>
                <div class="cell-person-sub">${escapeHtml(s.semester)}</div>
              </div>
            </div>
          </td>
          <td><code>${escapeHtml(s.id)}</code></td>
          <td>${escapeHtml(s.department)}</td>
          <td style="text-align:right">
            <div class="attendance-toggle" role="group" aria-label="Attendance for ${escapeHtml(s.name)}">
              <button type="button" class="att-btn ${status === "Present" ? "active-present" : ""}" data-stu="${escapeHtml(s.id)}" data-val="Present">Present</button>
              <button type="button" class="att-btn ${status === "Absent" ? "active-absent" : ""}" data-stu="${escapeHtml(s.id)}" data-val="Absent">Absent</button>
              <button type="button" class="att-btn ${status === "Late" ? "active-late" : ""}" data-stu="${escapeHtml(s.id)}" data-val="Late">Late</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".att-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.draftRecords[btn.dataset.stu] = btn.dataset.val;
        this.renderSheet(container);
      });
    });
  },

  renderHistory(container) {
    const tbody = container.querySelector("#attHistoryBody");
    const sorted = [...Store.data.attendance].sort((a, b) => b.date.localeCompare(a.date));

    if (!sorted.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state">${Icons.empty}<h4>No attendance records saved yet</h4></div></td></tr>`;
      return;
    }

    tbody.innerHTML = sorted.map(session => {
      const course = Store.data.courses.find(c => c.id === session.courseId);
      let p = 0, a = 0, l = 0;
      Object.values(session.records).forEach(st => {
        if (st === "Present") p++;
        else if (st === "Absent") a++;
        else if (st === "Late") l++;
      });
      const total = p + a + l;
      const rate = total ? Math.round(((p + l) / total) * 100) : 0;
      return `
        <tr>
          <td><strong>${formatReadableDate(session.date)}</strong></td>
          <td>${course ? `<span class="course-code-pill">${escapeHtml(course.code)}</span> ${escapeHtml(course.name)}` : escapeHtml(session.courseId)}</td>
          <td><span class="badge badge-success">${p}</span></td>
          <td><span class="badge badge-danger">${a}</span></td>
          <td><span class="badge badge-warning">${l}</span></td>
          <td><strong>${rate}%</strong></td>
          <td style="text-align:right">
            <button type="button" class="btn btn-soft btn-sm" data-load-course="${escapeHtml(session.courseId)}" data-load-date="${escapeHtml(session.date)}">Load</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-load-course]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.selectedCourseId = btn.dataset.loadCourse;
        this.selectedDate = btn.dataset.loadDate;
        this.render(container);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  },

  renderStudentAttendance(container) {
    const sid = App.user.refId;
    const stats = getStudentAttendanceStats(sid);
    const rows = [...Store.data.attendance]
      .filter(s => s.records[sid])
      .sort((a, b) => b.date.localeCompare(a.date));

    container.innerHTML = `
      <div class="mini-stats-row">
        <div class="mini-stat"><span>Total Sessions</span><strong>${stats.sessions}</strong></div>
        <div class="mini-stat"><span>Present</span><strong style="color:var(--success-600)">${stats.present}</strong></div>
        <div class="mini-stat"><span>Absent</span><strong style="color:var(--danger-600)">${stats.absent}</strong></div>
        <div class="mini-stat"><span>Rate</span><strong style="color:var(--primary-700)">${stats.rate}%</strong></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">My Attendance Log</h3>
            <p class="card-subtitle">Complete attendance history across your courses</p>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>Date</th><th>Course</th><th>Status</th></tr></thead>
            <tbody>
              ${rows.length ? rows.map(s => {
                const course = Store.data.courses.find(c => c.id === s.courseId);
                const st = s.records[sid];
                const badge = st === "Present" ? "badge-success" : st === "Absent" ? "badge-danger" : "badge-warning";
                return `
                  <tr>
                    <td><strong>${formatReadableDate(s.date)}</strong></td>
                    <td>${course ? `<span class="course-code-pill">${escapeHtml(course.code)}</span> ${escapeHtml(course.name)}` : s.courseId}</td>
                    <td><span class="badge ${badge}">${escapeHtml(st)}</span></td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="3"><div class="empty-state"><h4>No attendance records yet</h4></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};

/* =====================================================================
   6. EXAM RESULTS MODULE
   ===================================================================== */
const ResultsModule = {
  selectedCourseId: "",
  selectedExamType: "Final Exam",
  search: "",

  render(container) {
    const isStudent = App.user.role === "student";
    if (!this.selectedCourseId && Store.data.courses.length) {
      this.selectedCourseId = Store.data.courses[0].id;
    }

    if (isStudent) {
      this.renderStudentResults(container);
      return;
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom:20px">
        <div class="card-header">
          <div>
            <h3 class="card-title">Enter Exam Marks</h3>
            <p class="card-subtitle">Grades and GPA calculate automatically as you type marks (0–100)</p>
          </div>
          <button type="button" id="saveAllMarksBtn" class="btn btn-primary">${Icons.save} Save All Marks</button>
        </div>
        <div class="card-body" style="padding-bottom:6px">
          <div class="form-grid" style="max-width:620px">
            <div class="form-group">
              <label for="resCourseSelect">Course</label>
              <select id="resCourseSelect" class="form-control">
                ${Store.data.courses.map(c => `<option value="${escapeHtml(c.id)}" ${this.selectedCourseId === c.id ? "selected" : ""}>${escapeHtml(c.code)} – ${escapeHtml(c.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="resExamSelect">Exam Type</label>
              <select id="resExamSelect" class="form-control">
                ${["Midterm", "Final Exam", "Quiz", "Assignment"].map(t => `<option value="${t}" ${this.selectedExamType === t ? "selected" : ""}>${t}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Student ID</th>
                <th>Marks (0–100)</th>
                <th>Auto Grade</th>
                <th>GPA</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="marksEntryBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">All Published Exam Results</h3>
            <p class="card-subtitle">Search student or course results</p>
          </div>
          <div class="search-box" style="max-width:280px">
            ${Icons.search}
            <input type="search" id="resultSearch" class="form-control" placeholder="Search results..." value="${escapeHtml(this.search)}" />
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Exam Type</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>Status</th>
                <th style="text-align:right">Action</th>
              </tr>
            </thead>
            <tbody id="allResultsBody"></tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelector("#resCourseSelect").addEventListener("change", e => {
      this.selectedCourseId = e.target.value;
      this.renderEntryRows(container);
    });
    container.querySelector("#resExamSelect").addEventListener("change", e => {
      this.selectedExamType = e.target.value;
      this.renderEntryRows(container);
    });
    container.querySelector("#resultSearch").addEventListener("input", e => {
      this.search = e.target.value;
      this.renderPublishedRows(container);
    });

    container.querySelector("#saveAllMarksBtn").addEventListener("click", () => {
      const inputs = [...container.querySelectorAll(".mark-input")];
      let savedCount = 0;
      let invalid = false;

      inputs.forEach(input => {
        const raw = input.value.trim();
        if (raw === "") return;
        const marks = Number(raw);
        if (Number.isNaN(marks) || marks < 0 || marks > 100) {
          input.classList.add("is-invalid");
          invalid = true;
        } else {
          input.classList.remove("is-invalid");
        }
      });

      if (invalid) {
        App.toast("Invalid Marks", "Marks must be numbers between 0 and 100.", "error");
        return;
      }

      inputs.forEach(input => {
        const raw = input.value.trim();
        if (raw === "") return;
        const marks = Math.round(Number(raw));
        const studentId = input.dataset.stu;
        const existing = Store.data.results.find(r =>
          r.studentId === studentId &&
          r.courseId === this.selectedCourseId &&
          r.examType === this.selectedExamType
        );
        if (existing) {
          existing.marks = marks;
          existing.date = todayISO();
        } else {
          Store.data.results.unshift({
            id: generateId("RES"),
            studentId,
            courseId: this.selectedCourseId,
            examType: this.selectedExamType,
            marks,
            date: todayISO()
          });
        }
        savedCount++;
      });

      if (!savedCount) {
        App.toast("Nothing to Save", "Enter at least one student mark before saving.", "warning");
        return;
      }

      const course = Store.data.courses.find(c => c.id === this.selectedCourseId);
      Store.logActivity(`Saved ${savedCount} ${this.selectedExamType} marks for ${course ? course.code : "course"}`);
      Store.save();
      this.renderPublishedRows(container);
      App.toast("Results Saved", `${savedCount} mark(s) updated with automatic grades.`, "success");
    });

    this.renderEntryRows(container);
    this.renderPublishedRows(container);
  },

  renderEntryRows(container) {
    const tbody = container.querySelector("#marksEntryBody");
    tbody.innerHTML = Store.data.students.map(s => {
      const existing = Store.data.results.find(r =>
        r.studentId === s.id &&
        r.courseId === this.selectedCourseId &&
        r.examType === this.selectedExamType
      );
      const val = existing ? existing.marks : "";
      const g = val !== "" ? calculateGrade(val) : { grade: "-", gpa: 0, status: "Pending", badge: "badge-neutral" };
      return `
        <tr>
          <td><strong>${escapeHtml(s.name)}</strong></td>
          <td><code>${escapeHtml(s.id)}</code></td>
          <td>
            <input type="number" min="0" max="100" class="form-control mark-input" data-stu="${escapeHtml(s.id)}" value="${escapeHtml(val)}" placeholder="0-100" />
          </td>
          <td id="autoGrade-${escapeHtml(s.id)}"><span class="badge ${g.badge}">${g.grade}</span></td>
          <td id="autoGpa-${escapeHtml(s.id)}">${val !== "" ? g.gpa.toFixed(1) : "-"}</td>
          <td id="autoStatus-${escapeHtml(s.id)}"><span class="badge ${g.status === "Pass" ? "badge-success" : g.status === "Fail" ? "badge-danger" : "badge-neutral"}">${g.status}</span></td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".mark-input").forEach(input => {
      input.addEventListener("input", () => {
        const sid = input.dataset.stu;
        const raw = input.value.trim();
        const gradeCell = document.getElementById(`autoGrade-${sid}`);
        const gpaCell = document.getElementById(`autoGpa-${sid}`);
        const statusCell = document.getElementById(`autoStatus-${sid}`);
        if (!gradeCell || !gpaCell || !statusCell) return;
        if (raw === "" || Number.isNaN(Number(raw)) || Number(raw) < 0 || Number(raw) > 100) {
          if (raw !== "") input.classList.add("is-invalid");
          else input.classList.remove("is-invalid");
          gradeCell.innerHTML = `<span class="badge badge-neutral">-</span>`;
          gpaCell.textContent = "-";
          statusCell.innerHTML = `<span class="badge badge-neutral">${raw === "" ? "Pending" : "Invalid"}</span>`;
          return;
        }
        input.classList.remove("is-invalid");
        const g = calculateGrade(Number(raw));
        gradeCell.innerHTML = `<span class="badge ${g.badge}">${g.grade}</span>`;
        gpaCell.textContent = g.gpa.toFixed(1);
        statusCell.innerHTML = `<span class="badge ${g.status === "Pass" ? "badge-success" : "badge-danger"}">${g.status}</span>`;
      });
    });
  },

  renderPublishedRows(container) {
    const q = this.search.trim().toLowerCase();
    const tbody = container.querySelector("#allResultsBody");

    const rows = Store.data.results.filter(r => {
      const stu = Store.data.students.find(s => s.id === r.studentId);
      const crs = Store.data.courses.find(c => c.id === r.courseId);
      if (!q) return true;
      return (stu && stu.name.toLowerCase().includes(q)) ||
        (stu && stu.id.toLowerCase().includes(q)) ||
        (crs && crs.code.toLowerCase().includes(q)) ||
        (crs && crs.name.toLowerCase().includes(q));
    });

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state">${Icons.empty}<h4>No results found</h4></div></td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map(r => {
      const stu = Store.data.students.find(s => s.id === r.studentId);
      const crs = Store.data.courses.find(c => c.id === r.courseId);
      const g = calculateGrade(r.marks);
      return `
        <tr>
          <td>
            <div class="cell-person-name">${escapeHtml(stu ? stu.name : r.studentId)}</div>
            <div class="cell-person-sub">${escapeHtml(r.studentId)}</div>
          </td>
          <td>${crs ? `<span class="course-code-pill">${escapeHtml(crs.code)}</span> ${escapeHtml(crs.name)}` : r.courseId}</td>
          <td>${escapeHtml(r.examType)}</td>
          <td><strong>${r.marks}</strong> / 100</td>
          <td><span class="badge ${g.badge}">${g.grade}</span></td>
          <td><span class="badge ${g.status === "Pass" ? "badge-success" : "badge-danger"}">${g.status}</span></td>
          <td style="text-align:right">
            <button type="button" class="icon-btn icon-btn-delete" data-del-res="${escapeHtml(r.id)}" title="Delete result">${Icons.trash}</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll("[data-del-res]").forEach(btn => {
      btn.addEventListener("click", () => {
        const res = Store.data.results.find(x => x.id === btn.dataset.delRes);
        if (!res) return;
        App.confirm({
          title: "Delete Exam Result",
          message: "Are you sure you want to delete this exam mark record?",
          confirmText: "Delete",
          onConfirm: () => {
            Store.data.results = Store.data.results.filter(x => x.id !== res.id);
            Store.save();
            this.render(container);
            App.toast("Result Deleted", "Exam record removed.", "success");
          }
        });
      });
    });
  },

  renderStudentResults(container) {
    const myResults = Store.data.results.filter(r => r.studentId === App.user.refId);
    const avg = myResults.length ? Math.round(myResults.reduce((s, r) => s + Number(r.marks), 0) / myResults.length) : 0;
    const gpa = myResults.length ? (myResults.reduce((s, r) => s + calculateGrade(r.marks).gpa, 0) / myResults.length).toFixed(2) : "0.00";

    container.innerHTML = `
      <div class="mini-stats-row">
        <div class="mini-stat"><span>Exams Graded</span><strong>${myResults.length}</strong></div>
        <div class="mini-stat"><span>Average Score</span><strong>${avg}%</strong></div>
        <div class="mini-stat"><span>Cumulative GPA</span><strong style="color:var(--primary-700)">${gpa}</strong></div>
        <div class="mini-stat"><span>Overall Grade</span><strong>${myResults.length ? calculateGrade(avg).grade : "-"}</strong></div>
      </div>
      <div class="card">
        <div class="card-header">
          <div><h3 class="card-title">My Academic Transcript</h3><p class="card-subtitle">Official exam results</p></div>
          <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${Icons.printer} Print Transcript</button>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Exam Type</th><th>Date</th><th>Marks</th><th>Grade</th><th>GPA</th><th>Status</th></tr></thead>
            <tbody>
              ${myResults.length ? myResults.map(r => {
                const c = Store.data.courses.find(x => x.id === r.courseId);
                const g = calculateGrade(r.marks);
                return `
                  <tr>
                    <td><span class="course-code-pill">${escapeHtml(c ? c.code : r.courseId)}</span> ${escapeHtml(c ? c.name : "")}</td>
                    <td>${escapeHtml(r.examType)}</td>
                    <td>${formatReadableDate(r.date)}</td>
                    <td><strong>${r.marks}</strong> / 100</td>
                    <td><span class="badge ${g.badge}">${g.grade}</span></td>
                    <td>${g.gpa.toFixed(1)}</td>
                    <td><span class="badge ${g.status === "Pass" ? "badge-success" : "badge-danger"}">${g.status}</span></td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="7"><div class="empty-state"><h4>No results published yet</h4></div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};

/* =====================================================================
   7. REPORTS MODULE
   ===================================================================== */
const ReportsModule = {
  activeTab: "performance",
  deptFilter: "",
  courseFilter: "",

  render(container) {
    const isStudent = App.user.role === "student";
    container.innerHTML = `
      <div class="print-header">
        <h2>UniSmart – Smart Student Management System</h2>
        <p>${this.activeTab === "performance" ? "Student Performance Report" : "Attendance Report"} &bull; Generated on ${new Date().toLocaleDateString("en-US", { dateStyle: "full" })}</p>
      </div>

      <div class="toolbar no-print">
        <div class="page-tabs" style="margin-bottom:0">
          <button type="button" class="page-tab ${this.activeTab === "performance" ? "active" : ""}" data-tab="performance">Performance Report</button>
          <button type="button" class="page-tab ${this.activeTab === "attendance" ? "active" : ""}" data-tab="attendance">Attendance Report</button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${!isStudent && this.activeTab === "performance" ? `
            <select id="repDeptFilter" class="form-control filter-select">
              <option value="">All Departments</option>
              ${DEPARTMENTS.map(d => `<option value="${escapeHtml(d)}" ${this.deptFilter === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
            </select>` : ""}
          ${!isStudent && this.activeTab === "attendance" ? `
            <select id="repCourseFilter" class="form-control filter-select">
              <option value="">All Courses</option>
              ${Store.data.courses.map(c => `<option value="${escapeHtml(c.id)}" ${this.courseFilter === c.id ? "selected" : ""}>${escapeHtml(c.code)} – ${escapeHtml(c.name)}</option>`).join("")}
            </select>` : ""}
          <button type="button" id="repExportBtn" class="btn btn-outline">${Icons.download} Export CSV</button>
          <button type="button" id="repPrintBtn" class="btn btn-primary">${Icons.printer} Print Report</button>
        </div>
      </div>

      <div id="reportContent"></div>
    `;

    container.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeTab = btn.dataset.tab;
        this.render(container);
      });
    });

    const deptSel = container.querySelector("#repDeptFilter");
    if (deptSel) deptSel.addEventListener("change", e => {
      this.deptFilter = e.target.value;
      this.renderTabBody(container);
    });
    const crsSel = container.querySelector("#repCourseFilter");
    if (crsSel) crsSel.addEventListener("change", e => {
      this.courseFilter = e.target.value;
      this.renderTabBody(container);
    });

    container.querySelector("#repPrintBtn").addEventListener("click", () => window.print());
    container.querySelector("#repExportBtn").addEventListener("click", () => this.exportCurrentCSV());

    this.renderTabBody(container);
  },

  getTargetStudents() {
    if (App.user.role === "student") {
      return Store.data.students.filter(s => s.id === App.user.refId);
    }
    return Store.data.students.filter(s =>
      this.activeTab === "performance" && this.deptFilter ? s.department === this.deptFilter : true
    );
  },

  renderTabBody(container) {
    const wrap = container.querySelector("#reportContent");
    const students = this.getTargetStudents();

    if (this.activeTab === "performance") {
      const rows = students.map(s => {
        const res = Store.data.results.filter(r => r.studentId === s.id);
        const avg = res.length ? Math.round(res.reduce((sum, r) => sum + Number(r.marks), 0) / res.length) : 0;
        const gpa = res.length ? res.reduce((sum, r) => sum + calculateGrade(r.marks).gpa, 0) / res.length : 0;
        const g = res.length ? calculateGrade(avg) : { grade: "-", status: "No Data", badge: "badge-neutral" };
        return { student: s, exams: res.length, avg, gpa, g };
      }).sort((a, b) => b.avg - a.avg);

      const graded = rows.filter(r => r.exams > 0);
      const classAvg = graded.length ? Math.round(graded.reduce((sum, r) => sum + r.avg, 0) / graded.length) : 0;
      const topStudent = graded[0];
      const passedCount = graded.filter(r => r.avg >= 50).length;

      wrap.innerHTML = `
        <div class="mini-stats-row">
          <div class="mini-stat"><span>Students Included</span><strong>${rows.length}</strong></div>
          <div class="mini-stat"><span>Class Average</span><strong style="color:var(--primary-700)">${classAvg}%</strong></div>
          <div class="mini-stat"><span>Pass Count</span><strong style="color:var(--success-600)">${passedCount} / ${graded.length}</strong></div>
          <div class="mini-stat"><span>Top Score</span><strong>${topStudent ? `${topStudent.avg}%` : "-"}</strong></div>
        </div>
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Student Performance Report</h3>
              <p class="card-subtitle">Aggregated exam averages, GPA, and standing</p>
            </div>
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Exams</th>
                  <th>Average</th>
                  <th>GPA</th>
                  <th>Grade</th>
                  <th>Standing</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td>
                      <div class="cell-person-name">${escapeHtml(r.student.name)}</div>
                      <div class="cell-person-sub">${escapeHtml(r.student.id)}</div>
                    </td>
                    <td>${escapeHtml(r.student.department)}</td>
                    <td>${r.exams}</td>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;min-width:130px">
                        <div class="progress-track" style="flex:1">
                          <div class="progress-fill ${r.avg >= 75 ? "progress-fill-green" : r.avg >= 50 ? "progress-fill-amber" : "progress-fill-red"}" style="width:${r.avg}%"></div>
                        </div>
                        <strong>${r.exams ? `${r.avg}%` : "-"}</strong>
                      </div>
                    </td>
                    <td><strong>${r.exams ? r.gpa.toFixed(2) : "-"}</strong></td>
                    <td><span class="badge ${r.g.badge}">${r.g.grade}</span></td>
                    <td><span class="badge ${r.g.status === "Pass" ? "badge-success" : r.g.status === "Fail" ? "badge-danger" : "badge-neutral"}">${r.exams ? (r.avg >= 85 ? "Honors" : r.g.status) : "Pending"}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      const rows = students.map(s => ({
        student: s,
        ...getStudentAttendanceStats(s.id, this.courseFilter)
      })).sort((a, b) => b.rate - a.rate);

      const avgRate = rows.length ? Math.round(rows.reduce((sum, r) => sum + r.rate, 0) / rows.length) : 0;
      const goodStanding = rows.filter(r => r.rate >= 75).length;
      const atRisk = rows.filter(r => r.sessions > 0 && r.rate < 75).length;

      wrap.innerHTML = `
        <div class="mini-stats-row">
          <div class="mini-stat"><span>Students Included</span><strong>${rows.length}</strong></div>
          <div class="mini-stat"><span>Avg Attendance</span><strong style="color:var(--primary-700)">${avgRate}%</strong></div>
          <div class="mini-stat"><span>Good Standing (≥75%)</span><strong style="color:var(--success-600)">${goodStanding}</strong></div>
          <div class="mini-stat"><span>Below 75%</span><strong style="color:var(--danger-600)">${atRisk}</strong></div>
        </div>
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Attendance Summary Report</h3>
              <p class="card-subtitle">Presence rate calculated across recorded sessions</p>
            </div>
          </div>
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Sessions</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Late</th>
                  <th>Attendance Rate</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => `
                  <tr>
                    <td>
                      <div class="cell-person-name">${escapeHtml(r.student.name)}</div>
                      <div class="cell-person-sub">${escapeHtml(r.student.id)}</div>
                    </td>
                    <td>${escapeHtml(r.student.department)}</td>
                    <td>${r.sessions}</td>
                    <td><span class="badge badge-success">${r.present}</span></td>
                    <td><span class="badge badge-danger">${r.absent}</span></td>
                    <td><span class="badge badge-warning">${r.late}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;min-width:130px">
                        <div class="progress-track" style="flex:1">
                          <div class="progress-fill ${r.rate >= 75 ? "progress-fill-green" : r.rate >= 50 ? "progress-fill-amber" : "progress-fill-red"}" style="width:${r.rate}%"></div>
                        </div>
                        <strong>${r.rate}%</strong>
                      </div>
                    </td>
                    <td><span class="badge ${r.sessions === 0 ? "badge-neutral" : r.rate >= 75 ? "badge-success" : "badge-danger"}">${r.sessions === 0 ? "No Data" : r.rate >= 75 ? "Good" : "At Risk"}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
  },

  exportCurrentCSV() {
    const students = this.getTargetStudents();
    if (this.activeTab === "performance") {
      const rows = students.map(s => {
        const res = Store.data.results.filter(r => r.studentId === s.id);
        const avg = res.length ? Math.round(res.reduce((sum, r) => sum + Number(r.marks), 0) / res.length) : 0;
        const gpa = res.length ? (res.reduce((sum, r) => sum + calculateGrade(r.marks).gpa, 0) / res.length).toFixed(2) : "0.00";
        const g = res.length ? calculateGrade(avg) : { grade: "-", status: "Pending" };
        return [s.id, s.name, s.department, res.length, avg, gpa, g.grade, g.status];
      });
      exportToCSV("unismart-performance-report.csv", ["Student ID", "Name", "Department", "Exams", "Average %", "GPA", "Grade", "Status"], rows);
    } else {
      const rows = students.map(s => {
        const st = getStudentAttendanceStats(s.id, this.courseFilter);
        return [s.id, s.name, s.department, st.sessions, st.present, st.absent, st.late, `${st.rate}%`];
      });
      exportToCSV("unismart-attendance-report.csv", ["Student ID", "Name", "Department", "Sessions", "Present", "Absent", "Late", "Rate"], rows);
    }
    App.toast("Report Exported", "CSV file downloaded successfully.", "success");
  }
};
