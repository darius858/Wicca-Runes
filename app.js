let currentRune = null;
let activeTabName = 'Home';

function sumAllDigits(n) {
  return String(n).split('').reduce((a, b) => a + parseInt(b), 0);
}

function reduceToMax24(n) {
  while (n > 24) { n = sumAllDigits(n); }
  return n;
}

function getDailyRune() {
  const now = new Date();
  const dateString = `${now.getDate()}${now.getMonth()+1}${now.getFullYear()}`;
  const total = reduceToMax24(dateString.split('').reduce((a,b) => a + parseInt(b), 0));
  return RUNES[total - 1];
}

function calcBirthRune(day, month, year) {
  const dateString = `${day}${month}${year}`;
  const total = reduceToMax24(dateString.split('').reduce((a,b) => a + parseInt(b), 0));
  return { total, idx: total - 1 };
}

function getEnergyRunes() {
  const now = new Date();
  const day = now.getDate(), month = now.getMonth()+1, year = now.getFullYear();
  return {
    day:   { rune: RUNES[reduceToMax24(sumAllDigits(day)) - 1],   label: 'Dag',   date: `${day}`, context: 'De energie van vandaag kleurt alles wat je doet en ervaart.' },
    month: { rune: RUNES[reduceToMax24(sumAllDigits(month)) - 1], label: 'Maand', date: `Maand ${month}`, context: 'De energie die deze maand als rode draad door je leven loopt.' },
    year:  { rune: RUNES[reduceToMax24(sumAllDigits(year)) - 1],  label: 'Jaar',  date: `${year}`, context: 'De grote energie die dit jaar als geheel begeleidt en vormgeeft.' }
  };
}

function shareRune(rune) {
  const text = `${rune.symbol} ${rune.name} — ${rune.meaning}\n\n"${rune.message}"\n\n✦ dewiccadoos.nl ✦`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  if (navigator.share) {
    navigator.share({ title: `Wicca Runes — ${rune.name}`, text }).catch(() => window.open(waUrl, '_blank'));
  } else {
    window.open(waUrl, '_blank');
  }
}

// Header datum
const now = new Date();
const dateStr = now.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
const headerDate = document.getElementById('headerDate');
if (headerDate) headerDate.textContent = dateStr.toUpperCase();

// Home
const daily = getDailyRune();
const homeDailyCard = document.getElementById('homeDailyCard');
homeDailyCard.innerHTML = `
  <div class="home-daily">
    <div class="home-card">
      <span class="daily-label">✦ Rune van de dag ✦</span>
      <span class="daily-date">${dateStr}</span>
      <div class="daily-symbol">${daily.symbol}</div>
      <span class="daily-name">${daily.name}</span>
      <span class="daily-meaning">${daily.meaning}</span>
      <div class="daily-divider"></div>
      <p class="daily-message">"${daily.message}"</p>
      <button class="daily-share" id="dailyShare">↗ Delen</button>
    </div>
  </div>
  
`;
document.getElementById('dailyShare').addEventListener('click', () => shareRune(daily));

// Rune grid
const grid = document.getElementById('runeGrid');
RUNES.forEach(rune => {
  const btn = document.createElement('button');
  btn.className = 'rune-btn';
  btn.innerHTML = `<span class="symbol">${rune.symbol}</span><span class="name">${rune.name}</span>`;
  btn.addEventListener('click', () => selectRune(rune, btn));
  grid.appendChild(btn);
});

// Energie
const energyGrid = document.getElementById('energyGrid');
const energies = getEnergyRunes();
['day','month','year'].forEach(key => {
  const e = energies[key];
  const card = document.createElement('div');
  card.className = 'energy-card';
  card.innerHTML = `
    <div class="energy-card-header">
      <span class="period">${e.label} energie · ${e.date}</span>
    </div>
    <div class="energy-info">
      <div class="energy-symbol">${e.rune.symbol}</div>
      <div>
        <span class="energy-name">${e.rune.name}</span>
        <span class="energy-meaning">${e.rune.meaning}</span>
      </div>
    </div>
    <p class="energy-context">${e.context}</p>
    <blockquote class="energy-quote">"${e.rune.description ? e.rune.description.substring(0, 130) + '...' : e.rune.message}"</blockquote>
  `;
  card.addEventListener('click', () => selectRune(e.rune, null));
  energyGrid.appendChild(card);
});

// Geboorterune
document.getElementById('calcBtn').addEventListener('click', () => {
  const val = document.getElementById('birthDate').value;
  if (!val) { alert('Vul je geboortedatum in'); return; }
  const d = new Date(val);
  const day = d.getDate(), month = d.getMonth()+1, year = d.getFullYear();
  const calc = calcBirthRune(day, month, year);
  const rune = RUNES[calc.idx];

  document.getElementById('birthCalc').textContent = `De runen telden jouw pad: ${calc.total}`;
  document.getElementById('birthGlyph').textContent = rune.symbol;
  document.getElementById('birthLabel').textContent = rune.name;
  document.getElementById('birthName').textContent = rune.name;
  document.getElementById('birthMeaning').textContent = rune.meaning;
  document.getElementById('birthMessage').textContent = rune.message;

  const oldDesc = document.getElementById('birthDescription');
  if (oldDesc) oldDesc.remove();
  const descEl = document.createElement('p');
  descEl.id = 'birthDescription';
  descEl.className = 'birth-description';
  descEl.textContent = rune.description ? rune.description.substring(0, 220) + '...' : '';
  document.getElementById('birthResult').appendChild(descEl);

  const oldShare = document.getElementById('birthShareBtn');
  if (oldShare) oldShare.remove();
  const birthShare = document.createElement('button');
  birthShare.id = 'birthShareBtn';
  birthShare.className = 'daily-share';
  birthShare.textContent = '↗ Deel mijn leefrune';
  birthShare.addEventListener('click', () => shareRune(rune));
  document.getElementById('birthResult').appendChild(birthShare);

  const result = document.getElementById('birthResult');
  result.style.display = 'flex';
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Tabs
function showTab(active) {
  activeTabName = active;
  ['Home','Grid','Spread','Energy','Birth'].forEach(name => {
    const tab   = document.getElementById('tab' + name);
    const panel = document.getElementById('panel' + name);
    if (tab)   tab.classList.toggle('active', name === active);
    if (panel) panel.classList.toggle('active', name === active);
  });
  const detail = document.getElementById('detail');
  detail.style.display = 'none';
  detail.classList.remove('active');
}

document.getElementById('tabHome').onclick   = () => showTab('Home');
document.getElementById('tabGrid').onclick   = () => showTab('Grid');
document.getElementById('tabSpread').onclick = () => { showTab('Spread'); initSpread(); };
document.getElementById('tabEnergy').onclick = () => showTab('Energy');
document.getElementById('tabBirth').onclick  = () => showTab('Birth');

// Rune detail
function selectRune(rune, btn) {
  if (btn) {
    document.querySelectorAll('.rune-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  currentRune = rune;
  document.getElementById('runeGlyph').textContent   = rune.symbol;
  document.getElementById('runeLabel').textContent   = rune.name;
  document.getElementById('runeName').textContent    = rune.name;
  document.getElementById('runeMeaning').textContent = rune.meaning;
  document.getElementById('runeMessage').textContent = rune.message;

  ['Home','Grid','Spread','Energy','Birth'].forEach(name => {
    const panel = document.getElementById('panel' + name);
    if (panel) panel.classList.remove('active');
  });

  const detail = document.getElementById('detail');
  detail.style.display = 'block';
  detail.classList.add('active');

  const existing = document.getElementById('shareBtn');
  if (existing) existing.remove();
  const shareBtn = document.createElement('button');
  shareBtn.id = 'shareBtn';
  shareBtn.className = 'daily-share';
  shareBtn.textContent = '↗ Delen';
  shareBtn.addEventListener('click', () => shareRune(rune));
  document.querySelector('.detail-inner').appendChild(shareBtn);
  document.querySelector('.app').scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('backBtn').addEventListener('click', () => {
  const detail = document.getElementById('detail');
  detail.style.display = 'none';
  detail.classList.remove('active');
  document.querySelectorAll('.rune-btn').forEach(b => b.classList.remove('active'));
  showTab(activeTabName);
});

// ══ LEGGING ══
let spreadRunes = [];
let spreadRevealed = 0;

function initSpread() {
  spreadRunes = [];
  spreadRevealed = 0;
  const shuffled = [...RUNES].sort(() => Math.random() - 0.5);
  spreadRunes = shuffled.slice(0, 3);

  document.querySelectorAll('.spread-card').forEach((card) => {
    card.classList.remove('flipped');
    card.querySelector('.spread-card-back').textContent = 'ᚠ';
    card.querySelector('.spread-card-front').innerHTML = '';
  });

  document.getElementById('spreadResult').style.display = 'none';
  document.getElementById('spreadReset').style.display = 'none';
}

document.querySelectorAll('.spread-card').forEach((card, i) => {
  card.addEventListener('click', () => {
    if (card.classList.contains('flipped')) return;
    const rune = spreadRunes[i];
    card.querySelector('.spread-card-front').innerHTML = `
      <div class="spread-rune-symbol">${rune.symbol}</div>
      <div class="spread-rune-name">${rune.name}</div>
    `;
    card.classList.add('flipped');
    spreadRevealed++;
    if (spreadRevealed === 3) {
      setTimeout(() => showSpreadResult(), 700);
    }
  });
});

function showSpreadResult() {
  const labels = ['Verleden', 'Heden', 'Toekomst'];
  const result = document.getElementById('spreadResult');

  const cards = spreadRunes.map((rune, i) => `
    <div class="spread-result-item">
      <div class="spread-result-header">
        <span class="spread-result-pos">${labels[i]}</span>
        <span class="spread-result-name">${rune.symbol} ${rune.name}</span>
      </div>
      <p class="spread-result-meaning">${rune.meaning}</p>
      <p class="spread-result-message">"${rune.message}"</p>
    </div>
  `).join('');

  const [r0, r1, r2] = spreadRunes;
  const summary = `
    <div class="spread-summary">
      <h3 class="spread-summary-title">✦ Jouw legging ✦</h3>
      <p class="spread-summary-text">
        Wat achter je ligt draagt de energie van ${r0.meaning.toLowerCase()} — 
        een fundament dat jou heeft gevormd tot wie je nu bent. 
        Vanuit die basis beweeg je door een tijd van ${r1.meaning.toLowerCase()}, 
        een energie die vraagt om aanwezig te zijn bij wat nu speelt. 
        Wat zich voor je ontvouwt, nodigt je uit om te vertrouwen op ${r2.meaning.toLowerCase()} — 
        de richting die de runen voor jou aanwijzen.
      </p>
    </div>
  `;

  result.innerHTML = cards + summary;
  result.style.display = 'flex';
  document.getElementById('spreadReset').style.display = 'block';
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('spreadReset').addEventListener('click', initSpread);

showTab('Home');
