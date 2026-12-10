/* ==========================================================================
   OUST University Events Portal — Full Relational Gamification & Security Engine
   ========================================================================== */

const LEVEL_TIERS = [
  { name: 'Beginner', minXp: 0, perk: 'Campus Explorer Access' },
  { name: 'Explorer', minXp: 800, perk: 'Priority Workshop Seating' },
  { name: 'Achiever', minXp: 1800, perk: 'Mystery Crate Eligibility' },
  { name: 'Champion', minXp: 3000, perk: 'VIP Event Pass Unlocked' },
  { name: 'OUST Legend', minXp: 4500, perk: 'Dean’s Honor Roll & Front-Row VIP' }
];

const DEFAULT_EVENTS = [
  {
    id: 'EV-101', title: 'Tech Innovation Day', category: 'Tech',
    date: '2026-12-10', displayDate: 'Dec 10, 2026', time: '10:00 AM',
    location: 'Main Hall', capacity: 120, registered: ['226479', '226401'],
    points: 200, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
    description: 'Flagship OUST technology summit with AI labs, QR treasure stations, and live quizzes.',
    aiSummary: 'Earn up to 800 XP by completing QR attendance, campus treasure hunt, and the final quiz.'
  },
  {
    id: 'EV-102', title: 'Hackathon 2026', category: 'Competition',
    date: '2026-12-14', displayDate: 'Dec 14, 2026', time: '09:00 AM',
    location: 'Tech Club', capacity: 60, registered: ['226479'],
    points: 350, image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    description: '24-hour intensive campus coding marathon to build smart campus prototypes.',
    aiSummary: 'Compete in squads for Team Challenge XP and the Innovation Master badge.'
  },
  {
    id: 'EV-103', title: 'Career Fair', category: 'Career',
    date: '2026-12-20', displayDate: 'Dec 20, 2026', time: '09:00 AM',
    location: 'Student Center', capacity: 200, registered: [],
    points: 150, image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
    description: 'Meet 35+ top recruiters and attend live mock-interview clinics.',
    aiSummary: 'Earn Science Hero & Career Ready credentials.'
  }
];

const DEFAULT_MISSIONS = [
  { id: 'M-1', eventId: 'EV-101', title: 'Scan the Event QR Code (Official Attendance)', type: 'qr_attendance', xp: 150 },
  { id: 'M-2', eventId: 'EV-101', title: 'Answer the Event Live Quiz', type: 'quiz', xp: 200 },
  { id: 'M-3', eventId: 'EV-101', title: 'Complete Campus Treasure Station #1', type: 'activity', xp: 150 },
  { id: 'M-4', eventId: 'EV-101', title: 'Complete the Final Challenge', type: 'final', xp: 300 },
  { id: 'M-5', eventId: 'EV-102', title: 'Submit Hackathon Prototype Demo', type: 'activity', xp: 250 }
];

const DEFAULT_BADGES = [
  { id: 'B-1', name: 'Tech Explorer', desc: 'Attend Tech Innovation Day & scan QR', color: 'cyan', icon: 'fa-microchip', minXp: 500 },
  { id: 'B-2', name: 'Team Player', desc: 'Join an active OUST Challenge Team', color: 'purple', icon: 'fa-users', minXp: 1000 },
  { id: 'B-3', name: 'Event Champion', desc: 'Reach 3,000+ XP in campus events', color: 'gold', icon: 'fa-trophy', minXp: 3000 },
  { id: 'B-4', name: 'Innovation Master', desc: 'Complete 4+ Event Missions', color: 'cyan', icon: 'fa-lightbulb', minXp: 3500 },
  { id: 'B-5', name: 'Science Hero', desc: 'Complete Campus Treasure Hunt', color: 'purple', icon: 'fa-atom', minXp: 4000 }
];

const DEFAULT_STATIONS = [
  { code: 'STN-AI1', eventId: 'EV-101', title: 'AI Lab Booth', clue: 'What does AI stand for? (Type: Artificial Intelligence)', answer: 'artificial intelligence', xp: 150 },
  { code: 'STN-ROBO', eventId: 'EV-101', title: 'Robotics Arena', clue: 'Which microcontroller powers OUST starter robots? (Type: Arduino)', answer: 'arduino', xp: 150 }
];

const DEFAULT_QUIZZES = [
  { id: 'Q-1', question: 'Which algorithm is most commonly used for supervised classification?', options: ['Decision Trees', 'K-Means Clustering', 'Apriori'], correct: 0, xp: 150 },
  { id: 'Q-2', question: 'What protocol secures web traffic with encryption?', options: ['HTTP', 'FTP', 'HTTPS'], correct: 2, xp: 150 }
];

const DEFAULT_TEAMS = [
  { id: 'T-1', name: 'OUST Cyber Falcons', members: ['226479', '226401'], points: 6850 },
  { id: 'T-2', name: 'Obour Innovators', members: ['226415'], points: 3120 }
];

const DEFAULT_REWARDS = [
  { id: 'R-1', title: 'OUST VIP Front-Row Event Pass', cost: 1200 },
  { id: 'R-2', title: 'Official OUST Champion Hoodie', cost: 2500 },
  { id: 'R-3', title: 'Campus Coffee & Snack Voucher', cost: 400 }
];

const DEFAULT_STUDENTS = [
  {
    id: '226401', password: '123', name: 'Ahmed Saad', faculty: 'Computers & Information',
    points: 3500, monthlyPoints: 3500, attended: ['EV-101', 'EV-102'],
    completedMissions: ['M-1', 'M-2', 'M-3', 'M-4'], scannedStations: ['STN-AI1'],
    answeredQuizzes: ['Q-1'], redeemedRewards: [], mysteryClaimed: false,
    history: ['Verified QR Attendance: Tech Innovation Day (+200 XP)', 'Completed Final Challenge (+300 XP)']
  },
  {
    id: '226479', password: '123456', name: 'Omar Ahmed', faculty: 'Computers & Information',
    points: 3350, monthlyPoints: 3350, attended: ['EV-101'],
    completedMissions: ['M-1', 'M-2', 'M-3'], scannedStations: [],
    answeredQuizzes: [], redeemedRewards: [], mysteryClaimed: false,
    history: ['Verified QR Attendance: Tech Innovation Day (+200 XP)', 'Completed Event Live Quiz (+200 XP)']
  },
  {
    id: '226415', password: '123', name: 'Sara Mohamed', faculty: 'Engineering',
    points: 3120, monthlyPoints: 3120, attended: ['EV-101'],
    completedMissions: ['M-1', 'M-2'], scannedStations: [],
    answeredQuizzes: [], redeemedRewards: [], mysteryClaimed: false,
    history: ['Verified QR Attendance: Tech Innovation Day (+200 XP)']
  }
];

let state = {
  lang: 'en',
  events: JSON.parse(localStorage.getItem('oust_v4_events')) || DEFAULT_EVENTS,
  students: JSON.parse(localStorage.getItem('oust_v4_students')) || DEFAULT_STUDENTS,
  missions: JSON.parse(localStorage.getItem('oust_v4_missions')) || DEFAULT_MISSIONS,
  badges: JSON.parse(localStorage.getItem('oust_v4_badges')) || DEFAULT_BADGES,
  stations: JSON.parse(localStorage.getItem('oust_v4_stations')) || DEFAULT_STATIONS,
  quizzes: JSON.parse(localStorage.getItem('oust_v4_quizzes')) || DEFAULT_QUIZZES,
  teams: JSON.parse(localStorage.getItem('oust_v4_teams')) || DEFAULT_TEAMS,
  rewards: JSON.parse(localStorage.getItem('oust_v4_rewards')) || DEFAULT_REWARDS,
  features: JSON.parse(localStorage.getItem('oust_v4_features')) || { liveQuiz: true, teamChallenges: true, mysteryRewards: true, vipPass: true },
  messages: [{ sender: 'Omar Ahmed (226479)', text: 'How do we unlock the VIP Event Pass?', reply: 'Reach Champion Level (3,000 XP) to unlock it automatically!' }],
  auditLogs: ['[VERIFIED] Omar Ahmed (226479) checked in at Tech Innovation Day (+200 XP)'],
  currentUser: null,
  categoryFilter: 'All',
  calYear: 2026,
  calMonth: 11
};

let html5QrScanner = null;

function saveState() {
  localStorage.setItem('oust_v4_events', JSON.stringify(state.events));
  localStorage.setItem('oust_v4_students', JSON.stringify(state.students));
  localStorage.setItem('oust_v4_missions', JSON.stringify(state.missions));
  localStorage.setItem('oust_v4_badges', JSON.stringify(state.badges));
  localStorage.setItem('oust_v4_stations', JSON.stringify(state.stations));
  localStorage.setItem('oust_v4_quizzes', JSON.stringify(state.quizzes));
  localStorage.setItem('oust_v4_teams', JSON.stringify(state.teams));
  localStorage.setItem('oust_v4_rewards', JSON.stringify(state.rewards));
  localStorage.setItem('oust_v4_features', JSON.stringify(state.features));
}

function showToast(msg) {
  const t = document.getElementById('toastNotification');
  t.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3400);
}

function getStudentLevelInfo(xp) {
  let current = LEVEL_TIERS[0];
  let next = LEVEL_TIERS[1];
  for (let i = 0; i < LEVEL_TIERS.length; i++) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      current = LEVEL_TIERS[i];
      next = LEVEL_TIERS[i + 1] || null;
    }
  }
  const pct = next ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)) : 100;
  return { current, next, pct };
}

function awardVerifiedPoints(stu, xp, reason, missionId = null) {
  if (missionId && stu.completedMissions.includes(missionId)) return false;
  if (missionId) stu.completedMissions.push(missionId);
  stu.points += xp;
  stu.monthlyPoints = (stu.monthlyPoints || 0) + xp;
  stu.history.unshift(`${reason} (+${xp} XP)`);
  state.auditLogs.unshift(`[XP AWARDED] ${stu.name} (${stu.id}): ${reason} (+${xp} XP)`);
  state.teams.forEach(team => {
    if (team.members.includes(stu.id)) team.points += xp;
  });
  saveState();
  return true;
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${viewName}`).classList.add('active');
  const isPortal = viewName === 'student-dashboard' || viewName === 'admin-dashboard';
  document.getElementById('publicNavbar').classList.toggle('hidden', isPortal);
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));

  if (viewName === 'home') renderHomeUpcoming();
  if (viewName === 'events') renderAllEvents();
  if (viewName === 'leaderboard') renderPublicLeaderboard();
  if (viewName === 'certificates') renderPublicCertificates();
  if (viewName === 'contact') renderContactPage();
  if (viewName === 'student-dashboard') renderStudentDashboard();
  if (viewName === 'admin-dashboard') renderAdminDashboard();
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'ar' : 'en';
  document.body.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = state.lang.toUpperCase();
}

function renderHomeUpcoming() {
  document.getElementById('homeUpcomingGrid').innerHTML = state.events.slice(0, 3).map(ev => `
    <div class="h-event-card">
      <img src="${ev.image}" class="h-event-thumb">
      <div>
        <div class="h-event-top"><h3>${ev.title}</h3><span class="cat-badge">${ev.category}</span></div>
        <div class="h-event-meta">
          <span><i class="fa-regular fa-calendar"></i> ${ev.displayDate} • ${ev.time}</span>
          <span><i class="fa-solid fa-location-dot"></i> ${ev.location}</span>
        </div>
        <button class="btn-navy-pill" onclick="openEventModal('${ev.id}')">View Event Quests →</button>
      </div>
    </div>
  `).join('');
}

function setCategoryFilter(cat, btn) {
  state.categoryFilter = cat;
  document.querySelectorAll('#categoryFilterPills .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderAllEvents();
}

function renderAllEvents() {
  const q = (document.getElementById('eventSearchInput')?.value || '').toLowerCase();
  const list = state.events.filter(e => (state.categoryFilter === 'All' || e.category === state.categoryFilter) && e.title.toLowerCase().includes(q));
  const cardsHtml = list.map(ev => `
    <div class="catalog-card">
      <img src="${ev.image}">
      <div class="catalog-body">
        <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
          <span class="cat-badge">${ev.category}</span>
          <strong style="color:#9A6B00; font-size:0.8rem;">+${ev.points} Attendance XP</strong>
        </div>
        <h3>${ev.title}</h3>
        <p style="font-size:0.84rem; color:#64748B; margin:8px 0 12px;">${ev.description}</p>
        <div style="display:flex; gap:8px;">
          <button class="btn-navy-sm" onclick="openEventModal('${ev.id}')">Event Missions</button>
          <button class="btn-gold-sm" onclick="registerForEvent('${ev.id}')">Register</button>
        </div>
      </div>
    </div>
  `).join('');
  document.getElementById('allEventsGrid').innerHTML = cardsHtml;
  if (document.getElementById('stuEventsCatalog')) document.getElementById('stuEventsCatalog').innerHTML = cardsHtml;
  renderCalendar();
}

function toggleEventsDisplay(mode) {
  document.getElementById('allEventsGrid').classList.toggle('hidden', mode !== 'list');
  document.getElementById('eventsCalendarContainer').classList.toggle('hidden', mode !== 'calendar');
}

function changeMonth(d) {
  state.calMonth += d;
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  renderCalendar();
}

function renderCalendar() {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('calendarMonthLabel').textContent = `${months[state.calMonth]} ${state.calYear}`;
  const first = new Date(state.calYear, state.calMonth, 1).getDay();
  const days = new Date(state.calYear, state.calMonth + 1, 0).getDate();
  let html = '';
  for (let i = 0; i < first; i++) html += `<div class="cal-day" style="opacity:0.3"></div>`;
  for (let d = 1; d <= days; d++) {
    const iso = `${state.calYear}-${String(state.calMonth + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const evs = state.events.filter(e => e.date === iso);
    html += `<div class="cal-day"><strong>${d}</strong>${evs.map(e => `<span class="cal-ev-pill">${e.title}</span>`).join('')}</div>`;
  }
  document.getElementById('calendarDaysGrid').innerHTML = html;
}

function openEventModal(id) {
  const ev = state.events.find(e => e.id === id);
  const evMissions = state.missions.filter(m => m.eventId === id);
  document.getElementById('eventDetailBody').innerHTML = `
    <img src="${ev.image}" style="width:100%; height:180px; object-fit:cover; border-radius:12px; margin-bottom:12px;">
    <h2>${ev.title}</h2>
    <p style="margin:8px 0; color:#475569;">${ev.description}</p>
    <div style="background:#EFF6FF; padding:12px; border-radius:10px; margin:12px 0;">
      <strong><i class="fa-solid fa-gamepad"></i> Event Quest Missions (${evMissions.length}):</strong>
      <ul style="margin:6px 0 0 18px; font-size:0.86rem;">
        ${evMissions.map(m => `<li>${m.title} <strong>(+${m.xp} XP)</strong></li>`).join('') || '<li>QR Attendance Check-In (+200 XP)</li>'}
      </ul>
    </div>
    <button class="btn-gold-full" onclick="registerForEvent('${ev.id}'); closeModal('eventDetailModal');">Register for Event</button>
  `;
  document.getElementById('eventDetailModal').classList.remove('hidden');
}

function registerForEvent(id) {
  if (!state.currentUser || state.currentUser.role !== 'student') return openAuthModal('student');
  const stu = getLoggedStudent();
  const ev = state.events.find(e => e.id === id);
  if (!ev.registered.includes(stu.id)) {
    ev.registered.push(stu.id);
    saveState();
    showToast(`Registered for ${ev.title}! Scan your QR at the venue to earn XP.`);
  } else {
    showToast('Already registered!');
  }
}

function openAuthModal(role) { document.getElementById('authModal').classList.remove('hidden'); switchAuthRole(role); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function switchAuthRole(role) {
  document.getElementById('tabStudentAuth').classList.toggle('active', role === 'student');
  document.getElementById('tabAdminAuth').classList.toggle('active', role === 'admin');
  document.getElementById('studentAuthPane').classList.toggle('hidden', role !== 'student');
  document.getElementById('adminAuthPane').classList.toggle('hidden', role !== 'admin');
}
function toggleStudentRegister(isReg) {
  document.getElementById('btnShowStuLogin').classList.toggle('active', !isReg);
  document.getElementById('btnShowStuReg').classList.toggle('active', isReg);
  document.getElementById('studentLoginForm').classList.toggle('hidden', isReg);
  document.getElementById('studentRegisterForm').classList.toggle('hidden', !isReg);
}
function handleStudentLogin(e) {
  e.preventDefault();
  const id = document.getElementById('loginStudentId').value.trim();
  const pass = document.getElementById('loginStudentPass').value.trim();
  const stu = state.students.find(s => s.id === id && s.password === pass);
  if (!stu) return showToast('Invalid Student ID or Password');
  state.currentUser = { role: 'student', id: stu.id };
  closeModal('authModal');
  switchView('student-dashboard');
}
function handleStudentRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regStuName').value.trim();
  const id = document.getElementById('regStuId').value.trim();
  const faculty = document.getElementById('regStuFaculty').value;
  const password = document.getElementById('regStuPass').value.trim();
  if (state.students.some(s => s.id === id)) return showToast('Student ID already registered!');
  state.students.push({
    id, password, name, faculty, points: 100, monthlyPoints: 100,
    attended: [], completedMissions: [], scannedStations: [], answeredQuizzes: [],
    redeemedRewards: [], mysteryClaimed: false, history: ['Joined OUST Events Portal (+100 XP)']
  });
  saveState();
  state.currentUser = { role: 'student', id };
  closeModal('authModal');
  switchView('student-dashboard');
}
function handleAdminLogin(e) {
  e.preventDefault();
  if (document.getElementById('loginAdminUser').value === 'admin' && document.getElementById('loginAdminPass').value === 'admin123') {
    state.currentUser = { role: 'admin', id: 'ADMIN' };
    closeModal('authModal');
    switchView('admin-dashboard');
  } else {
    showToast('Invalid Admin credentials');
  }
}
function logout() { state.currentUser = null; stopQrScanner(); switchView('home'); }
function getLoggedStudent() { return state.students.find(s => s.id === state.currentUser?.id) || state.students[1]; }

function switchStudentSubTab(tab, btn) {
  document.querySelectorAll('.stu-subpane').forEach(p => p.classList.remove('active'));
  document.getElementById(`stu-pane-${tab}`).classList.add('active');
  if (btn) {
    document.querySelectorAll('#view-student-dashboard .c-menu-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (tab === 'events') renderAllEvents();
}

function renderStudentDashboard() {
  const stu = getLoggedStudent();
  const lvl = getStudentLevelInfo(stu.points);
  const completedCount = stu.completedMissions.length;
  const totalMissions = state.missions.length;
  const overallPct = Math.min(100, Math.round((completedCount / Math.max(1, totalMissions)) * 100));

  document.getElementById('stuTopName').textContent = stu.name;
  document.getElementById('stuTopId').textContent = `Student ID: ${stu.id} ▾`;
  document.getElementById('stuAvatarInitials').textContent = stu.name.split(' ').map(n=>n[0]).join('').slice(0,2);
  document.getElementById('qrPassName').textContent = stu.name;
  document.getElementById('qrPassId').textContent = `Student ID: ${stu.id}`;
  document.getElementById('settingsStuId').textContent = stu.id;

  const hasVip = state.features.vipPass && stu.points >= 3000;
  document.getElementById('vipBadgeHeader').classList.toggle('hidden', !hasVip);

  document.getElementById('stuOverallPct').textContent = `${overallPct}%`;
  document.getElementById('stuProgressRing').style.strokeDashoffset = 301.6 - (301.6 * overallPct) / 100;
  document.getElementById('stuMissionCount').textContent = `${completedCount} / ${totalMissions}`;
  const earnedBadges = state.badges.filter(b => stu.points >= b.minXp);
  document.getElementById('stuBadgeCount').textContent = `${earnedBadges.length} / ${state.badges.length}`;
  document.getElementById('stuLevelText').textContent = lvl.current.name;
  document.getElementById('stuNextLevelPct').textContent = lvl.next ? `${lvl.pct}% to ${lvl.next.name}` : 'Max Rank!';

  const qrBox = document.getElementById('studentQrContainer');
  qrBox.innerHTML = '';
  new QRCode(qrBox, { text: `OUST-STUDENT:${stu.id}`, width: 150, height: 150, colorDark: '#0B1E44', colorLight: '#FFFFFF' });

  document.getElementById('stuHexBadgesRow').innerHTML = state.badges.slice(0, 3).map(b => {
    const unlocked = stu.points >= b.minXp;
    return `
      <div class="hex-badge-item">
        <div class="hex-shield ${unlocked ? b.color : 'locked'}"><i class="fa-solid ${b.icon}"></i></div>
        <span>${b.name.replace(' ', '<br>')}</span>
      </div>
    `;
  }).join('');

  document.getElementById('stuAllBadgesGrid').innerHTML = state.badges.map(b => {
    const unlocked = stu.points >= b.minXp;
    return `
      <div class="badge-detail-card">
        <div class="hex-shield ${unlocked ? b.color : 'locked'}"><i class="fa-solid ${b.icon}"></i></div>
        <h4>${b.name}</h4>
        <p style="font-size:0.78rem; color:#94A3B8; margin:6px 0;">${b.desc}</p>
        <span class="timer-pill">${unlocked ? 'UNLOCKED' : `Requires ${b.minXp} XP`}</span>
      </div>
    `;
  }).join('');

  document.getElementById('stuDailyChallengeCard').innerHTML = `
    <div class="dc-icon"><i class="fa-regular fa-calendar-check"></i></div>
    <div class="dc-info">
      <h4>Daily Quest: Campus Treasure Hunt</h4>
      <p>Visit an event QR station & answer its challenge</p>
    </div>
    <div class="dc-action">
      <span class="xp-pill">+150 XP</span>
      <button class="btn-gold-sm" onclick="switchStudentSubTab('quiz')">Join Now →</button>
    </div>
  `;

  document.getElementById('stuMissionsList').innerHTML = state.missions.slice(0, 3).map(m => {
    const done = stu.completedMissions.includes(m.id);
    return `
      <div class="mission-row">
        <span><i class="fa-solid ${done ? 'fa-circle-check text-green' : 'fa-circle text-cyan'}"></i> ${m.title}</span>
        <strong class="gold-text">+${m.xp} XP</strong>
      </div>
    `;
  }).join('');

  document.getElementById('missionsRatioBadge').textContent = `${completedCount} / ${totalMissions} Completed`;
  document.getElementById('stuFullMissionsList').innerHTML = state.missions.map(m => {
    const done = stu.completedMissions.includes(m.id);
    let actionHtml = '';
    if (done) {
      actionHtml = `<span class="text-green"><i class="fa-solid fa-check-double"></i> Completed</span>`;
    } else if (m.type === 'qr_attendance') {
      actionHtml = `<span class="timer-pill"><i class="fa-solid fa-qrcode"></i> Requires Admin QR Scan</span>`;
    } else if (m.type === 'quiz') {
      actionHtml = `<button class="btn-blue-sm" onclick="switchStudentSubTab('quiz')">Take Live Quiz</button>`;
    } else {
      actionHtml = `<button class="btn-gold-sm" onclick="completeStudentMission('${m.id}')">Verify & Claim +${m.xp} XP</button>`;
    }
    return `
      <div class="mini-lb-row">
        <div>
          <strong>${m.title}</strong>
          <small style="display:block; color:#94A3B8;">Event: ${m.eventId} • Reward: +${m.xp} XP</small>
        </div>
        ${actionHtml}
      </div>
    `;
  }).join('');

  document.getElementById('stuLevelsContainer').innerHTML = LEVEL_TIERS.map(t => `
    <div class="level-tier-row ${lvl.current.name === t.name ? 'current' : ''}">
      <div>
        <strong>${t.name}</strong> <small style="color:#94A3B8;">(${t.minXp.toLocaleString()} XP)</small>
        <p style="font-size:0.8rem; color:#CBD5E1;">Perk: ${t.perk}</p>
      </div>
      <span class="timer-pill">${stu.points >= t.minXp ? 'Achieved' : `${t.minXp - stu.points} XP needed`}</span>
    </div>
  `).join('');

  const sorted = [...state.students].sort((a,b) => b.points - a.points);
  document.getElementById('stuMiniLeaderboard').innerHTML = sorted.slice(0, 3).map((s, idx) => `
    <div class="mini-lb-row ${s.id === stu.id ? 'highlight' : ''}">
      <div><span class="rank-dot">${idx + 1}</span> <strong>${s.name} ${s.id === stu.id ? '(You)' : ''}</strong></div>
      <div><i class="fa-solid fa-trophy gold-text"></i> <strong>${s.points.toLocaleString()}</strong></div>
    </div>
  `).join('');
  renderStudentLeaderboardTab('monthly');

  document.getElementById('stuTeamsGrid').innerHTML = state.teams.map((tm, i) => `
    <div class="cyber-card">
      <div class="cc-head">
        <h4>#${i+1} ${tm.name}</h4>
        <strong class="gold-text">${tm.points.toLocaleString()} XP</strong>
      </div>
      <p style="font-size:0.8rem; color:#94A3B8; margin-bottom:10px;">Members: ${tm.members.join(', ')}</p>
      ${tm.members.includes(stu.id)
        ? `<span class="timer-pill">Your Active Squad</span>`
        : `<button class="btn-gold-sm" onclick="joinTeam('${tm.id}')">Join Team</button>`}
    </div>
  `).join('');

  renderStudentQuizAndHunt();

  document.getElementById('vipPassCardContainer').innerHTML = `
    <div class="vip-card-visual">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <span class="gold-text" style="font-weight:800;"><i class="fa-solid fa-crown"></i> OUST VIP EVENT PASS</span>
        <span class="timer-pill">${hasVip ? 'ACTIVE' : 'LOCKED (3,000 XP)'}</span>
      </div>
      <h3>${stu.name}</h3>
      <p style="font-size:0.82rem; color:#CBD5E1; margin:4px 0 12px;">ID: ${stu.id} • Rank: ${lvl.current.name}</p>
      <p style="font-size:0.8rem; color:#FDE68A;">Grants fast-track entry, reserved front-row seating, and +20% bonus XP on flagship events.</p>
    </div>
  `;

  document.getElementById('stuRewardsCatalog').innerHTML = state.rewards.map(r => `
    <div class="mini-lb-row">
      <div><strong>${r.title}</strong><small style="display:block; color:#94A3B8;">Cost: ${r.cost} XP</small></div>
      <button class="btn-gold-sm" onclick="redeemReward('${r.id}')">Redeem</button>
    </div>
  `).join('');

  document.getElementById('stuAchievementHistory').innerHTML = stu.history.map(h => `<div class="mini-lb-row"><span style="font-size:0.8rem;">${h}</span></div>`).join('');
  const earnedCerts = state.events.filter(e => stu.attended.includes(e.id));
  document.getElementById('stuCertificatesGrid').innerHTML = earnedCerts.map(ev => `
    <div class="cert-card">
      <h4>${ev.title}</h4>
      <p style="font-size:0.82rem; color:#64748B; margin:6px 0 12px;">Verified QR Attendance • ${ev.displayDate}</p>
      <button class="btn-navy-full" onclick="downloadCertificatePDF('${ev.id}')">Download PDF Certificate</button>
    </div>
  `).join('') || '<p style="color:#94A3B8;">Attend an event and verify your QR code to unlock official certificates.</p>';
}

function renderStudentLeaderboardTab(mode) {
  const stu = getLoggedStudent();
  const top = [...state.students].sort((a,b) => b.monthlyPoints - a.monthlyPoints)[0];
  document.getElementById('studentOfTheMonthBanner').innerHTML = `
    <div><strong class="gold-text"><i class="fa-solid fa-crown"></i> Student of the Month: ${top.name}</strong><p style="font-size:0.8rem; color:#CBD5E1;">Leading OUST with ${top.monthlyPoints.toLocaleString()} Monthly XP</p></div>
    <span class="timer-pill">Official Champion</span>
  `;

  if (mode === 'teams') {
    const sortedTeams = [...state.teams].sort((a,b) => b.points - a.points);
    document.getElementById('stuFullLeaderboard').innerHTML = sortedTeams.map((t, i) => `
      <div class="mini-lb-row"><div><span class="rank-dot">${i+1}</span> <strong>${t.name}</strong> (${t.members.length} members)</div><strong class="gold-text">${t.points.toLocaleString()} XP</strong></div>
    `).join('');
    return;
  }

  const key = mode === 'monthly' ? 'monthlyPoints' : 'points';
  const sorted = [...state.students].sort((a,b) => b[key] - a[key]);
  document.getElementById('stuFullLeaderboard').innerHTML = sorted.map((s, idx) => `
    <div class="mini-lb-row ${s.id === stu.id ? 'highlight' : ''}">
      <div><span class="rank-dot">${idx+1}</span> <strong>${s.name}</strong> <small style="color:#94A3B8;">(${getStudentLevelInfo(s.points).current.name})</small></div>
      <strong class="gold-text">${s[key].toLocaleString()} XP</strong>
    </div>
  `).join('');
}

function renderStudentQuizAndHunt() {
  const stu = getLoggedStudent();
  if (!state.features.liveQuiz) {
    document.getElementById('stuLiveQuizArea').innerHTML = '<p style="color:#94A3B8;">Live Quiz is currently paused by Admin.</p>';
  } else {
    document.getElementById('stuLiveQuizArea').innerHTML = state.quizzes.map(q => {
      const answered = stu.answeredQuizzes.includes(q.id);
      return `
        <div style="margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <p style="font-weight:700; margin-bottom:8px;">${q.question} <span class="gold-text">(+${q.xp} XP)</span></p>
          ${answered
            ? `<span class="text-green"><i class="fa-solid fa-circle-check"></i> Answer Submitted & Locked</span>`
            : q.options.map((opt, idx) => `<button class="quiz-opt-btn" onclick="submitQuizAnswer('${q.id}', ${idx})">${opt}</button>`).join('')}
        </div>
      `;
    }).join('');
  }

  document.getElementById('stuTreasureStationsList').innerHTML = state.stations.map(st => {
    const done = stu.scannedStations.includes(st.code);
    return `
      <div class="mini-lb-row">
        <div><strong>${st.title}</strong> (${st.code})<small style="display:block; color:#94A3B8;">${st.clue}</small></div>
        <span class="timer-pill">${done ? 'Scanned ✓' : `+${st.xp} XP`}</span>
      </div>
    `;
  }).join('');
}

function submitQuizAnswer(qId, optIdx) {
  const stu = getLoggedStudent();
  const q = state.quizzes.find(item => item.id === qId);
  if (!q || stu.answeredQuizzes.includes(qId)) return showToast('Duplicate quiz submission blocked!');
  stu.answeredQuizzes.push(qId);
  if (optIdx === q.correct) {
    awardVerifiedPoints(stu, q.xp, `Correct Live Quiz Answer: ${q.id}`, 'M-2');
    showToast(`Correct! +${q.xp} XP awarded!`);
  } else {
    saveState();
    showToast('Incorrect answer — recorded (no duplicate attempts).');
  }
  renderStudentDashboard();
}

function scanTreasureStation() {
  const stu = getLoggedStudent();
  const code = document.getElementById('stuStationCodeInput').value.trim().toUpperCase();
  const st = state.stations.find(s => s.code === code);
  if (!st) return showToast('Invalid Station QR Code!');
  if (stu.scannedStations.includes(code)) return showToast('Security Alert: Station already claimed by your ID!');
  const ans = prompt(`${st.title} Challenge:\n${st.clue}`);
  if (!ans) return;
  if (ans.trim().toLowerCase().includes(st.answer.toLowerCase())) {
    stu.scannedStations.push(code);
    awardVerifiedPoints(stu, st.xp, `Campus Treasure Station: ${st.title}`, 'M-3');
    showToast(`Station Unlocked! +${st.xp} XP awarded!`);
    renderStudentDashboard();
  } else {
    showToast('Wrong clue answer — try again!');
  }
}

function completeStudentMission(mId) {
  const stu = getLoggedStudent();
  const m = state.missions.find(item => item.id === mId);
  if (!m) return;
  if (m.type === 'qr_attendance' && !stu.attended.includes(m.eventId)) {
    return showToast('Attendance required! Have an Admin scan your QR Pass first.');
  }
  if (awardVerifiedPoints(stu, m.xp, `Completed Mission: ${m.title}`, m.id)) {
    showToast(`Mission Completed! +${m.xp} XP!`);
    renderStudentDashboard();
  } else {
    showToast('Mission already completed!');
  }
}

function joinTeam(teamId) {
  if (!state.features.teamChallenges) return showToast('Team Challenges are disabled by Admin.');
  const stu = getLoggedStudent();
  const tm = state.teams.find(t => t.id === teamId);
  if (tm && !tm.members.includes(stu.id)) {
    tm.members.push(stu.id);
    tm.points += 100;
    saveState();
    renderStudentDashboard();
    showToast(`Joined ${tm.name}!`);
  }
}

function claimMysteryReward() {
  if (!state.features.mysteryRewards) return showToast('Mystery Rewards are paused by Admin.');
  const stu = getLoggedStudent();
  if (stu.completedMissions.length < 3) return showToast('Complete at least 3 missions to unlock the Mystery Reward!');
  if (stu.mysteryClaimed) return showToast('Mystery Reward already claimed!');
  stu.mysteryClaimed = true;
  awardVerifiedPoints(stu, 250, 'Mystery Reward Crate: Rare Title "Quest Hero"');
  renderStudentDashboard();
  showToast('Mystery Reward Unlocked! +250 Bonus XP & Rare Title!');
}

function redeemReward(rId) {
  const stu = getLoggedStudent();
  const rew = state.rewards.find(r => r.id === rId);
  if (!rew) return;
  if (stu.points < rew.cost) return showToast(`Insufficient XP! Need ${rew.cost} XP.`);
  stu.points -= rew.cost;
  stu.redeemedRewards.push(rew.title);
  stu.history.unshift(`Redeemed Reward: ${rew.title} (-${rew.cost} XP)`);
  saveState();
  renderStudentDashboard();
  showToast(`Redeemed: ${rew.title}!`);
}

function downloadStudentQR() {
  const c = document.querySelector('#studentQrContainer canvas');
  if (!c) return;
  const a = document.createElement('a');
  a.download = `OUST_Pass_${getLoggedStudent().id}.png`;
  a.href = c.toDataURL();
  a.click();
}

function switchAdminSubTab(tab, btn) {
  document.querySelectorAll('.adm-subpane').forEach(p => p.classList.remove('active'));
  document.getElementById(`adm-pane-${tab}`).classList.add('active');
  if (btn) {
    document.querySelectorAll('#view-admin-dashboard .c-menu-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (tab === 'reports') renderAdminAnalyticsChart();
}

function toggleFeatureFlag(key, val) {
  state.features[key] = val;
  saveState();
  showToast(`Feature "${key}" set to ${val ? 'ON' : 'OFF'}`);
}

function renderAdminDashboard() {
  const sorted = [...state.students].sort((a,b) => b.points - a.points);
  document.getElementById('admTopStudentsList').innerHTML = sorted.slice(0, 3).map((s, i) => `
    <div class="mini-lb-row">
      <div><span class="rank-dot">${i + 1}</span> <strong>${s.name}</strong></div>
      <strong class="text-cyan">${s.points.toLocaleString()}</strong>
    </div>
  `).join('');

  document.getElementById('scannerEventSelect').innerHTML = state.events.map(e => `<option value="${e.id}">${e.title} (+${e.points} XP)</option>`).join('');
  document.getElementById('misEventSelect').innerHTML = state.events.map(e => `<option value="${e.id}">${e.title}</option>`).join('');

  document.getElementById('admMissionsList').innerHTML = state.missions.map(m => `
    <div class="mini-lb-row">
      <span><strong>${m.title}</strong> (${m.eventId}) — +${m.xp} XP</span>
      <button class="btn-blue-sm" onclick="deleteMission('${m.id}')">Remove</button>
    </div>
  `).join('');

  document.getElementById('admBadgesList').innerHTML = state.badges.map(b => `
    <div class="mini-lb-row"><span><strong>${b.name}</strong> — ${b.desc} (${b.minXp} XP)</span></div>
  `).join('');

  document.getElementById('admLevelsList').innerHTML = LEVEL_TIERS.map(t => `
    <div class="mini-lb-row"><span><strong>${t.name}</strong> — ${t.perk}</span><strong class="gold-text">${t.minXp.toLocaleString()} XP</strong></div>
  `).join('');

  document.getElementById('admQuizList').innerHTML = state.quizzes.map(q => `
    <div class="mini-lb-row"><span>${q.question} (+${q.xp} XP)</span><button class="btn-blue-sm" onclick="deleteQuiz('${q.id}')">Delete</button></div>
  `).join('');

  document.getElementById('admStationsList').innerHTML = state.stations.map(s => `
    <div class="mini-lb-row"><span><strong>${s.code}</strong>: ${s.title} (+${s.xp} XP)</span></div>
  `).join('');

  document.getElementById('admTeamsList').innerHTML = [...state.teams].sort((a,b)=>b.points-a.points).map((t,i) => `
    <div class="mini-lb-row">
      <span><strong>#${i+1} ${t.name}</strong> (${t.members.join(', ')})</span>
      <div><strong class="gold-text">${t.points} XP</strong> <button class="btn-gold-sm" onclick="awardTeamPoints('${t.id}', 200)">+200</button></div>
    </div>
  `).join('');

  document.getElementById('admRewardsList').innerHTML = state.rewards.map(r => `
    <div class="mini-lb-row"><span><strong>${r.title}</strong></span><strong class="gold-text">${r.cost} XP</strong></div>
  `).join('');

  document.getElementById('adminEventsList').innerHTML = state.events.map(e => `
    <div class="mini-lb-row"><span><strong>${e.title}</strong> (${e.displayDate})</span><button class="btn-blue-sm" onclick="deleteEvent('${e.id}')">Delete</button></div>
  `).join('');

  document.getElementById('adminStudentsTableBody').innerHTML = state.students.map(s => `
    <div class="mini-lb-row">
      <span><strong>${s.name}</strong> (${s.id}) — ${s.points} XP • ${s.completedMissions.length}/${state.missions.length} Missions</span>
      <button class="btn-gold-sm" onclick="awardBonusPoints('${s.id}', 100)">+100 XP</button>
    </div>
  `).join('');

  document.getElementById('attendanceLogList').innerHTML = state.auditLogs.map(l => `<div class="mini-lb-row"><small>${l}</small></div>`).join('');
}

function startQrScanner() {
  if (html5QrScanner) return;
  html5QrScanner = new Html5Qrcode("qrReaderBox");
  html5QrScanner.start({ facingMode: "environment" }, { fps: 10, qrbox: 200 }, txt => {
    processAttendanceCheckIn(txt.replace('OUST-STUDENT:', '').trim());
  }).catch(() => {
    showToast('Camera unavailable in preview — use Manual ID verification.');
    html5QrScanner = null;
  });
}

function stopQrScanner() {
  if (html5QrScanner) html5QrScanner.stop().then(() => { html5QrScanner.clear(); html5QrScanner = null; }).catch(() => {});
}

function processAttendanceCheckIn(rawId) {
  const id = rawId.replace('OUST-STUDENT:', '').trim();
  const stu = state.students.find(s => s.id === id);
  const ev = state.events.find(e => e.id === document.getElementById('scannerEventSelect').value);
  if (!stu) return showToast('Student ID not found!');
  if (stu.attended.includes(ev.id)) return showToast(`Duplicate blocked: ${stu.name} already checked into ${ev.title}!`);

  stu.attended.push(ev.id);
  awardVerifiedPoints(stu, ev.points, `Official QR Attendance: ${ev.title}`);

  const qrMis = state.missions.find(m => m.eventId === ev.id && m.type === 'qr_attendance');
  if (qrMis) awardVerifiedPoints(stu, qrMis.xp, `Mission Unlocked: ${qrMis.title}`, qrMis.id);

  renderAdminDashboard();
  showToast(`Verified Attendance for ${stu.name}! XP & Certificate unlocked.`);
}

function createNewEvent(e) {
  e.preventDefault();
  state.events.unshift({
    id: 'EV-' + Math.floor(200 + Math.random()*700),
    title: document.getElementById('newEvTitle').value,
    category: document.getElementById('newEvCategory').value,
    date: document.getElementById('newEvDate').value,
    displayDate: document.getElementById('newEvDate').value,
    time: '11:00 AM', location: document.getElementById('newEvLocation').value,
    capacity: 100, registered: [], points: parseInt(document.getElementById('newEvPoints').value, 10),
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80',
    description: 'Official OUST campus event.', aiSummary: 'Complete QR check-in to earn XP.'
  });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Event published!');
}
function deleteEvent(id) { state.events = state.events.filter(e => e.id !== id); saveState(); renderAdminDashboard(); }

function createNewMission(e) {
  e.preventDefault();
  state.missions.push({
    id: 'M-' + Date.now(), eventId: document.getElementById('misEventSelect').value,
    title: document.getElementById('newMissionTitle').value, type: document.getElementById('newMissionType').value,
    xp: parseInt(document.getElementById('newMissionXp').value, 10)
  });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Mission created!');
}
function deleteMission(id) { state.missions = state.missions.filter(m => m.id !== id); saveState(); renderAdminDashboard(); }

function createNewBadge(e) {
  e.preventDefault();
  state.badges.push({
    id: 'B-' + Date.now(), name: document.getElementById('newBadgeName').value,
    desc: document.getElementById('newBadgeDesc').value, color: 'gold', icon: 'fa-star',
    minXp: parseInt(document.getElementById('newBadgeMinXp').value, 10)
  });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Badge created!');
}

function createNewQuizQuestion(e) {
  e.preventDefault();
  state.quizzes.push({
    id: 'Q-' + Date.now(), question: document.getElementById('qzQuestion').value,
    options: [document.getElementById('qzOpt0').value, document.getElementById('qzOpt1').value, document.getElementById('qzOpt2').value],
    correct: parseInt(document.getElementById('qzCorrect').value, 10),
    xp: parseInt(document.getElementById('qzXp').value, 10)
  });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Live Quiz question added!');
}
function deleteQuiz(id) { state.quizzes = state.quizzes.filter(q => q.id !== id); saveState(); renderAdminDashboard(); }

function createTreasureStation(e) {
  e.preventDefault();
  state.stations.push({
    code: document.getElementById('stnCode').value.trim().toUpperCase(),
    eventId: 'EV-101', title: document.getElementById('stnTitle').value,
    clue: document.getElementById('stnClue').value, answer: document.getElementById('stnAnswer').value,
    xp: parseInt(document.getElementById('stnXp').value, 10)
  });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Treasure Hunt QR Station created!');
}

function createNewTeam(e) {
  e.preventDefault();
  const members = document.getElementById('teamMembersInput').value.split(',').map(s => s.trim()).filter(Boolean);
  state.teams.push({ id: 'T-' + Date.now(), name: document.getElementById('teamNameInput').value, members, points: 500 });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Team created!');
}
function awardTeamPoints(id, pts) {
  const t = state.teams.find(tm => tm.id === id);
  if (t) { t.points += pts; saveState(); renderAdminDashboard(); showToast(`+${pts} XP awarded to ${t.name}!`); }
}

function createNewReward(e) {
  e.preventDefault();
  state.rewards.push({ id: 'R-' + Date.now(), title: document.getElementById('rewTitle').value, cost: parseInt(document.getElementById('rewCost').value, 10) });
  saveState(); e.target.reset(); renderAdminDashboard(); showToast('Reward added!');
}

function awardBonusPoints(id, pts) {
  const s = state.students.find(st => st.id === id);
  if (s) { awardVerifiedPoints(s, pts, 'Admin Bonus XP'); renderAdminDashboard(); showToast(`+${pts} XP awarded!`); }
}

function renderAdminAnalyticsChart() {
  const ctx = document.getElementById('adminAnalyticsChart');
  new Chart(ctx, {
    type: 'bar',
    data: { labels: state.students.map(s => s.name), datasets: [{ label: 'Student XP', data: state.students.map(s => s.points), backgroundColor: '#F5C242' }] }
  });
}

function exportExcelReport() {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.students), 'Students');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.events), 'Events');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(state.teams), 'Teams');
  XLSX.writeFile(wb, 'OUST_GameZone_Report.xlsx');
  showToast('Excel report exported!');
}

function exportAdminPDFReport() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFillColor(11, 30, 68); doc.rect(0, 0, 210, 32, 'F');
  doc.setTextColor(245, 194, 66); doc.setFontSize(16);
  doc.text('OUST UNIVERSITY EVENTS — GAMIFICATION REPORT', 14, 20);
  doc.setTextColor(11, 30, 68); doc.setFontSize(11);
  let y = 45;
  state.students.forEach((s, i) => { doc.text(`#${i+1} ${s.name} (${s.id}) — ${s.points} XP (${getStudentLevelInfo(s.points).current.name})`, 14, y); y += 9; });
  doc.save('OUST_Gamification_Report.pdf');
}

function downloadCertificatePDF(eventId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape' });
  const stu = getLoggedStudent();
  const ev = state.events.find(e => e.id === eventId) || state.events[0];
  doc.setFillColor(11, 30, 68); doc.rect(0, 0, 297, 210, 'F');
  doc.setDrawColor(245, 194, 66); doc.setLineWidth(3); doc.rect(12, 12, 273, 186);
  doc.setTextColor(245, 194, 66); doc.setFontSize(24);
  doc.text('OBOUR UNIVERSITY FOR SCIENCE & TECHNOLOGY', 148.5, 45, { align: 'center' });
  doc.setTextColor(255, 255, 255); doc.setFontSize(18);
  doc.text(`Certificate of Achievement — ${stu.name} (${stu.id})`, 148.5, 95, { align: 'center' });
  doc.setFontSize(14);
  doc.text(`Verified Attendance: ${ev.title} (${ev.displayDate})`, 148.5, 120, { align: 'center' });
  doc.save(`OUST_Certificate_${stu.id}.pdf`);
}

function exportPortfolioPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const stu = getLoggedStudent();
  doc.text(`OUST E-Portfolio: ${stu.name} (${stu.id}) — ${stu.points} XP (${getStudentLevelInfo(stu.points).current.name})`, 14, 20);
  doc.save(`OUST_Portfolio_${stu.id}.pdf`);
  showToast('E-Portfolio PDF exported!');
}

function renderPublicLeaderboard() {
  const sorted = [...state.students].sort((a,b)=>b.points-a.points);
  document.getElementById('publicLeaderboardBody').innerHTML = sorted.map((s,i)=>`<tr><td>#${i+1}</td><td>${s.name}</td><td>${s.id}</td><td>${s.faculty}</td><td>${getStudentLevelInfo(s.points).current.name}</td><td><strong>${s.points} XP</strong></td></tr>`).join('');
}

function renderPublicCertificates() {
  document.getElementById('publicCertificatesGrid').innerHTML = state.events.map(e => `<div class="cert-card"><h4>${e.title}</h4><p style="margin:8px 0; color:#64748B;">${e.displayDate}</p><button class="btn-navy-full" onclick="downloadCertificatePDF('${e.id}')">Download Sample PDF</button></div>`).join('');
}

function renderContactPage() {
  document.getElementById('messagesThreadList').innerHTML = state.messages.map(m => `<div style="padding:12px; background:#F8FAFC; border-radius:10px; margin-bottom:10px;"><strong>${m.sender}</strong><p>${m.text}</p><small style="color:#166534;">Reply: ${m.reply}</small></div>`).join('');
}

function submitOrganizerMessage(e) {
  e.preventDefault();
  state.messages.unshift({ sender: document.getElementById('contactSender').value, text: document.getElementById('contactMessageText').value, reply: 'Received by OUST Team.' });
  e.target.reset(); renderContactPage(); showToast('Message sent!');
}

renderHomeUpcoming();
