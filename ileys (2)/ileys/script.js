const storage = {
  students: 'ilays_students',
  teachers: 'ilays_teachers',
  exams: 'ilays_exams',
  grades: 'ilays_grades',
  attendance: 'ilays_attendance',
  books: 'ilays_books',
  fees: 'ilays_fees',
  notices: 'ilays_notices',
  staff: 'ilays_staff',
  transport: 'ilays_transport',
  settings: 'ilays_settings',
  requests: 'ilays_requests',
  users: 'ilays_users',
  currentUser: 'ilays_current_user'
};

const defaultData = {
  students: [
    { name: 'Abdi Mohamed', class: 'Grade 3', age: 9, parent: 'Hodan Ali', status: 'Active', email: 'abdi@ilays.com', phone: '0612345678', enrollment: '2026-02-10' },
    { name: 'Sahra Yare', class: 'Grade 5', age: 11, parent: 'Nur Osman', status: 'Active', email: 'sahra@ilays.com', phone: '0619876543', enrollment: '2026-01-15' }
  ],
  teachers: [
    { name: 'Fadumo Aden', subject: 'Mathematics', class: 'Grade 3', email: 'fadumo@ilays.com', phone: '0630001112' },
    { name: 'Omar Farah', subject: 'English', class: 'Grade 5', email: 'omar@ilays.com', phone: '0630001113' }
  ],
  exams: [
    { title: 'Midterm Exams', class: 'Grade 3', date: '2026-06-12', subject: 'Mathematics', maxScore: 100 }
  ],
  grades: [
    { student: 'Abdi Mohamed', exam: 'Midterm Exams', score: 88, remarks: 'Great progress' }
  ],
  attendance: [
    { date: '2026-05-20', class: 'Grade 3', present: 25, absent: 3, remarks: 'Good attendance' }
  ],
  books: [
    { title: 'Science Explorer', author: 'John Smith', category: 'Science', isbn: '978-0001', copies: 4 },
    { title: 'English Reader', author: 'Amina Warsame', category: 'Language', isbn: '978-0002', copies: 6 }
  ],
  fees: [
    { student: 'Sahra Yare', class: 'Grade 5', due: 400, paid: 320, balance: 80 }
  ],
  notices: [
    'Welcome to Ilays Primary School management dashboard.',
    'New exam schedule has been added for Grade 3.'
  ],
  staff: [
    { name: 'Asha Hassan', role: 'School Secretary', department: 'Administration' }
  ],
  transport: [
    { route: 'Route A', driver: 'Hassan', pickup: 'City Center', dropoff: 'Ilays School', status: 'On Time' },
    { route: 'Route B', driver: 'Amina', pickup: 'North Gate', dropoff: 'Ilays School', status: 'Delayed' },
    { route: 'Route C', driver: 'Omar', pickup: 'East Park', dropoff: 'Ilays School', status: 'On Time' }
  ],
  settings: { term: 'Term 2', start: '2026-04-01', end: '2026-07-15', hours: '8:00 AM - 4:00 PM' },
  requests: [],
  users: [
    { name: 'Admin User', email: 'admin@ilays.com', password: 'password', role: 'Admin' },
    { name: 'Parent User', email: 'parent@ilays.com', password: 'password', role: 'Parent' }
  ]
};

const pageSections = document.querySelectorAll('.page');
const navItems = document.querySelectorAll('.nav-item');
const topDate = document.getElementById('topDate');
const refreshBtn = document.getElementById('refreshBtn');
const quickActionButtons = document.querySelectorAll('.quick-actions button');

const state = {};

function loadFromStorage(key, defaultValue) {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : defaultValue;
}

function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initState() {
  state.students = loadFromStorage(storage.students, defaultData.students);
  state.teachers = loadFromStorage(storage.teachers, defaultData.teachers);
  state.exams = loadFromStorage(storage.exams, defaultData.exams);
  state.grades = loadFromStorage(storage.grades, defaultData.grades);
  state.attendance = loadFromStorage(storage.attendance, defaultData.attendance);
  state.books = loadFromStorage(storage.books, defaultData.books);
  state.fees = loadFromStorage(storage.fees, defaultData.fees);
  state.notices = loadFromStorage(storage.notices, defaultData.notices);
  state.staff = loadFromStorage(storage.staff, defaultData.staff);
  state.transport = loadFromStorage(storage.transport, defaultData.transport);
  state.settings = loadFromStorage(storage.settings, defaultData.settings);
  state.requests = loadFromStorage(storage.requests, defaultData.requests);
  state.users = loadFromStorage(storage.users, defaultData.users);
  state.currentUser = loadFromStorage(storage.currentUser, null);
}

function setActiveSection(targetId) {
  pageSections.forEach(page => {
    page.classList.toggle('active-page', page.id === targetId);
  });
  navItems.forEach(item => {
    item.classList.toggle('active', item.dataset.target === targetId);
  });
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB');
}

function renderDashboard() {
  const totalStudentsEl = document.getElementById('totalStudents');
  const totalTeachersEl = document.getElementById('totalTeachers');
  if (totalStudentsEl) totalStudentsEl.textContent = state.students.length;
  if (totalTeachersEl) totalTeachersEl.textContent = state.teachers.length;

  const upcomingExamEl = document.getElementById('upcomingExam');
  const pendingFeesEl = document.getElementById('pendingFees');
  const totalDueEl = document.getElementById('totalDue');
  const totalPaidEl = document.getElementById('totalPaid');
  const totalBalanceEl = document.getElementById('totalBalance');

  const upcoming = state.exams.length ? state.exams[0] : null;
  if (upcomingExamEl) upcomingExamEl.textContent = upcoming ? `${upcoming.title} - ${formatDate(upcoming.date)}` : 'No exams scheduled';

  const pendingTotal = state.fees.reduce((sum, record) => sum + record.balance, 0);
  if (pendingFeesEl) pendingFeesEl.textContent = `$${pendingTotal}`;

  const totalDue = state.fees.reduce((sum, record) => sum + record.due, 0);
  const totalPaid = state.fees.reduce((sum, record) => sum + record.paid, 0);
  const totalBalance = state.fees.reduce((sum, record) => sum + record.balance, 0);
  if (totalDueEl) totalDueEl.textContent = `$${totalDue}`;
  if (totalPaidEl) totalPaidEl.textContent = `$${totalPaid}`;
  if (totalBalanceEl) totalBalanceEl.textContent = `$${totalBalance}`;

  const dashboardGreeting = document.getElementById('dashboardGreeting');
  if (dashboardGreeting) {
    dashboardGreeting.textContent = state.currentUser ? `Hello, ${state.currentUser.name}! Here's your school finance overview.` : 'Good to see you, Guest';
  }

  const profileName = document.getElementById('profileName');
  const profileRole = document.getElementById('profileRole');
  if (profileName) {
    profileName.textContent = state.currentUser ? state.currentUser.name : 'Guest';
  }
  if (profileRole) {
    profileRole.textContent = state.currentUser ? state.currentUser.role || 'User' : 'Guest';
  }

  const noticeList = document.getElementById('noticeList');
  if (noticeList) {
    noticeList.innerHTML = '';
    state.notices.slice(0, 5).forEach(text => {
      const li = document.createElement('li');
      li.textContent = text;
      noticeList.appendChild(li);
    });
  }
}

function renderStudentTable() {
  const tbody = document.getElementById('studentTableBody');
  tbody.innerHTML = '';
  state.students.forEach((student, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.class}</td>
      <td>${student.age}</td>
      <td>${student.status}</td>
      <td><button class="secondary-btn" data-index="${index}" data-action="delete-student">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function renderStudentsList() {
  const tbody = document.getElementById('studentsList');
  tbody.innerHTML = '';
  const filter = document.getElementById('studentsFilter').value;
  const query = document.getElementById('studentsSearch').value.toLowerCase();
  state.students.filter(student => {
    if (filter !== 'All' && student.status !== filter) return false;
    return [student.name, student.class, student.parent, student.status].some(value => value.toLowerCase().includes(query));
  }).forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.class}</td>
      <td>${student.age}</td>
      <td>${student.parent}</td>
      <td>${student.status}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderTeacherTable() {
  const tbody = document.getElementById('teacherTableBody');
  tbody.innerHTML = '';
  state.teachers.forEach((teacher, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${teacher.name}</td>
      <td>${teacher.subject}</td>
      <td>${teacher.class}</td>
      <td>${teacher.email || teacher.phone}</td>
      <td><button class="secondary-btn" data-index="${index}" data-action="delete-teacher">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function renderExamTable() {
  const tbody = document.getElementById('examTableBody');
  tbody.innerHTML = '';
  state.exams.forEach((exam, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${exam.title}</td>
      <td>${exam.class}</td>
      <td>${formatDate(exam.date)}</td>
      <td>${exam.subject}</td>
      <td>${exam.maxScore}</td>
      <td><button class="secondary-btn" data-index="${index}" data-action="delete-exam">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

function renderGradeTable() {
  const tbody = document.getElementById('gradeTableBody');
  tbody.innerHTML = '';
  state.grades.forEach(grade => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${grade.student}</td>
      <td>${grade.exam}</td>
      <td>${grade.score}</td>
      <td>${grade.remarks}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderAttendanceTable() {
  const tbody = document.getElementById('attendanceTableBody');
  tbody.innerHTML = '';
  state.attendance.forEach(record => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${formatDate(record.date)}</td>
      <td>${record.class}</td>
      <td>${record.present}</td>
      <td>${record.absent}</td>
      <td>${record.remarks}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderBookTable() {
  const tbody = document.getElementById('bookTableBody');
  tbody.innerHTML = '';
  state.books.forEach((book, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.category}</td>
      <td>${book.copies}</td>
      <td><button class="secondary-btn" data-index="${index}" data-action="delete-book">Remove</button></td>
    `;
    tbody.appendChild(row);
  });
}

function renderFeeTable() {
  const tbody = document.getElementById('feeTableBody');
  tbody.innerHTML = '';
  state.fees.forEach(record => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${record.student}</td>
      <td>${record.class}</td>
      <td>$${record.due}</td>
      <td>$${record.paid}</td>
      <td>$${record.balance}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderTransportTable() {
  const tbody = document.getElementById('transportTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  state.transport.forEach(route => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${route.route}</td>
      <td>${route.driver}</td>
      <td>${route.pickup}</td>
      <td>${route.dropoff}</td>
      <td>${route.status}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderStaffTable() {
  const tbody = document.getElementById('staffTableBody');
  tbody.innerHTML = '';
  state.staff.forEach(member => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${member.name}</td>
      <td>${member.role}</td>
      <td>${member.department}</td>
    `;
    tbody.appendChild(row);
  });
}

function renderPortalAnnouncements() {
  const list = document.getElementById('portalAnnouncements');
  list.innerHTML = '';
  state.notices.slice(0, 5).forEach(notice => {
    const li = document.createElement('li');
    li.textContent = notice;
    list.appendChild(li);
  });
}

function showAuthScreen() {
  document.getElementById('authScreen').style.display = 'grid';
  document.querySelector('.app-shell').style.filter = 'blur(4px)';
}

function hideAuthScreen() {
  document.getElementById('authScreen').style.display = 'none';
  document.querySelector('.app-shell').style.filter = 'none';
}

function saveCurrentUser(user) {
  state.currentUser = user;
  saveToStorage(storage.currentUser, user);
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value.trim();
  const user = state.users.find(user => user.email.toLowerCase() === email && user.password === password);
  if (!user) {
    alert('Email or password is incorrect.');
    return;
  }
  saveCurrentUser(user);
  hideAuthScreen();
  renderAll();
}

function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const password = document.getElementById('signupPassword').value.trim();
  if (!name || !email || !password) return;
  if (state.users.some(user => user.email.toLowerCase() === email)) {
    alert('A user already exists with that email.');
    return;
  }
  const newUser = { name, email, password, role: 'Parent' };
  state.users.unshift(newUser);
  saveToStorage(storage.users, state.users);
  saveCurrentUser(newUser);
  hideAuthScreen();
  renderAll();
}

function toggleAuthTab(activeTab) {
  document.getElementById('showLoginBtn').classList.toggle('active', activeTab === 'login');
  document.getElementById('showSignupBtn').classList.toggle('active', activeTab === 'signup');
  document.getElementById('loginForm').classList.toggle('hidden', activeTab !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', activeTab !== 'signup');
}

function logout() {
  saveCurrentUser(null);
  showAuthScreen();
  document.getElementById('loginForm').reset();
  document.getElementById('signupForm').reset();
}

function renderSettings() {
  document.getElementById('termSelect').value = state.settings.term;
  document.getElementById('termStart').value = state.settings.start;
  document.getElementById('termEnd').value = state.settings.end;
  document.getElementById('officeHours').value = state.settings.hours;
}

function renderAll() {
  renderDashboard();
  renderStudentTable();
  renderStudentsList();
  renderTeacherTable();
  renderExamTable();
  renderGradeTable();
  renderAttendanceTable();
  renderBookTable();
  renderFeeTable();
  renderTransportTable();
  renderStaffTable();
  renderPortalAnnouncements();
  renderSettings();
}

function addStudent(event) {
  event.preventDefault();
  const studentName = document.getElementById('studentName').value.trim();
  const studentClass = document.getElementById('studentClass').value.trim();
  const studentAge = Number(document.getElementById('studentAge').value);
  const studentParent = document.getElementById('studentParent').value.trim();
  const studentEmail = document.getElementById('studentEmail').value.trim();
  const studentPhone = document.getElementById('studentPhone').value.trim();
  const studentEnrollment = document.getElementById('studentDate').value;
  const studentStatus = document.getElementById('studentStatus').value;

  if (!studentName || !studentClass || !studentAge || !studentParent || !studentEnrollment) {
    alert('Please complete all required student fields, including Class.');
    return;
  }

  const student = {
    name: studentName,
    class: studentClass,
    age: studentAge,
    parent: studentParent,
    email: studentEmail,
    phone: studentPhone,
    enrollment: studentEnrollment,
    status: studentStatus
  };

  state.students.unshift(student);
  saveToStorage(storage.students, state.students);
  renderAll();
  event.target.reset();
}

function addTeacher(event) {
  event.preventDefault();
  const teacher = {
    name: document.getElementById('teacherName').value.trim(),
    subject: document.getElementById('teacherSubject').value.trim(),
    class: document.getElementById('teacherClass').value.trim(),
    email: document.getElementById('teacherEmail').value.trim(),
    phone: document.getElementById('teacherPhone').value.trim()
  };
  state.teachers.unshift(teacher);
  saveToStorage(storage.teachers, state.teachers);
  renderAll();
  event.target.reset();
}

function addExam(event) {
  event.preventDefault();
  const exam = {
    title: document.getElementById('examTitle').value.trim(),
    class: document.getElementById('examClass').value.trim(),
    date: document.getElementById('examDate').value,
    subject: document.getElementById('examSubject').value.trim(),
    maxScore: Number(document.getElementById('examMaxScore').value)
  };
  state.exams.unshift(exam);
  saveToStorage(storage.exams, state.exams);
  state.notices.unshift(`Exam scheduled: ${exam.title} for ${exam.class} on ${formatDate(exam.date)}.`);
  saveToStorage(storage.notices, state.notices);
  renderAll();
  event.target.reset();
}

function addGrade() {
  const grade = {
    student: document.getElementById('gradeStudentName').value.trim(),
    exam: document.getElementById('gradeExamTitle').value.trim(),
    score: Number(document.getElementById('gradeScore').value),
    remarks: document.getElementById('gradeRemarks').value.trim() || 'Reviewed'
  };
  if (!grade.student || !grade.exam || isNaN(grade.score)) return;
  state.grades.unshift(grade);
  saveToStorage(storage.grades, state.grades);
  renderAll();
  document.getElementById('gradeStudentName').value = '';
  document.getElementById('gradeExamTitle').value = '';
  document.getElementById('gradeScore').value = '';
  document.getElementById('gradeRemarks').value = '';
}

function addAttendance() {
  const date = document.getElementById('attendanceDate').value;
  const klass = document.getElementById('attendanceClass').value.trim();
  if (!date || !klass) return;
  const record = {
    date,
    class: klass,
    present: Math.floor(Math.random() * 30) + 15,
    absent: Math.floor(Math.random() * 5),
    remarks: 'Attendance recorded successfully.'
  };
  state.attendance.unshift(record);
  saveToStorage(storage.attendance, state.attendance);
  renderAll();
}

function addBook(event) {
  event.preventDefault();
  const book = {
    title: document.getElementById('bookTitle').value.trim(),
    author: document.getElementById('bookAuthor').value.trim(),
    category: document.getElementById('bookCategory').value.trim(),
    isbn: document.getElementById('bookISBN').value.trim(),
    copies: Number(document.getElementById('bookCopies').value)
  };
  state.books.unshift(book);
  saveToStorage(storage.books, state.books);
  renderAll();
  event.target.reset();
}

function addFee() {
  const payment = {
    student: document.getElementById('feeStudentName').value.trim(),
    class: document.getElementById('feeClass').value.trim(),
    due: Number(document.getElementById('feeAmountDue').value),
    paid: Number(document.getElementById('feeAmountPaid').value),
    balance: 0
  };
  payment.balance = payment.due - payment.paid;
  state.fees.unshift(payment);
  saveToStorage(storage.fees, state.fees);
  renderAll();
  document.getElementById('feeStudentName').value = '';
  document.getElementById('feeClass').value = '';
  document.getElementById('feeAmountDue').value = 0;
  document.getElementById('feeAmountPaid').value = 0;
}

function saveAdminSettings() {
  state.settings.term = document.getElementById('termSelect').value;
  state.settings.start = document.getElementById('termStart').value;
  state.settings.end = document.getElementById('termEnd').value;
  state.settings.hours = document.getElementById('officeHours').value.trim();
  saveToStorage(storage.settings, state.settings);
  state.notices.unshift(`Administration updated the school settings for ${state.settings.term}.`);
  saveToStorage(storage.notices, state.notices);
  renderAll();
}

function addStaff() {
  const staff = {
    name: document.getElementById('staffName').value.trim(),
    role: document.getElementById('staffRole').value.trim(),
    department: document.getElementById('staffDepartment').value.trim()
  };
  if (!staff.name || !staff.role || !staff.department) return;
  state.staff.unshift(staff);
  saveToStorage(storage.staff, state.staff);
  renderAll();
  document.getElementById('staffName').value = '';
  document.getElementById('staffRole').value = '';
  document.getElementById('staffDepartment').value = '';
}

function submitOnlineRequest() {
  const requestText = document.getElementById('onlineRequest').value.trim();
  if (!requestText) return;
  state.requests.unshift({ message: requestText, date: new Date().toISOString() });
  saveToStorage(storage.requests, state.requests);
  state.notices.unshift(`Online request submitted: ${requestText}`);
  saveToStorage(storage.notices, state.notices);
  renderAll();
  document.getElementById('onlineRequest').value = '';
  const responseEl = document.getElementById('requestResponse');
  if (responseEl) {
    responseEl.textContent = 'Your request has been received. Administration will respond shortly.';
    responseEl.classList.remove('hidden');
  }
}

function deleteRow(index, listKey) {
  state[listKey].splice(index, 1);
  saveToStorage(storage[listKey], state[listKey]);
  renderAll();
}

function wireEvents() {
  document.getElementById('studentForm').addEventListener('submit', addStudent);
  document.getElementById('teacherForm').addEventListener('submit', addTeacher);
  document.getElementById('examForm').addEventListener('submit', addExam);
  document.getElementById('saveGradeBtn').addEventListener('click', addGrade);
  document.getElementById('recordAttendanceBtn').addEventListener('click', addAttendance);
  document.getElementById('bookForm').addEventListener('submit', addBook);
  document.getElementById('saveFeeBtn').addEventListener('click', addFee);
  document.getElementById('saveAdminSettings').addEventListener('click', saveAdminSettings);
  document.getElementById('saveStaffBtn').addEventListener('click', addStaff);
  document.getElementById('submitRequestBtn').addEventListener('click', submitOnlineRequest);
  document.getElementById('studentSearch').addEventListener('input', renderStudentTable);
  document.getElementById('studentsSearch').addEventListener('input', renderStudentsList);
  document.getElementById('studentsFilter').addEventListener('change', renderStudentsList);
  refreshBtn.addEventListener('click', renderAll);
  quickActionButtons.forEach(button => {
    button.addEventListener('click', event => setActiveSection(event.target.dataset.target));
  });

  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('signupForm').addEventListener('submit', handleSignup);
  document.getElementById('showLoginBtn').addEventListener('click', () => toggleAuthTab('login'));
  document.getElementById('showSignupBtn').addEventListener('click', () => toggleAuthTab('signup'));
  document.getElementById('logoutBtn').addEventListener('click', logout);

  document.querySelector('body').addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const index = Number(button.dataset.index);
    if (action === 'delete-student') deleteRow(index, 'students');
    if (action === 'delete-teacher') deleteRow(index, 'teachers');
    if (action === 'delete-exam') deleteRow(index, 'exams');
    if (action === 'delete-book') deleteRow(index, 'books');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => setActiveSection(item.dataset.target));
  });
}

function setCurrentDate() {
  const now = new Date();
  topDate.textContent = now.toLocaleDateString('en-GB', { weekday: 'long', month: 'short', day: 'numeric' });
}

function init() {
  initState();
  wireEvents();
  setCurrentDate();
  if (state.currentUser) {
    hideAuthScreen();
    renderAll();
  } else {
    showAuthScreen();
  }
}

init();