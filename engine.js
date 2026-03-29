/* ===================================================
   ANTI-GRAVITY CAREER INTELLIGENCE ENGINE
   engine.js — Deterministic Scoring System
   =================================================== */

"use strict";

// ─── QUESTION DATA ────────────────────────────────────
const QUESTIONS = [
  // Q1-Q40
  { id: 1, text: "Human body बद्दल सखोल माहिती घ्यायला आवडते का?" },
  { id: 2, text: "Machines कसे काम करतात हे समजून घ्यायला आवडते का?" },
  { id: 3, text: "Diseases बद्दल शिकायला आवडते का?" },
  { id: 4, text: "Coding शिकण्याची उत्सुकता आहे का?" },
  { id: 5, text: "Patient care करायला आवडेल का?" },
  { id: 6, text: "Logical problems सोडवायला आवडतात का?" },
  { id: 7, text: "Hospital environment comfortable वाटतो का?" },
  { id: 8, text: "Electronics gadgets बद्दल curiosity आहे का?" },
  { id: 9, text: "Surgery बघायला/करायला आवडेल का?" },
  { id: 10, text: "Circuits design करायला आवडेल का?" },
  { id: 11, text: "Symptoms ओळखायला आवडतात का?" },
  { id: 12, text: "Software systems कसे काम करतात हे समजून घ्यायला आवडते का?" },
  { id: 13, text: "Medicines कसे काम करतात हे समजून घ्यायला आवडते का?" },
  { id: 14, text: "Algorithms शिकायला आवडतात का?" },
  { id: 15, text: "Diagnosis process समजून घ्यायला आवडते का?" },
  { id: 16, text: "App development करायला आवडेल का?" },
  { id: 17, text: "Lab experiments करायला आवडतात का?" },
  { id: 18, text: "Robotics मध्ये interest आहे का?" },
  { id: 19, text: "Human anatomy diagrams समजतात का?" },
  { id: 20, text: "Data analysis करायला आवडते का?" },
  { id: 21, text: "Patient counselling करायला आवडेल का?" },
  { id: 22, text: "Debugging (errors शोधणे) आवडते का?" },
  { id: 23, text: "Emergency cases handle करायला आवडते का?" },
  { id: 24, text: "System design करायला आवडते का?" },
  { id: 25, text: "Biology terms लक्षात ठेवायला सोपे वाटते का?" },
  { id: 26, text: "Networking concepts समजायला आवडतात का?" },
  { id: 27, text: "Patient history analyze करायला आवडते का?" },
  { id: 28, text: "AI/ML बद्दल curiosity आहे का?" },
  { id: 29, text: "Health awareness spread करायला आवडते का?" },
  { id: 30, text: "Automation systems develop करायला आवडेल का?" },
  { id: 31, text: "Psychology समजून घ्यायला आवडते का?" },
  { id: 32, text: "Cloud computing बद्दल interest आहे का?" },
  { id: 33, text: "Patient observation करायला आवडते का?" },
  { id: 34, text: "Coding challenges solve करायला आवडतात का?" },
  { id: 35, text: "Diseases prevent करण्याबद्दल शिकायला आवडते का?" },
  { id: 36, text: "System optimization करायला आवडते का?" },
  { id: 37, text: "Long-term patient care करायला आवडेल का?" },
  { id: 38, text: "Technical tools/software वापरायला आवडते का?" },
  { id: 39, text: "Blood पाहून comfortable वाटते का?" },
  { id: 40, text: "Hardware troubleshoot करायला आवडते का?" },
  // Q41-Q80
  { id: 41, text: "Clinical diagnosis शिकायला आवडते का?" },
  { id: 42, text: "Backend systems कसे काम करतात हे समजून घ्यायला आवडते का?" },
  { id: 43, text: "Patient symptoms compare करून निष्कर्ष काढायला आवडते का?" },
  { id: 44, text: "Frontend (UI/UX) design करायला आवडते का?" },
  { id: 45, text: "Treatment planning करायला आवडेल का?" },
  { id: 46, text: "Databases handle करायला आवडतात का?" },
  { id: 47, text: "रोगांचे कारण (causes) समजून घ्यायला आवडते का?" },
  { id: 48, text: "Cybersecurity बद्दल interest आहे का?" },
  { id: 49, text: "Patient monitoring (BP, pulse) करायला आवडते का?" },
  { id: 50, text: "Mobile app optimization करायला आवडते का?" },
  { id: 51, text: "Medical research papers वाचायला आवडेल का?" },
  { id: 52, text: "Scalable systems (large apps) बनवायला आवडेल का?" },
  { id: 53, text: "Patient trust build करायला आवडते का?" },
  { id: 54, text: "Open-source projects मध्ये काम करायला आवडेल का?" },
  { id: 55, text: "Preventive healthcare बद्दल interest आहे का?" },
  { id: 56, text: "API integration समजून घ्यायला आवडते का?" },
  { id: 57, text: "Patient lifestyle analyze करायला आवडते का?" },
  { id: 58, text: "Version control (Git) वापरायला आवडते का?" },
  { id: 59, text: "Disease progression track करायला आवडते का?" },
  { id: 60, text: "System debugging deeply करायला आवडते का?" },
  { id: 61, text: "Emergency life-saving decisions घ्यायला आवडेल का?" },
  { id: 62, text: "Performance optimization करायला आवडते का?" },
  { id: 63, text: "Patient counselling — mentally support देणे आवडते का?" },
  { id: 64, text: "Software testing करायला आवडते का?" },
  { id: 65, text: "Clinical cases solve करायला आवडते का?" },
  { id: 66, text: "Hardware + software integration समजून घ्यायला आवडते का?" },
  { id: 67, text: "Patient safety ensure करायला आवडते का?" },
  { id: 68, text: "Cloud deployment करायला आवडते का?" },
  { id: 69, text: "Disease diagnosis accuracy improve करायला आवडते का?" },
  { id: 70, text: "Real-world problems solve करणारे apps बनवायला आवडेल का?" },
  { id: 71, text: "Patient recovery process observe करायला आवडते का?" },
  { id: 72, text: "System architecture design करायला आवडते का?" },
  { id: 73, text: "Healthcare innovation मध्ये interest आहे का?" },
  { id: 74, text: "Tech startup मध्ये काम करायला आवडेल का?" },
  { id: 75, text: "Long-term patient relationship maintain करायला आवडते का?" },
  { id: 76, text: "Automation tools बनवायला आवडते का?" },
  { id: 77, text: "Patient trust आणि empathy build करायला आवडते का?" },
  { id: 78, text: "नवीन technologies शिकत राहायला आवडते का?" },
  { id: 79, text: "Healthcare field मध्ये lifelong learning चालेल का?" },
  { id: 80, text: "Innovation-based tech career हवा आहे का?" },
  // Q81-Q90
  { id: 81, text: "Government job secure वाटते का?" },
  { id: 82, text: "Administrative (प्रशासकीय) काम आवडते का?" },
  { id: 83, text: "Authority (निर्णय घेण्याची power) आवडते का?" },
  { id: 84, text: "Competitive exams (UPSC/MPSC) द्यायला आवडतात का?" },
  { id: 85, text: "Public service (जनतेसाठी काम) करायला आवडते का?" },
  { id: 86, text: "Desk + field work दोन्ही चालतील का?" },
  { id: 87, text: "Rules आणि regulations follow करायला आवडते का?" },
  { id: 88, text: "Long-term preparation (2–5 वर्षे) चालेल का?" },
  { id: 89, text: "Leadership role घ्यायला आवडते का?" },
  { id: 90, text: "Stable career महत्वाचा वाटतो का?" },
  // Q91-Q100
  { id: 91, text: "तुम्ही self-motivated आहात का?" },
  { id: 92, text: "तुम्हाला daily study habit आहे का?" },
  { id: 93, text: "तुम्हाला stress manage करता येतो का?" },
  { id: 94, text: "तुम्हाला focus (एकाग्रता) ठेवता येतो का?" },
  { id: 95, text: "तुम्हाला teamwork मध्ये काम करायला आवडते का?" },
  { id: 96, text: "तुम्हाला independent (स्वतंत्र) काम आवडते का?" },
  { id: 97, text: "तुम्हाला fast learning करता येते का?" },
  { id: 98, text: "तुम्हाला discipline maintain करता येतो का?" },
  { id: 99, text: "तुम्हाला long-term goals सेट करायला आवडते का?" },
  { id: 100, text: "तुम्ही career बद्दल serious आहात का?" },
];

const OPTIONS = [
  { label: "हो, नक्कीच!", emoji: "✅", value: 1, cls: "selected-yes" },
  { label: "थोडे-फार.", emoji: "🤔", value: 0, cls: "selected-some" },
  { label: "नाही / माहित नाही", emoji: "❌", value: -1, cls: "selected-no" },
];

// ─── STATE ────────────────────────────────────────────
let currentIndex = 0;
const responses = new Array(100).fill(null); // null = unanswered (treat as 0)

// ─── DOMAIN MAPPING ──────────────────────────────────
function getDomain(qId) {
  if (qId >= 81 && qId <= 90) return "Government";
  if (qId >= 91 && qId <= 100) return "Neutral";
  return qId % 2 === 1 ? "Medical" : "Engineering";
}

const DOMAIN_META = {
  Medical: { icon: "🩺", color: "#f472b6", cls: "medical", total: 40 },
  Engineering: { icon: "⚙️", color: "#38bdf8", cls: "engineering", total: 40 },
  Government: { icon: "🏛️", color: "#facc15", cls: "government", total: 10 },
  Neutral: { icon: "🧠", color: "#a78bfa", cls: "neutral", total: 10 },
};

// ─── SCORING ENGINE ──────────────────────────────────
function computeScores() {
  const raw = { Medical: 0, Engineering: 0, Government: 0, Neutral: 0 };

  QUESTIONS.forEach((q, i) => {
    const val = (responses[i] === null) ? 0 : responses[i];
    raw[getDomain(q.id)] += val;
  });

  const result = {};
  for (const domain in raw) {
    const S = raw[domain];
    const T = DOMAIN_META[domain].total;
    result[domain] = Math.round(((S + T) / (2 * T)) * 10000) / 100;
  }
  return result;
}

// ─── PAGE NAVIGATION ─────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startAssessment() {
  currentIndex = 0;
  responses.fill(null);
  renderQuestion();
  showPage('page-quiz');
}

function retakeAssessment() {
  showPage('page-landing');
}

// ─── QUESTION RENDERING ──────────────────────────────
function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  const domain = getDomain(q.id);
  const pct = ((currentIndex + 1) / 100) * 100;

  // Header
  document.getElementById('q-current').textContent = q.id;
  document.getElementById('progress-fill').style.width = pct + '%';



  // Card
  document.getElementById('q-label').textContent = 'Q' + q.id;
  document.getElementById('q-text').textContent = q.text;

  // Animate card
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';

  // Options
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  OPTIONS.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.id = `opt-${opt.value === 1 ? 'yes' : opt.value === -1 ? 'no' : 'some'}`;
    if (responses[currentIndex] === opt.value) btn.classList.add(opt.cls);

    btn.innerHTML = `
      <span class="option-icon">${opt.emoji}</span>
      <span>${opt.label}</span>
      <span class="option-value">${opt.value >= 0 ? '+' : ''}${opt.value}</span>
    `;
    btn.addEventListener('click', () => selectOption(opt.value, opt.cls, btn));
    grid.appendChild(btn);
  });

  // Nav buttons
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  btnPrev.disabled = (currentIndex === 0);

  if (currentIndex === 99) {
    btnNext.style.display = 'none';
    // Show submit
    let submitBtn = document.getElementById('btn-submit-final');
    if (!submitBtn) {
      submitBtn = document.createElement('button');
      submitBtn.id = 'btn-submit-final';
      submitBtn.className = 'btn-submit';
      submitBtn.innerHTML = '🎯 Compute My Career Score';
      submitBtn.addEventListener('click', submitAssessment);
      document.querySelector('.nav-row').appendChild(submitBtn);
    }
    submitBtn.style.display = '';
  } else {
    btnNext.style.display = '';
    const existing = document.getElementById('btn-submit-final');
    if (existing) existing.style.display = 'none';
  }
}

function selectOption(value, cls, el) {
  // Toggle
  if (responses[currentIndex] === value) {
    responses[currentIndex] = null;
    el.classList.remove(cls);
  } else {
    responses[currentIndex] = value;
    // Clear all selections
    document.querySelectorAll('.option-btn').forEach(b => {
      b.classList.remove('selected-yes', 'selected-no', 'selected-some');
    });
    el.classList.add(cls);
  }

  // Auto-advance after short delay (unless last question)
  if (currentIndex < 99 && responses[currentIndex] !== null) {
    setTimeout(() => nextQuestion(), 180);
  }
}

function nextQuestion() {
  if (currentIndex < 99) {
    currentIndex++;
    renderQuestion();
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
}

// ─── SUBMIT & RESULTS ────────────────────────────────
function submitAssessment() {
  const scores = computeScores();
  renderResults(scores);
  showPage('page-results');
}

function renderResults(scores) {
  // Score cards
  const grid = document.getElementById('scores-grid');
  grid.innerHTML = '';
  const order = ['Medical', 'Engineering', 'Government', 'Neutral'];
  order.forEach(domain => {
    const m = DOMAIN_META[domain];
    const v = scores[domain];
    const card = document.createElement('div');
    card.className = `score-card ${m.cls}`;
    card.innerHTML = `
      <div class="score-icon">${m.icon}</div>
      <div class="score-label">${domain}</div>
      <div class="score-value">${v.toFixed(2)}</div>
      <div class="score-pct-label">out of 100</div>
      <div class="score-bar-bg">
        <div class="score-bar-fill" style="width:0%"></div>
      </div>
    `;
    grid.appendChild(card);
    // Animate bar after a tick
    requestAnimationFrame(() => {
      setTimeout(() => {
        card.querySelector('.score-bar-fill').style.width = v + '%';
      }, 100);
    });
  });

  // Top domain card
  const topDomain = order.reduce((a, b) => scores[a] >= scores[b] ? a : b);
  const tm = DOMAIN_META[topDomain];
  const topCard = document.getElementById('top-domain-card');
  const bgMap = {
    Medical: 'linear-gradient(135deg, rgba(244,114,182,0.18), rgba(236,72,153,0.08))',
    Engineering: 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(14,165,233,0.08))',
    Government: 'linear-gradient(135deg, rgba(250,204,21,0.18), rgba(234,179,8,0.08))',
    Neutral: 'linear-gradient(135deg, rgba(167,139,250,0.18), rgba(139,92,246,0.08))',
  };
  const borderMap = {
    Medical: 'rgba(244,114,182,0.35)',
    Engineering: 'rgba(56,189,248,0.35)',
    Government: 'rgba(250,204,21,0.35)',
    Neutral: 'rgba(167,139,250,0.35)',
  };
  topCard.style.cssText = `background:${bgMap[topDomain]};border:1px solid ${borderMap[topDomain]};`;
  topCard.innerHTML = `
    <div class="top-icon">${tm.icon}</div>
    <div class="top-info">
      <div class="top-label">Strongest Domain</div>
      <div class="top-name" style="color:${tm.color}">${topDomain}</div>
      <div class="top-score">${scores[topDomain].toFixed(2)} / 100</div>
    </div>
  `;

  // JSON output
  const jsonOut = {
    Medical: parseFloat(scores.Medical.toFixed(2)),
    Engineering: parseFloat(scores.Engineering.toFixed(2)),
    Government: parseFloat(scores.Government.toFixed(2)),
    Neutral: parseFloat(scores.Neutral.toFixed(2)),
  };
  document.getElementById('json-output').textContent = JSON.stringify(jsonOut, null, 2);

  // Radar chart
  drawRadar(scores);
}

// ─── RADAR CHART (vanilla canvas) ────────────────────
function drawRadar(scores) {
  const canvas = document.getElementById('radar-chart');
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const R = Math.min(cx, cy) - 52;
  ctx.clearRect(0, 0, W, H);

  const labels = ['Medical', 'Engineering', 'Government', 'Neutral'];
  const colors = ['#f472b6', '#38bdf8', '#facc15', '#a78bfa'];
  const n = labels.length;
  const angles = labels.map((_, i) => (i / n) * Math.PI * 2 - Math.PI / 2);

  const toXY = (angle, r) => ({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });

  // Grid rings
  for (let lvl = 1; lvl <= 5; lvl++) {
    const r = (R * lvl) / 5;
    ctx.beginPath();
    angles.forEach((a, i) => {
      const p = toXY(a, r);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Ring label
    const pLbl = toXY(-Math.PI / 2, r);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = '10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText((lvl * 20) + '', pLbl.x + 14, pLbl.y);
  }

  // Spokes
  angles.forEach(a => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const p = toXY(a, R);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Data polygon
  const vals = labels.map(l => scores[l]);
  ctx.beginPath();
  angles.forEach((a, i) => {
    const r = (vals[i] / 100) * R;
    const p = toXY(a, r);
    i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  // Fill gradient
  const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  grd.addColorStop(0, 'rgba(139,92,246,0.55)');
  grd.addColorStop(1, 'rgba(56,189,248,0.15)');
  ctx.fillStyle = grd;
  ctx.fill();
  ctx.strokeStyle = 'rgba(167,139,250,0.85)';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#a78bfa';
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Dots
  angles.forEach((a, i) => {
    const r = (vals[i] / 100) * R;
    const p = toXY(a, r);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = colors[i];
    ctx.shadowColor = colors[i];
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Labels
  ctx.font = '700 13px Outfit, sans-serif';
  angles.forEach((a, i) => {
    const p = toXY(a, R + 32);
    ctx.fillStyle = colors[i];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = colors[i];
    ctx.shadowBlur = 6;
    ctx.fillText(labels[i], p.x, p.y);
    ctx.shadowBlur = 0;
    // Score beneath
    const ps = toXY(a, R + 46);
    ctx.font = '500 11px JetBrains Mono, monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillText(vals[i].toFixed(1), ps.x, ps.y);
    ctx.font = '700 13px Outfit, sans-serif';
  });
}

// ─── COPY JSON ───────────────────────────────────────
function copyJSON() {
  const text = document.getElementById('json-output').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.textContent = '✓ Copied!';
    setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
  });
}

// ─── KEYBOARD SUPPORT ────────────────────────────────
document.addEventListener('keydown', e => {
  const quiz = document.getElementById('page-quiz');
  if (!quiz.classList.contains('active')) return;
  if (e.key === 'ArrowRight' || e.key === 'Enter') nextQuestion();
  if (e.key === 'ArrowLeft') prevQuestion();
  if (e.key === '1') selectOptionByIndex(0);
  if (e.key === '2') selectOptionByIndex(1);
  if (e.key === '3') selectOptionByIndex(2);
});

function selectOptionByIndex(idx) {
  const btns = document.querySelectorAll('.option-btn');
  if (btns[idx]) btns[idx].click();
}
