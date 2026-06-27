const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function calorieRing(value = 1640, goal = 2200) {
  const progress = Math.max(0, Math.min(1, value / goal));
  const circumference = 326;
  const offset = circumference * (1 - progress);
  return `<svg viewBox="0 0 140 140" role="img" aria-label="${value} calories consumed of ${goal} calorie daily goal">
    <defs>
      <linearGradient id="ringGrad" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#FF6B81"/><stop offset=".52" stop-color="#FFD166"/><stop offset="1" stop-color="#5ED3C6"/></linearGradient>
      <filter id="softGlow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <circle class="ring-bg" cx="70" cy="70" r="52"/>
    <circle class="ring-fg" cx="70" cy="70" r="52" stroke="url(#ringGrad)" style="--ring-offset:${offset};filter:url(#softGlow)"/>
    <text x="70" y="62" text-anchor="middle" class="ring-num" data-count="${value}">0</text>
    <text x="70" y="82" text-anchor="middle" class="ring-text">of ${goal.toLocaleString()}</text>
  </svg>`;
}

export function barChart(vals = [62, 76, 58, 88, 72, 94, 68]) {
  return `<svg viewBox="0 0 320 176" role="img" aria-label="Animated weekly calories bar chart">
    <defs>
      <linearGradient id="barG" y1="1" y2="0"><stop stop-color="#5ED3C6"/><stop offset=".56" stop-color="#FFD166"/><stop offset="1" stop-color="#FF6B81"/></linearGradient>
    </defs>
    ${vals.map((v, i) => `<g><rect class="bar" x="${22 + i * 43}" y="${142 - v * 1.18}" width="24" height="${v * 1.18}" rx="12" fill="url(#barG)" style="animation-delay:${i * .06}s"/><text x="${34 + i * 43}" y="168" text-anchor="middle" fill="currentColor" opacity=".42" font-size="10" font-weight="800">${days[i]}</text></g>`).join('')}
    <path class="line-path" d="M34 72 C78 40 96 91 120 58 S185 34 206 62 262 90 292 48" fill="none" stroke="currentColor" opacity=".34" stroke-width="3" stroke-linecap="round"/>
    ${vals.map((v, i) => `<circle class="chart-dot" cx="${34 + i * 43}" cy="${142 - v * 1.18}" r="4" fill="#fff" stroke="#FF6B81" stroke-width="2" style="animation-delay:${.35 + i * .05}s"/>`).join('')}
  </svg>`;
}

export function areaChart(label = 'Trend chart') {
  return `<svg viewBox="0 0 320 176" role="img" aria-label="${label}">
    <defs><linearGradient id="area" y1="0" y2="1"><stop stop-color="#FF6B81" stop-opacity=".42"/><stop offset=".62" stop-color="#FFD166" stop-opacity=".16"/><stop offset="1" stop-color="#5ED3C6" stop-opacity="0"/></linearGradient></defs>
    <path d="M16 122 C60 88 78 102 112 72 S170 52 206 76 258 110 304 42 L304 150 L16 150Z" fill="url(#area)"/>
    <path class="line-path" d="M16 122 C60 88 78 102 112 72 S170 52 206 76 258 110 304 42" fill="none" stroke="#FF6B81" stroke-width="4" stroke-linecap="round"/>
    ${[[16,122],[112,72],[206,76],[304,42]].map(([x,y],i)=>`<circle class="chart-dot" cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#FF6B81" stroke-width="2.5" style="animation-delay:${.35+i*.08}s"/>`).join('')}
  </svg>`;
}
