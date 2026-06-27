import { calorieRing, barChart, areaChart } from './charts.js';

const icon = { home: '⌂', analytics: '◒', meals: '◌', profile: '◍' };

export const data = {
  macros: [
    ['Protein', '126g', '78%', '#FF6B81'],
    ['Carbs', '182g', '64%', '#5ED3C6'],
    ['Fat', '51g', '58%', '#FFD166'],
  ],
  meals: [
    ['Breakfast', 'Greek bowl, berries', '420 kcal'],
    ['Lunch', 'Salmon quinoa', '610 kcal'],
    ['Dinner', 'Lean steak greens', '520 kcal'],
    ['Snacks', 'Almonds + kefir', '190 kcal'],
  ],
  foods: ['Avocado Egg Toast', 'Chicken Power Bowl', 'Matcha Protein Smoothie', 'Tuna Rice Stack'],
  workouts: ['Strength Circuit', 'Zone 2 Walk', 'Mobility Flow'],
};

export function shell(content, page = 'dashboard') {
  return `<main class="app-shell">
    <div class="phone-frame page">
      <header class="topbar">
        <div class="greeting"><div class="date">${today()}</div><h1>${title(page)}</h1></div>
        <div class="actions"><button class="icon-btn" aria-label="Notifications">⌁</button><a class="avatar" href="profile.html" aria-label="Open profile">FF</a></div>
      </header>
      ${content}
    </div>
  </main>${fab()}${nav(page)}`;
}

function today() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function title(page) {
  return ({ dashboard: 'Morning, Ava', meals: 'Meals', analytics: 'Analytics', workout: 'Workout', coach: 'AI Coach', profile: 'Profile', settings: 'Settings' })[page] || 'FusionFit';
}

export function nav(page) {
  return `<nav class="bottom-nav glass" aria-label="Primary navigation">
    <a class="nav-item ${page === 'dashboard' ? 'active' : ''}" href="dashboard.html" ${page === 'dashboard' ? 'aria-current="page"' : ''}><span>${icon.home}</span>Home</a>
    <a class="nav-item ${page === 'analytics' ? 'active' : ''}" href="analytics.html" ${page === 'analytics' ? 'aria-current="page"' : ''}><span>${icon.analytics}</span>Analytics</a>
    <span class="nav-plus" aria-hidden="true"></span>
    <a class="nav-item ${page === 'meals' ? 'active' : ''}" href="meals.html" ${page === 'meals' ? 'aria-current="page"' : ''}><span>${icon.meals}</span>Meals</a>
    <a class="nav-item ${page === 'profile' ? 'active' : ''}" href="profile.html" ${page === 'profile' ? 'aria-current="page"' : ''}><span>${icon.profile}</span>Profile</a>
  </nav>`;
}

export function fab() {
  return '<button class="fab" aria-label="Add meal" onclick="location.href=\'meals.html\'">+</button>';
}

export function stat(label, value, meta = '') {
  return `<article class="stat glass reveal"><span class="caption">${label}</span><div class="row"><b>${value}</b><span class="caption">${meta}</span></div></article>`;
}

export function progress(name, grams, percent, color) {
  return `<article class="macro glass reveal"><div class="row"><span class="row"><i class="dot" style="background:${color};color:${color}" aria-hidden="true"></i><b>${name}</b></span><span class="caption">${grams} · ${percent}</span></div><div class="progress" role="progressbar" aria-label="${name} progress" aria-valuenow="${parseInt(percent, 10)}" aria-valuemin="0" aria-valuemax="100"><span style="--w:${percent};background:${color}"></span></div></article>`;
}

export function chartCard(titleText, type = 'bar') {
  return `<article class="chart glass reveal"><div class="row"><h2 class="section-title" style="margin:0">${titleText}</h2><span class="pill">Live</span></div>${type === 'area' ? areaChart(titleText) : barChart()}</article>`;
}

function emptyState(text) {
  return `<article class="empty-state glass reveal"><div class="empty-orb" aria-hidden="true">✦</div><b>${text}</b><p class="caption">A refined placeholder for connected data, keeping the interface calm and premium.</p></article>`;
}

export function dashboard() {
  return `<section class="wide">
    <div class="stack">
      <article class="hero glass"><div class="row"><span class="pill">Daily Goal</span><span class="pill">560 left</span></div><div class="ring-wrap">${calorieRing()}</div><div class="row"><div><div class="hero-number" data-count="1640">0</div><div class="caption">Calories consumed</div></div><div><b>2,200</b><div class="caption">Goal</div></div></div></article>
      <div class="grid two">${data.macros.map((macro) => progress(...macro)).join('')}</div>
    </div>
    <div class="stack"><div class="grid two">${stat('Water', '2.1L', '💧')}${stat('Steps', '8,420', '↗')}${stat('Workout', '46 min', '🔥')}${stat('Weight', '146.8', 'lb')}</div><h2 class="section-title">Today’s Meals</h2><div class="card-list">${data.meals.map((meal) => `<article class="meal glass reveal"><div class="row"><div><b>${meal[0]}</b><p class="caption">${meal[1]}</p></div><span class="pill">${meal[2]}</span></div></article>`).join('')}</div>${chartCard('Weekly Calories')}</div>
  </section>`;
}

export function meals() {
  return `<input class="search" placeholder="Search foods, meals, or barcode" aria-label="Search foods"><h2 class="section-title">AI Suggestions</h2><div class="card-list">${data.foods.map((food, index) => `<article class="meal glass reveal"><div class="row"><div><b>${food}</b><p class="caption">${320 + index * 70} kcal • P ${22 + index * 4}g • C ${30 + index * 8}g</p><div class="progress"><span style="--w:${55 + index * 8}%"></span></div></div><button class="pill" data-success>Add</button></div></article>`).join('')}</div><h2 class="section-title">Serving</h2>${stat('Quantity', '1.5 cups', '−  +')}${emptyState('No barcode scans yet')}`;
}

export function analytics() {
  return `<div class="grid two">${stat('BMI', '21.7', 'Optimal')}${stat('Deficit', '420', 'kcal')}${stat('Protein', '92%', '↗')}${stat('Consistency', '6/7', 'days')}</div>${chartCard('Weekly Calories')}${chartCard('Weight Trend', 'area')}${chartCard('Body Fat + Water', 'area')}`;
}

export function workout() {
  return `${stat('Today’s Workout', 'Full Body', '46 min')}<h2 class="section-title">Exercises</h2><div class="card-list">${data.workouts.map((workout, index) => `<article class="workout glass reveal"><div class="row"><div><b>${workout}</b><p class="caption">${index + 3} sets • ${180 + index * 70} kcal burned</p></div><button class="pill" data-success>Start</button></div></article>`).join('')}</div>${chartCard('Workout History')}`;
}

export function coach() {
  return `<div class="chat"><div class="bubble ai glass">You are 31g short on protein. A salmon rice bowl would keep you in deficit.</div><div class="bubble me">Plan my dinner.</div><div class="bubble ai glass">Try 6oz salmon, jasmine rice, cucumber salad, and electrolytes after your walk.</div></div><h2 class="section-title">Daily Suggestions</h2><div class="grid two">${stat('Hydration', '+900ml', 'needed')}${stat('Protein', '31g', 'needed')}</div>${emptyState('Coach is learning your taste profile')}`;
}

export function profile() {
  return `<article class="profile-card glass reveal"><div class="row"><div><h2 class="section-title" style="margin:0">Ava Chen</h2><p class="caption">Lean muscle goal • 2,200 maintenance</p></div><div class="avatar">AC</div></div></article><div class="grid two">${stat('Weight', '146.8 lb')}${stat('Height', '5′8″')}${stat('Goal', '135 lb')}${stat('Body Fat', '19.4%')}</div><h2 class="section-title">Achievements</h2><div class="grid two"><div class="badge reveal">🔥 30 Day Streak</div><div class="badge reveal">💎 Protein Pro</div></div>`;
}

export function settings() {
  return `<article class="glass stat"><div class="row"><div><b>Dark Mode</b><p class="caption">Liquid glass night palette</p></div><button class="toggle" id="themeToggle" aria-label="Toggle dark mode"><span></span></button></div></article><div class="card-list" style="margin-top:16px">${['Theme Color', 'Notifications', 'Units', 'Backup', 'Account'].map((setting) => `<article class="meal glass reveal"><div class="row"><b>${setting}</b><span aria-hidden="true">›</span></div></article>`).join('')}</div><div class="stack" style="margin-top:16px"><div class="skeleton" aria-label="Loading backup preview"></div></div>`;
}
