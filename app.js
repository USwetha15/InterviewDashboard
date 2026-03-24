/* ============================================================
   Interview Prep Dashboard — app.js
   Place this file in: webapp/js/app.js
   ============================================================ */

/* ============================================================
   DATA
   ============================================================ */

let questions = [
  { id:1, text:"Tell me about yourself and your background.",                          cat:"behavioral", diff:"easy",   done:true  },
  { id:2, text:"Describe a time you handled a difficult conflict with a teammate.",    cat:"behavioral", diff:"medium", done:true  },
  { id:3, text:"Walk me through implementing a binary search tree.",                   cat:"technical",  diff:"medium", done:false },
  { id:4, text:"Design a URL shortener like bit.ly.",                                 cat:"system",     diff:"hard",   done:false },
  { id:5, text:"What is your greatest weakness?",                                     cat:"behavioral", diff:"easy",   done:true  },
  { id:6, text:"Explain the difference between SQL and NoSQL databases.",             cat:"technical",  diff:"medium", done:true  },
  { id:7, text:"How would you design Twitter's feed algorithm?",                      cat:"system",     diff:"hard",   done:false },
  { id:8, text:"Reverse a linked list in-place.",                                     cat:"technical",  diff:"easy",   done:true  },
];

let companies = [
  { id:1, name:"Stripe", role:"Sr. Frontend Eng", stage:"onsite"  },
  { id:2, name:"Figma",  role:"Product Eng",       stage:"screen"  },
  { id:3, name:"Linear", role:"Full Stack",         stage:"applied" },
  { id:4, name:"Vercel", role:"SWE II",             stage:"offer"   },
];

let topics = [
  { name:"Behavioral / STAR", pct:88, color:"#e8ff47" },
  { name:"Data Structures",   pct:72, color:"#ff6b35" },
  { name:"System Design",     pct:54, color:"#4ecdc4" },
  { name:"Algorithms",        pct:63, color:"#e8ff47" },
  { name:"SQL / Databases",   pct:80, color:"#ff6b35" },
  { name:"Leadership / PM",   pct:46, color:"#ff4757" },
];

let schedule = [
  { time:"09:00", title:"Morning Algo Review",    meta:"LeetCode — 3 problems",              active:true  },
  { time:"11:00", title:"System Design Reading",  meta:"Designing Data-Intensive Apps Ch. 5"              },
  { time:"14:00", title:"Mock Interview Session", meta:"30 min · Behavioral focus"                        },
  { time:"16:30", title:"Company Research",       meta:"Stripe engineering blog"                          },
  { time:"19:00", title:"Flashcard Review",       meta:"50 cards · Active recall"                        },
];

/* ============================================================
   STATE
   ============================================================ */

let filterCat  = 'all';
let todayDone  = 3;
let nextId     = 9;

/* ============================================================
   RENDER FUNCTIONS
   ============================================================ */

function renderQuestions() {
  const list     = document.getElementById('question-list');
  const filtered = filterCat === 'all'
    ? questions
    : questions.filter(q => q.cat === filterCat);

  list.innerHTML = filtered.map(q => `
    <div class="question-item" onclick="toggleQuestion(${q.id})">
      <div class="q-status ${q.done ? 'done' : ''}">${q.done ? '✓' : ''}</div>
      <div class="q-text">${q.text}</div>
      <div class="q-tag ${q.diff}">${q.diff}</div>
    </div>
  `).join('');

  updateStats();
}

function renderTopics() {
  const list = document.getElementById('topics-list');

  list.innerHTML = topics.map(t => `
    <div class="topic-item">
      <div class="topic-header">
        <span class="topic-name">${t.name}</span>
        <span class="topic-pct">${t.pct}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill"
             style="width:0%; background:${t.color}"
             data-pct="${t.pct}">
        </div>
      </div>
    </div>
  `).join('');

  // Animate progress bars after DOM insert
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(el => {
      el.style.width = el.dataset.pct + '%';
    });
  }, 100);
}

function renderCompanies() {
  const list = document.getElementById('company-list');

  list.innerHTML = companies.map(c => `
    <div class="company-item">
      <div class="company-logo"
           style="background:${logoColor(c.name)};color:#000">
        ${c.name[0]}
      </div>
      <div>
        <div class="company-name">${c.name}</div>
        <div class="company-role">${c.role}</div>
      </div>
      <div class="company-stage stage-${c.stage}">${stageLabel(c.stage)}</div>
    </div>
  `).join('');
}

function renderSchedule() {
  const list = document.getElementById('schedule-list');

  list.innerHTML = schedule.map(s => `
    <div class="schedule-item">
      <div class="sched-time">${s.time}</div>
      <div class="sched-bar ${s.active ? 'active' : ''}"></div>
      <div class="sched-content">
        <div class="sched-title">${s.title}</div>
        <div class="sched-meta">${s.meta}</div>
      </div>
    </div>
  `).join('');
}

function renderHeatmap() {
  const hm = document.getElementById('heatmap');

  hm.innerHTML = Array.from({ length: 182 }, () => {
    const r   = Math.random();
    const cls = r > 0.85 ? 'l4' : r > 0.65 ? 'l3' : r > 0.45 ? 'l2' : r > 0.3 ? 'l1' : '';
    return `<div class="heat-cell ${cls}" title="${Math.floor(r * 5)} sessions"></div>`;
  }).join('');
}

/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */

function logoColor(name) {
  const palette = ['#e8ff47','#ff6b35','#4ecdc4','#a29bfe','#fd79a8','#ffeaa7'];
  let hash = 0;
  for (const ch of name) {
    hash = (hash * 31 + ch.charCodeAt(0)) & 0xfffffff;
  }
  return palette[hash % palette.length];
}

function stageLabel(stage) {
  const map = {
    applied:  'Applied',
    screen:   'Screen',
    onsite:   'Onsite',
    offer:    'Offer',
    rejected: 'Rejected',
  };
  return map[stage] || stage;
}

function updateStats() {
  const done = questions.filter(q => q.done).length;
  document.getElementById('stat-done').textContent  = done;
  document.getElementById('stat-total').textContent = questions.length;
  document.getElementById('stat-delta').textContent = `↑ ${todayDone} today`;
}

/* ============================================================
   QUESTION INTERACTIONS
   ============================================================ */

function toggleQuestion(id) {
  const q = questions.find(q => q.id === id);
  if (!q) return;

  q.done = !q.done;
  todayDone = q.done
    ? todayDone + 1
    : Math.max(0, todayDone - 1);

  renderQuestions();
}

function filterQuestions(cat, el) {
  filterCat = cat;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderQuestions();
}

/* ============================================================
   DATE & COUNTDOWN
   ============================================================ */

function updateDate() {
  const now = new Date();
  document.getElementById('topDate').textContent =
    now.toLocaleDateString('en-US', {
      weekday: 'long',
      year:    'numeric',
      month:   'long',
      day:     'numeric',
    });
}

function updateCountdown() {
  // Set your real interview date here — currently 14 days from today
  const target = new Date();
  target.setDate(target.getDate() + 14);
  const diffDays = Math.ceil((target - new Date()) / 86400000);
  document.getElementById('countdown').textContent = diffDays;
}

/* ============================================================
   MOCK TIMER
   ============================================================ */

let timerRunning  = false;
let timerVal      = 1800;       // seconds
let timerInterval = null;
let timerModeIdx  = 0;

const timerModes = [
  { label: 'INTERVIEW MODE', seconds: 1800 },
  { label: 'QUICK ROUND',    seconds:  600 },
  { label: 'DEEP FOCUS',     seconds: 2700 },
  { label: 'POMODORO',       seconds: 1500 },
];

function fmt(totalSeconds) {
  const m   = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function updateTimerDisplay() {
  document.getElementById('timer-display').textContent = fmt(timerVal);
}

function toggleTimer() {
  if (timerRunning) {
    // Pause
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timer-btn').textContent    = 'RESUME';
    document.getElementById('timer-status').textContent = 'Paused';
  } else {
    // Start / Resume
    timerRunning = true;
    document.getElementById('timer-btn').textContent    = 'PAUSE';
    document.getElementById('timer-status').textContent = 'Running...';

    timerInterval = setInterval(() => {
      if (timerVal <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;
        document.getElementById('timer-btn').textContent         = 'START';
        document.getElementById('timer-status').textContent      = '✓ Session complete!';
        document.getElementById('timer-display').style.color     = 'var(--green)';
        return;
      }
      timerVal--;
      updateTimerDisplay();
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerVal     = timerModes[timerModeIdx].seconds;

  updateTimerDisplay();
  document.getElementById('timer-btn').textContent         = 'START';
  document.getElementById('timer-status').textContent      = 'Ready to start';
  document.getElementById('timer-display').style.color     = 'var(--accent)';
}

function cycleMode() {
  timerModeIdx = (timerModeIdx + 1) % timerModes.length;
  const mode   = timerModes[timerModeIdx];
  document.getElementById('timer-mode-label').textContent = mode.label;
  timerVal = mode.seconds;
  resetTimer();
}

/* ============================================================
   MODALS
   ============================================================ */

function openAddQuestion() {
  document.getElementById('add-q-modal').classList.add('open');
  document.getElementById('new-q-text').focus();
}

function openAddCompany() {
  document.getElementById('add-co-modal').classList.add('open');
  document.getElementById('new-co-name').focus();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function addQuestion() {
  const text = document.getElementById('new-q-text').value.trim();
  if (!text) return;

  questions.push({
    id:   nextId++,
    text,
    cat:  document.getElementById('new-q-cat').value,
    diff: document.getElementById('new-q-diff').value,
    done: false,
  });

  document.getElementById('new-q-text').value = '';
  closeModal('add-q-modal');
  renderQuestions();
}

function addCompany() {
  const name = document.getElementById('new-co-name').value.trim();
  const role = document.getElementById('new-co-role').value.trim();
  if (!name) return;

  companies.push({
    id:    Date.now(),
    name,
    role:  role || 'Role TBD',
    stage: document.getElementById('new-co-stage').value,
  });

  document.getElementById('new-co-name').value = '';
  document.getElementById('new-co-role').value = '';
  closeModal('add-co-modal');
  renderCompanies();
}

// Close modal when clicking the dark backdrop
document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

/* ============================================================
   NAVIGATION
   ============================================================ */

function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

/* ============================================================
   NOTES — persisted in localStorage
   ============================================================ */

function initNotes() {
  const notes = document.getElementById('quick-notes');
  const saved = localStorage.getItem('ip-notes');
  if (saved) notes.value = saved;
  notes.addEventListener('input', () => {
    localStorage.setItem('ip-notes', notes.value);
  });
}

/* ============================================================
   INIT — run everything on page load
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  updateDate();
  updateCountdown();
  renderQuestions();
  renderTopics();
  renderCompanies();
  renderSchedule();
  renderHeatmap();
  initNotes();
});