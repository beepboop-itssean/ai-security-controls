function renderNav(active, root) {
  var r = root || '';
  var el = document.getElementById('nav');
  if (!el) return;
  el.innerHTML = [
    '<nav class="nav">',
    '<a href="' + r + 'index.html" class="nav-brand"><span class="nav-brand-prompt">&#8594;</span> ai-security-controls</a>',
    '<div class="nav-sep"></div>',
    '<div class="nav-links">',
    '<a href="' + r + 'index.html" class="nav-link' + (active === 'home' ? ' active' : '') + '">Controls</a>',
    '<a href="' + r + 'dashboard.html" class="nav-link' + (active === 'dashboard' ? ' active' : '') + '">Dashboard</a>',
    '</div></nav>'
  ].join('');
}

function riskColor(score) {
  if (score < 30) return 'var(--safe)';
  if (score < 60) return 'var(--warn)';
  return 'var(--crit)';
}

function riskClass(score) {
  if (score < 30) return 'rb-safe';
  if (score < 60) return 'rb-warn';
  return 'rb-crit';
}

function verdictText(score) {
  if (score < 25) return 'LOW';
  if (score < 50) return 'MEDIUM';
  if (score < 75) return 'HIGH';
  return 'CRITICAL';
}
