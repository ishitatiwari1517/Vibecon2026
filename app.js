/* =============================================
   VIBECON 2026 — Refined Interactive App
   ============================================= */

// ─── COMPLETE SCHEDULE DATA ──────────────────

const day1Schedule = [
  { time:"8:00 AM – 9:30 AM",   icon:"🎟️", title:"Registrations, Check-in & Breakfast",  desc:"Get your badges, grab some fuel, and meet your fellow builders.", highlight:false },
  { time:"9:30 AM – 10:00 AM",  icon:"🚀", title:"Welcome & Official Kickoff",             desc:"The moment it all begins. Official opening of VIBECON 2026.",        highlight:true  },
  { time:"10:00 AM – 10:15 AM", icon:"🎤", title:"Welcome Note by Mukund",                 desc:"Opening remarks and vision for the hackathon from Mukund.",           highlight:false },
  { time:"10:15 AM – 10:30 AM", icon:"⚡", title:"Welcome Note by Lightspeed",             desc:"Lightspeed shares insights on what they're excited to see built.",    highlight:false },
  { time:"10:30 AM – 1:00 PM",  icon:"🏗️", title:"Build Sprint 1",                         desc:"Heads down. Build mode activated. First major sprint session.",        highlight:true  },
  { time:"1:00 PM – 2:30 PM",   icon:"🍽️", title:"Lunch",                                  desc:"Break, eat, recharge. Network with other teams over food.",           highlight:false },
  { time:"2:30 PM – 3:00 PM",   icon:"🔥", title:"Fireside Chat",                          desc:"An intimate talk with top founders and YC partners. Raw, unscripted.", highlight:true  },
  { time:"3:00 PM – 5:00 PM",   icon:"💻", title:"Build Sprint 2",                         desc:"The grind continues. Iterate. Push your MVP further.",                highlight:false },
  { time:"5:00 PM – 5:30 PM",   icon:"🍕", title:"Snacks",                                 desc:"Quick refuel. Regroup with your team.",                               highlight:false },
  { time:"5:30 PM – 8:00 PM",   icon:"⚙️", title:"Build Sprint 3",                         desc:"The sunset sprint — your most productive hours of the day.",         highlight:true  },
  { time:"8:00 PM – 9:30 PM",   icon:"🍽️", title:"Dinner",                                 desc:"Wind down with dinner. Share progress with teams around you.",        highlight:false },
  { time:"9:30 PM onwards",     icon:"🌙", title:"Overnight Build Sprint 4 (Optional)",    desc:"For the truly dedicated. Ship through the night.",                    highlight:true  },
];

const day2Schedule = [
  { time:"8:00 AM – 9:30 AM",   icon:"☀️", title:"Breakfast & Refreshments",              desc:"Start fresh. Day 2 energy hits different.",                           highlight:false },
  { time:"9:30 AM – 10:00 AM",  icon:"📋", title:"Setting the Agenda for Day 2",          desc:"Organizers walk through the day plan and final submission guidelines.", highlight:false },
  { time:"10:00 AM – 12:00 PM", icon:"🎯", title:"Final Prep for Pod Demos",              desc:"Polish your demo. Rehearse. Clean and crisp.",                        highlight:true  },
  { time:"12:30 PM – 3:30 PM",  icon:"🏆", title:"Pod Demos",                             desc:"Showcase your project to pods of judges and mentors.",                 highlight:true  },
  { time:"4:00 PM – 4:15 PM",   icon:"🎤", title:"Welcome Note by Jared",                 desc:"A special address from YC's Jared on building what matters.",          highlight:false },
  { time:"4:15 PM – 5:30 PM",   icon:"🚀", title:"Final Demos",                           desc:"Top teams take the main stage. The moment of glory.",                 highlight:true  },
  { time:"6:00 PM – 6:30 PM",   icon:"🥇", title:"Winner Announcement",                   desc:"Results revealed live on stage. Celebrate the best of VIBECON.",      highlight:true  },
  { time:"7:00 PM – 11:00 PM",  icon:"🎉", title:"VibeCon Afterparty ✨",                  desc:"Top 50 teams celebrate at the exclusive VIBECON afterparty.",          highlight:true  },
];

// ALL 20 events on the landing timeline
const allTimelineEvents = [
  // DAY 1
  { day:"Day 1", dayKey:"day1", icon:"🎟️", title:"Registrations, Check-in & Breakfast",
    time:"8:00 AM – 9:30 AM · Apr 16", desc:"Get your badges, grab some fuel, and meet your fellow builders. Energy starts here.",
    details:"Start your day at the main entrance. Enjoy breakfast while networking with fellow builders, founders, and creators arriving from across the country. Registration opens at 8:00 AM sharp.",
    venue:"Registration Desk · Main Hall", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"🚀", title:"Welcome & Official Kickoff",
    time:"9:30 AM – 10:00 AM · Apr 16", desc:"The moment it all begins. Official opening of VIBECON 2026 with the full crowd.",
    details:"The full VIBECON 2026 opening. Organizers, sponsors, and community leads address the room. This is the ignition moment — 30 minutes that sets the entire tone of the event.",
    venue:"Main Auditorium", highlight:true },

  { day:"Day 1", dayKey:"day1", icon:"🎤", title:"Welcome Note by Mukund",
    time:"10:00 AM – 10:15 AM · Apr 16", desc:"Opening remarks and vision for the hackathon from Mukund.",
    details:"Mukund shares his vision for what VIBECON represents — the intersection of young ambition and frontier technology. A focused, inspiring 15-minute address.",
    venue:"Main Auditorium", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"⚡", title:"Welcome Note by Lightspeed",
    time:"10:15 AM – 10:30 AM · Apr 16", desc:"Lightspeed shares insights on what they're excited to see built at VIBECON.",
    details:"Lightspeed representatives speak about the trends shaping tech in 2026 and what they look for when backing early-stage builders. A rare 15-minute window of unfiltered VC insight.",
    venue:"Main Auditorium", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"🏗️", title:"Build Sprint 1",
    time:"10:30 AM – 1:00 PM · Apr 16", desc:"Heads down. Build mode activated. First major sprint of VIBECON.",
    details:"The first extended build window — 2.5 hours of pure focus. Teams spread across the hall, pods are energized, and the first lines of real code get written. This is where VIBECON really begins.",
    venue:"Main Hall · Team Pods", highlight:true },

  { day:"Day 1", dayKey:"day1", icon:"🍽️", title:"Lunch",
    time:"1:00 PM – 2:30 PM · Apr 16", desc:"Break, eat, recharge. Network with other teams over a proper meal.",
    details:"A proper lunch break — hot food, good company, and a chance to walk around and see what other teams are building. One of the best organic networking moments of the event.",
    venue:"Dining Area", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"🔥", title:"Fireside Chat",
    time:"2:30 PM – 3:00 PM · Apr 16", desc:"An intimate talk with top founders and YC partners — raw, unscripted, real.",
    details:"One of the most intimate sessions of VIBECON. Top founders and YC partners share unscripted stories about building companies, failing fast, and shipping what matters. Audience Q&A included.",
    venue:"Networking Lounge", highlight:true },

  { day:"Day 1", dayKey:"day1", icon:"💻", title:"Build Sprint 2",
    time:"3:00 PM – 5:00 PM · Apr 16", desc:"The grind continues. Iterate fast and push your MVP further.",
    details:"Second sprint of the day. Teams are in full flow now — APIs are connected, designs are taking shape, and the first demos are being tested. Mentors circulate across build pods.",
    venue:"Main Hall · Team Pods", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"🍕", title:"Snacks",
    time:"5:00 PM – 5:30 PM · Apr 16", desc:"Quick refuel. Grab snacks and regroup with your team.",
    details:"A 30-minute break mid-evening to recharge. Snacks are served, energy levels get a boost, and teams re-align on their strategy heading into the final sprint of the day.",
    venue:"Dining Area", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"⚙️", title:"Build Sprint 3",
    time:"5:30 PM – 8:00 PM · Apr 16", desc:"The sunset sprint — the most productive energy block of the day.",
    details:"The third and most intense sprint. Teams are in the zone, MVPs are near completion, and adrenaline is high. This is typically where the most breakthroughs happen.",
    venue:"Main Hall · Team Pods", highlight:true },

  { day:"Day 1", dayKey:"day1", icon:"🍽️", title:"Dinner",
    time:"8:00 PM – 9:30 PM · Apr 16", desc:"Wind down with a full dinner. Share your day's progress with teams nearby.",
    details:"Dinner is served. Teams share what they built, what broke, and what they plan to fix overnight. An organic review moment before the final optional sprint.",
    venue:"Dining Area", highlight:false },

  { day:"Day 1", dayKey:"day1", icon:"🌙", title:"Overnight Build Sprint 4 (Optional)",
    time:"9:30 PM onwards · Apr 16", desc:"For the truly dedicated — ship through the night.",
    details:"The optional overnight sprint for teams that want to maximize their time. The hall stays open, music plays low, and the most committed builders push till dawn.",
    venue:"Main Hall · Team Pods", highlight:true },

  // DAY 2
  { day:"Day 2", dayKey:"day2", icon:"☀️", title:"Breakfast & Refreshments",
    time:"8:00 AM – 9:30 AM · Apr 17", desc:"Start fresh. Day 2 energy hits different.",
    details:"Morning fuel. Fresh food, hot coffee, and the quiet buzz of builders who survived the night. Day 2 has a different rhythm — focused, final-mile energy.",
    venue:"Dining Area", highlight:false },

  { day:"Day 2", dayKey:"day2", icon:"📋", title:"Setting the Agenda for Day 2",
    time:"9:30 AM – 10:00 AM · Apr 17", desc:"Organizers walk through the day plan and final submission guidelines.",
    details:"VIBECON organizers brief all teams on the Day 2 schedule — pod demo assignments, submission deadlines, and what judges will be looking for. Pay close attention.",
    venue:"Main Auditorium", highlight:false },

  { day:"Day 2", dayKey:"day2", icon:"🎯", title:"Final Prep for Pod Demos",
    time:"10:00 AM – 12:00 PM · Apr 17", desc:"Polish your demo. Rehearse. Make it clean, crisp, and memorable.",
    details:"The final push before judges arrive. Teams polish their demos, clean up UI, rehearse pitches, and coordinate roles. Mentors do final walkthrough rounds.",
    venue:"Main Hall · Team Pods", highlight:true },

  { day:"Day 2", dayKey:"day2", icon:"🏆", title:"Pod Demos",
    time:"12:30 PM – 3:30 PM · Apr 17", desc:"Present to pod judges and mentors. The most intense 3 hours of VIBECON.",
    details:"Teams present to rotating pods of judges and mentors. Each pod has 8–10 teams. Feedback is immediate, scoring is real-time. The best teams advance to the final stage demo.",
    venue:"Auditorium + Demo Pods", highlight:true },

  { day:"Day 2", dayKey:"day2", icon:"🎤", title:"Welcome Note by Jared",
    time:"4:00 PM – 4:15 PM · Apr 17", desc:"A special address from YC's Jared on building what actually matters.",
    details:"A short but powerful address from Jared at Y Combinator. Real talk about what he looks for in founders, what makes a product worth backing, and what it means to truly build.",
    venue:"Main Auditorium", highlight:false },

  { day:"Day 2", dayKey:"day2", icon:"🚀", title:"Final Stage Demos",
    time:"4:15 PM – 5:30 PM · Apr 17", desc:"Top teams take the main stage. The highest-stakes 75 minutes of the event.",
    details:"A curated selection of the best teams present on the main stage to a live audience and full judging panel. This is the moment everything was built for. Clear, compelling, real.",
    venue:"Main Auditorium", highlight:true },

  { day:"Day 2", dayKey:"day2", icon:"🥇", title:"Winner Announcement",
    time:"6:00 PM – 6:30 PM · Apr 17", desc:"Results revealed live on stage. Celebrate the best of VIBECON 2026.",
    details:"VIBECON 2026 winners are announced live. Categories: Best Overall, Most Innovative, Best Technical Build, YC Partner's Pick. Prizes and recognitions follow.",
    venue:"Main Auditorium", highlight:true },

  { day:"Day 2", dayKey:"day2", icon:"🎉", title:"VibeCon Afterparty",
    time:"7:00 PM – 11:00 PM · Apr 17", desc:"Top 50 teams at the exclusive VIBECON afterparty. You've earned this.",
    details:"The top 50 teams are invited to an exclusive afterparty. Network with YC partners, investors, and fellow builders in a relaxed setting. Music, drinks, and conversations that might just change your trajectory.",
    venue:"Networking Lounge · Outdoor Terrace", highlight:true },
];

const campusLocations = [
  { icon:"🏛️", title:"Main Hall",        desc:"Build station hub, team pods, sprints",
    steps:["Enter through the main gate","Walk 50m straight ahead","Main Hall is the large building on your right","Look for VIBECON banners at the entrance"] },
  { icon:"🎭", title:"Auditorium",        desc:"Keynotes, final demos, announcements",
    steps:["Enter main gate","Turn left at the fountain","Walk 80m to the academic block","Auditorium is on Ground Floor — signposted"] },
  { icon:"🤝", title:"Networking Lounge", desc:"Fireside chats, sponsor booths, breaks",
    steps:["From Main Hall, head to the left wing","Follow 'Networking' signage","Enter through the glass doors","Lounge is open all day"] },
  { icon:"📋", title:"Registration Desk", desc:"Badge collection, check-in, info",
    steps:["Located at the main entrance","Look for the VIBECON welcome arch","Open from 8:00 AM on Day 1","Carry ID and email confirmation"] },
];

// ─── INIT ─────────────────────────────────────

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initGridCanvas();
    initParticles();
    buildTimeline();
    initIntersectionObserver();
  }, 2200);
});

// ─── SCROLL EVENTS ────────────────────────────

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('scroll-progress').style.width = ((scrolled / total) * 100) + '%';
  document.getElementById('navbar').classList.toggle('scrolled', scrolled > 50);
});

// ─── PARTICLES ───────────────────────────────

function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); });

  class Particle {
    constructor() { this.init(); }
    init(spreadY = false) {
      this.x = Math.random() * W;
      this.y = spreadY ? Math.random() * H : H + 10;
      this.vy = -(Math.random() * 0.6 + 0.15);
      this.vx = (Math.random() - 0.5) * 0.35;
      this.size = Math.random() * 1.6 + 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.fade = Math.random() * 0.0012 + 0.0005;
      this.color = Math.random() > 0.45 ? [59,130,246] : [139,92,246];
    }
    update() {
      this.x += this.vx; this.y += this.vy; this.alpha -= this.fade;
      if (this.alpha <= 0 || this.y < -10) this.init();
    }
    draw() {
      ctx.save(); ctx.globalAlpha = this.alpha;
      ctx.fillStyle = `rgb(${this.color.join(',')})`;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  const isMobile = window.innerWidth < 768;
  const COUNT = isMobile ? 35 : 100;
  for (let i = 0; i < COUNT; i++) { const p = new Particle(); p.init(true); particles.push(p); }

  // Draw lines between close particles (skip on mobile for perf)
  function drawEdges() {
    if (isMobile) return;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 110) {
          ctx.save();
          ctx.globalAlpha = (1 - d/110) * 0.07;
          ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 0.5;
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  // Parallax (desktop only)
  let mx = 0, my = 0;
  if (!isMobile) {
    document.getElementById('hero').addEventListener('mousemove', e => {
      mx = (e.clientX / W - 0.5) * 14;
      my = (e.clientY / H - 0.5) * 8;
      canvas.style.transform = `translate(${mx}px,${my}px)`;
    });
  }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    drawEdges();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
}

// ─── ANIMATED GRID CANVAS ────────────────────
// Draws a perspective-receding neon grid in the hero

function initGridCanvas() {
  if (window.innerWidth < 768) return; // skip on mobile
  const canvas = document.getElementById('grid-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);

  let offset = 0;
  const COLS = 14, ROWS = 10;
  const SPEED = 0.4;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    offset = (offset + SPEED) % (H / ROWS);

    const horizon = H * 0.52;
    const vx = W / 2, vy = horizon;

    ctx.save();

    // Horizontal lines
    for (let r = 0; r <= ROWS + 1; r++) {
      const y = horizon + (r * (H / ROWS)) - offset;
      if (y < horizon - 2 || y > H + 5) continue;
      const t = (y - horizon) / (H - horizon);
      const alpha = Math.min(t * 0.5, 0.28);
      ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Vertical perspective lines
    for (let c = 0; c <= COLS; c++) {
      const xBottom = (c / COLS) * W;
      const t = Math.abs(c / COLS - 0.5) * 2;
      const alpha = (1 - t * 0.5) * 0.2;
      ctx.strokeStyle = `rgba(99,102,241,${alpha})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(xBottom, H + 20); ctx.stroke();
    }

    // Top fade mask
    const grad = ctx.createLinearGradient(0, 0, 0, H * 0.7);
    grad.addColorStop(0, 'rgba(3,3,5,1)');
    grad.addColorStop(0.35, 'rgba(3,3,5,0.7)');
    grad.addColorStop(1, 'rgba(3,3,5,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.restore();
    requestAnimationFrame(draw);
  }
  draw();
}


// ─── TIMELINE BUILD ───────────────────────────

let activeFilter = 'all';

function buildTimeline() {
  const container = document.getElementById('timeline-container');
  container.innerHTML = '';

  let lastDay = null;
  let cardIndex = 0; // track left/right alternation

  allTimelineEvents.forEach((ev, idx) => {
    // Day divider
    if (ev.dayKey !== lastDay) {
      lastDay = ev.dayKey;
      const div = document.createElement('div');
      div.className = 'timeline-day-divider';
      div.dataset.day = ev.dayKey;
      div.innerHTML = `
        <div class="day-divider-line"></div>
        <div class="day-label ${ev.dayKey}">${ev.day} — ${ev.dayKey === 'day1' ? 'Thursday, Apr 16' : 'Friday, Apr 17'}</div>
        <div class="day-divider-line"></div>`;
      container.appendChild(div);
      cardIndex = 0; // reset alternation per day
    }

    const isLeft = cardIndex % 2 === 0;
    cardIndex++;

    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.dataset.day = ev.dayKey;
    item.dataset.idx = idx;

    const tagClass = ev.dayKey === 'day1' ? 'day1-tag' : 'day2-tag';
    const highlightBadge = ev.highlight ? `<span class="tl-highlight-badge">⭐ Key</span>` : '';

    const cardHtml = `
      <div class="tl-card" onclick="openEventDetail(${idx})" role="button" tabindex="0">
        <div class="tl-card-tag ${tagClass}">${ev.day}${highlightBadge}</div>
        <div class="tl-card-title">${ev.title}</div>
        <div class="tl-card-time">⏱ ${ev.time}</div>
        <div class="tl-card-desc">${ev.desc}</div>
        <button class="tl-details-btn" onclick="event.stopPropagation();openEventDetail(${idx})">View Details →</button>
      </div>`;

    const centerHtml = `
      <div class="tl-center">
        <div class="tl-dot">${ev.icon}</div>
      </div>`;

    const emptyHtml = `<div class="tl-empty"></div>`;

    if (isLeft) {
      item.innerHTML = cardHtml + centerHtml + emptyHtml;
    } else {
      item.innerHTML = emptyHtml + centerHtml + cardHtml;
    }

    container.appendChild(item);
  });
}

// ─── FILTER TIMELINE ─────────────────────────

function filterTimeline(filter) {
  activeFilter = filter;

  // Update buttons
  document.querySelectorAll('.day-filter-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`filter-${filter}`).classList.add('active');

  // Show/hide items & dividers
  document.querySelectorAll('#timeline-container > *').forEach(el => {
    if (filter === 'all') {
      el.classList.remove('filter-hidden');
    } else {
      const elDay = el.dataset.day;
      if (elDay && elDay !== filter) {
        el.classList.add('filter-hidden');
      } else {
        el.classList.remove('filter-hidden');
      }
    }
  });
}

// ─── INTERSECTION OBSERVER ────────────────────

function initIntersectionObserver() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.timeline-item, .timeline-day-divider').forEach(el => io.observe(el));
}

// ─── SCHEDULE MODAL ──────────────────────────

let _schedDay = 'day1';

function openSchedule(day) {
  _schedDay = day;
  const modal = document.getElementById('schedule-modal');
  modal.classList.add('open'); document.body.classList.add('no-scroll');
  renderSchedule(day);
  updateSchedTabs(day);
}

function switchScheduleTab(day) {
  _schedDay = day; renderSchedule(day); updateSchedTabs(day);
}

function updateSchedTabs(day) {
  ['day1','day2'].forEach(d => {
    document.getElementById(`tab-${d}`).classList.toggle('active', d === day);
  });
}

function renderSchedule(day) {
  const data = day === 'day1' ? day1Schedule : day2Schedule;
  const body = document.getElementById('schedule-body');
  body.innerHTML = '';

  data.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = `sched-item${item.highlight ? ' highlight-item' : ''}`;
    el.innerHTML = `
      <div class="sched-icon">${item.icon}</div>
      <div class="sched-time">${item.time}</div>
      <div class="sched-details">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>`;
    body.appendChild(el);

    // Stagger entrance
    el.style.cssText = 'opacity:0;transform:translateX(-8px)';
    requestAnimationFrame(() => {
      el.style.transition = `all 0.38s ease ${i * 0.045}s`;
      requestAnimationFrame(() => { el.style.opacity='1'; el.style.transform='translateX(0)'; });
    });
  });
}

// ─── EVENT DETAIL MODAL ──────────────────────

function openEventDetail(idx) {
  const ev = allTimelineEvents[idx];
  const modal = document.getElementById('event-modal');
  const content = document.getElementById('event-modal-content');

  const gradColors = ev.dayKey === 'day1'
    ? 'rgba(59,130,246,0.25), rgba(6,182,212,0.15)'
    : 'rgba(139,92,246,0.25), rgba(59,130,246,0.15)';

  content.innerHTML = `
    <div class="event-hero" style="background:linear-gradient(135deg,${gradColors})">${ev.icon}</div>
    <div class="event-body">
      <div class="event-tag">${ev.day} · VIBECON 2026</div>
      <h2>${ev.title}</h2>
      <div class="event-meta">
        <span class="event-meta-item">⏱ ${ev.time}</span>
        <span class="event-meta-item">📍 ${ev.venue}</span>
      </div>
      <p class="event-desc">${ev.details}</p>
      <div class="event-actions">
        <button class="event-btn" onclick="openNavigation(${idx % campusLocations.length});closeModal('event-modal')">
          📍 Get Directions
        </button>
        <button class="event-btn ghost" onclick="closeModal('event-modal')">Close</button>
      </div>
    </div>`;

  modal.classList.add('open'); document.body.classList.add('no-scroll');
}

// ─── CAMPUS MAP MODAL ────────────────────────

function openCampusMap() {
  const modal = document.getElementById('campus-modal');
  const grid = document.getElementById('campus-modal-grid');
  grid.innerHTML = '';

  campusLocations.forEach((loc, i) => {
    const card = document.createElement('div');
    card.className = 'campus-card';
    card.innerHTML = `
      <div class="campus-thumb">${loc.icon}</div>
      <div class="campus-info">
        <h3>${loc.title}</h3>
        <p>${loc.desc}</p>
        <button class="campus-nav-btn" onclick="openNavigation(${i});closeModal('campus-modal')">📍 Navigate</button>
      </div>`;
    grid.appendChild(card);

    // Stagger entrance
    card.style.cssText = 'opacity:0;transform:scale(0.95)';
    requestAnimationFrame(() => {
      card.style.transition = `all 0.35s ease ${i * 0.07}s`;
      requestAnimationFrame(() => { card.style.opacity='1'; card.style.transform='scale(1)'; });
    });
  });

  modal.classList.add('open'); document.body.classList.add('no-scroll');
}

// ─── NAVIGATION MODAL ────────────────────────

function openNavigation(idx) {
  const loc = campusLocations[idx];
  const modal = document.getElementById('nav-modal');
  document.getElementById('nav-modal-content').innerHTML = `
    <div class="modal-header">
      <div><h3 class="modal-panel-title">${loc.icon} ${loc.title}</h3><p class="modal-panel-sub">Step-by-step route guidance</p></div>
      <button class="modal-close" onclick="closeModal('nav-modal')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="nav-content">
      <div class="nav-map-box">
        <span>🗺️</span>
        <span>Interactive map · Coming soon</span>
      </div>
      <div class="nav-steps-list">
        ${loc.steps.map((s, i) => `
          <div class="nav-step">
            <div class="nav-step-num">${i+1}</div>
            <p>${s}</p>
          </div>`).join('')}
      </div>
      <button class="nav-got-btn" onclick="closeModal('nav-modal')">Got it! 👍</button>
    </div>`;
  modal.classList.add('open'); document.body.classList.add('no-scroll');
}

// ─── GENERIC MODAL CLOSE ─────────────────────

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.classList.remove('no-scroll');
}

function handleOverlayClick(e, id) {
  if (e.target.id === id) closeModal(id);
}

// ─── MOBILE MENU ─────────────────────────────

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

// ─── ESC KEY ─────────────────────────────────

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  ['schedule-modal','event-modal','campus-modal','nav-modal'].forEach(id => {
    document.getElementById(id)?.classList.remove('open');
  });
  document.body.classList.remove('no-scroll');
});
