'use strict';

/* =========================================================
   LEVELUP — Real-Life Skill Tracker
   Vanilla SPA · localStorage · zero dependencies
   ========================================================= */

const STORAGE_KEY = 'levelup.realLife.v1';
const BACKUP_KEY = 'levelup.realLife.backup.v1';
const APP_VERSION = '4.7.0';
const MAX_IMPORT_BYTES = 8 * 1024 * 1024;
const MAX_EXP_ADD = 1000000;
const MAX_HISTORY = 200;
const DAY = 24 * 60 * 60 * 1000;

const AI_SETTINGS_KEY = 'levelup.ai.v1';
const AI_CHAT_KEY = 'levelup.ai.chat.v1';
const AI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';
const AI_DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const AI_MODEL_PREFERENCE = [
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-3-flash-lite',
  'gemini-3-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash'
];
const AI_MAX_ACTIONS = 10;
const AI_MAX_EXP_PER_ACTION = 600;
const AI_MAX_EXP_PER_BATCH = 2000;
const AI_MAX_INPUT = 1200;
const AI_MAX_CHAT = 40;
const AI_REQUEST_TIMEOUT = 45000;
const AI_RETRYABLE_STATUS = [500, 502, 503, 504];
const AI_RETRY_DELAYS = [1200, 3000];
const AI_DEFAULT_RUBRIC = `1 EXP = 5 menit latihan terarah.
2 jam = 24 EXP, 4 jam = 48 EXP. Hitung dari durasi bila pengguna menyebut jam atau menit.
Aktivitas tanpa durasi: ringan 2-8 EXP, sedang 9-20 EXP, berat 21-40 EXP.
Jika pengguna menyebut angka EXP, pakai angka itu.
Tidak ada batas EXP per aktivitas atau per hari.`;
const AI_LEGACY_RUBRICS = [`1 EXP = sekitar 10 menit latihan terarah.
Aktivitas ringan: 2-8 EXP. Sedang: 9-20 EXP. Berat: 21-40 EXP.
Jika pengguna menyebut angka EXP, pakai angka itu.
Maksimal 200 EXP per aktivitas dan 500 EXP per pesan.`];

const ICONS = {
  book: 'Buku',
  'book-open': 'Buku Terbuka',
  dumbbell: 'Olahraga',
  'running-shoe': 'Sepatu Lari',
  pen: 'Menulis',
  brain: 'Berpikir',
  palette: 'Kreativitas',
  briefcase: 'Karier',
  music: 'Musik',
  sprout: 'Bertumbuh',
  code: 'Coding',
  languages: 'Bahasa',
  chef: 'Memasak',
  target: 'Target'
};

const COLORS = {
  lime: {
    hex: '#d2ff5b',
    soft: 'rgba(210, 255, 91, 0.09)',
    border: 'rgba(210, 255, 91, 0.2)'
  },
  cyan: {
    hex: '#64e7ff',
    soft: 'rgba(100, 231, 255, 0.09)',
    border: 'rgba(100, 231, 255, 0.2)'
  },
  violet: {
    hex: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.1)',
    border: 'rgba(167, 139, 250, 0.21)'
  },
  coral: {
    hex: '#ff7e95',
    soft: 'rgba(255, 126, 149, 0.09)',
    border: 'rgba(255, 126, 149, 0.2)'
  },
  amber: {
    hex: '#f6c453',
    soft: 'rgba(246, 196, 83, 0.09)',
    border: 'rgba(246, 196, 83, 0.2)'
  },
  mint: {
    hex: '#4dfbc0',
    soft: 'rgba(77, 251, 192, 0.09)',
    border: 'rgba(77, 251, 192, 0.2)'
  },
  blue: {
    hex: '#5b8cff',
    soft: 'rgba(91, 140, 255, 0.1)',
    border: 'rgba(91, 140, 255, 0.22)'
  },
  magenta: {
    hex: '#ff5bd6',
    soft: 'rgba(255, 91, 214, 0.09)',
    border: 'rgba(255, 91, 214, 0.2)'
  },
  orange: {
    hex: '#ff9a4d',
    soft: 'rgba(255, 154, 77, 0.09)',
    border: 'rgba(255, 154, 77, 0.2)'
  },
  red: {
    hex: '#ff5a5f',
    soft: 'rgba(255, 90, 95, 0.09)',
    border: 'rgba(255, 90, 95, 0.2)'
  },
  teal: {
    hex: '#2dd4bf',
    soft: 'rgba(45, 212, 191, 0.09)',
    border: 'rgba(45, 212, 191, 0.2)'
  },
  silver: {
    hex: '#a9b7d0',
    soft: 'rgba(169, 183, 208, 0.08)',
    border: 'rgba(169, 183, 208, 0.18)'
  },
  emerald: {
    hex: '#22c55e',
    soft: 'rgba(34, 197, 94, 0.1)',
    border: 'rgba(34, 197, 94, 0.22)'
  },
  plum: {
    hex: '#b45cff',
    soft: 'rgba(180, 92, 255, 0.1)',
    border: 'rgba(180, 92, 255, 0.22)'
  },
  bronze: {
    hex: '#d08a55',
    soft: 'rgba(208, 138, 85, 0.09)',
    border: 'rgba(208, 138, 85, 0.2)'
  }
};

const TITLE_LADDER = [
  { level: 1, name: 'Initiate', note: 'Langkah pertama menuju versi terbaikmu.' },
  { level: 5, name: 'Explorer', note: 'Mulai menemukan ritme dan arah.' },
  { level: 10, name: 'Pathfinder', note: 'Konsisten membuka jalur baru.' },
  { level: 15, name: 'Trailblazer', note: 'Menjadi perintis kebiasaan yang lebih kuat.' },
  { level: 20, name: 'Vanguard', note: 'Berada di garis depan perubahan.' },
  { level: 25, name: 'Sentinel', note: 'Menjaga disiplin tetap kokoh.' },
  { level: 30, name: 'Champion', note: 'Kebiasaan sudah menjadi identitas.' },
  { level: 35, name: 'Master', note: 'Menguasai ritme jangka panjang.' },
  { level: 40, name: 'Grandmaster', note: 'Naik ke tingkat yang jarang dicapai.' },
  { level: 45, name: 'Paragon', note: 'Menjadi contoh konsistensi.' },
  { level: 50, name: 'Legend', note: 'Perjalananmu mulai menjadi legenda.' },
  { level: 60, name: 'Mythic', note: 'Melampaui batas kebiasaan biasa.' },
  { level: 70, name: 'Celestial', note: 'Progresmu bersinar konsisten.' },
  { level: 80, name: 'Sovereign', note: 'Kendali penuh atas ritme hidupmu.' },
  { level: 90, name: 'Eternal', note: 'Konsistensi yang tak mudah berhenti.' },
  { level: 100, name: 'Transcendent', note: 'Melampaui semua target awalmu.' }
];

const AVAILABLE_ICONS = new Set([
  'spark', 'grid', 'layers', 'pulse', 'plus', 'arrow-right', 'search',
  'chevron-down', 'more', 'close', 'trash', 'pencil', 'book', 'book-open',
  'dumbbell', 'running-shoe', 'pen', 'brain', 'palette', 'briefcase', 'music',
  'sprout', 'code',
  'languages', 'chef', 'target', 'flame', 'bolt', 'star', 'chart',
  'trophy', 'check', 'info', 'database', 'clock', 'wand', 'arrow-up-right'
]);

const CATEGORIES = ['Disiplin', 'Kognitif', 'Fisik', 'Kreativitas', 'Sosial', 'Karier', 'Lainnya'];
const SORT_LABELS = {
  recent: 'Terbaru',
  level: 'Level tertinggi',
  progress: 'Hampir naik',
  name: 'Nama A-Z'
};

const CHART_RANGES = {
  day: { buckets: 14, windowLabel: '14 hari terakhir', unitLabel: 'per hari' },
  week: { buckets: 12, windowLabel: '12 minggu terakhir', unitLabel: 'per minggu' },
  month: { buckets: 12, windowLabel: '12 bulan terakhir', unitLabel: 'per bulan' }
};

const state = {
  skills: [],
  history: [],
  createdAt: null,
  updatedAt: null,
  storageOK: true,
  storageWarned: false
};

const ui = {
  search: '',
  sort: 'recent',
  editingId: null,
  selectedIcon: 'book',
  selectedColor: 'cyan',
  expSkillId: null,
  highlightId: null,
  pendingImport: null,
  chartSkillId: null,
  chartRange: 'day',
  calendarYear: null,
  calendarMonth: null,
  calendarSelected: null
};

const boot = {
  seeded: false,
  recovered: false
};

const el = {};
let confirmCallback = null;
let levelUpTimer = null;
let saveTextTimer = null;
let reducedMotion = false;

const ai = {
  settings: {
    apiKey: '',
    model: AI_DEFAULT_MODEL,
    rubric: AI_DEFAULT_RUBRIC
  },
  chat: [],
  batches: new Map(),
  loading: false,
  lastUserText: '',
  lastError: '',
  retryNote: ''
};

let numberFormatter = new Intl.NumberFormat('id-ID');

function syncFormatters() {
  numberFormatter = new Intl.NumberFormat(L10N.locale());
}

function isEnglish() {
  return L10N.lang === 'en';
}

/* =========================================================
   BOOTSTRAP
   ========================================================= */

document.addEventListener('DOMContentLoaded', init);

function init() {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storedLang = L10N.load();
  L10N.lang = 'id';
  loadState();
  loadAiStorage();
  cacheDom();
  buildPickers();
  bindEvents();
  setDateAndGreeting();
  renderAll();
  updateAiInputState();
  saveState({ initial: true });
  captureOriginals();
  applyLanguage(storedLang);
  startObserver();

  if (boot.seeded) {
    window.setTimeout(() => {
      showToast(
        '4 skill contoh sudah siap',
        'Jelajahi, ubah, atau hapus kapan saja. Data tersimpan di browser ini.'
      );
    }, 900);
  }

  if (boot.recovered) {
    window.setTimeout(() => {
      showToast(
        'Data lama tidak terbaca',
        'Aplikasi dimulai dengan data contoh agar kamu bisa lanjut.',
        'error'
      );
    }, 1000);
  }

  if (!state.storageOK) {
    window.setTimeout(() => {
      showToast(
        'localStorage tidak tersedia',
        'Progres tetap berjalan di sesi ini, tetapi tidak akan tersimpan setelah refresh.',
        'error'
      );
    }, 1100);
  }

  document.body.classList.add('ready');
}

/* =========================================================
   BAHASA / LANGUAGE
   ========================================================= */

function applyLanguage(lang) {
  const next = lang === 'en' ? 'en' : 'id';

  L10N.lang = next;
  refreshToasts();
  restoreOriginals();
  syncFormatters();

  setDateAndGreeting();
  renderAll();
  updateAiInputState();

  if (el.expDialog && el.expDialog.open && ui.expSkillId) updateExpPreview();

  if (next === 'en') {
    captureOriginals();
    L10N.use('en');
    translateTree(document.body);
  } else {
    L10N.use('id');
  }

  updateLangSwitch();
  fitChartTicks();
}

function updateLangSwitch() {
  document.querySelectorAll('[data-lang-choice]').forEach((button) => {
    const active = button.dataset.langChoice === L10N.lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function refreshToasts() {
  if (!el.toastStack) return;

  el.toastStack.querySelectorAll('.toast').forEach((toast) => {
    const title = toast.dataset.i18nTitle;
    if (typeof title !== 'string') return;

    const en = L10N.lang === 'en';
    const displayTitle = en && toast.dataset.i18nTitleEn ? toast.dataset.i18nTitleEn : title;
    const strong = toast.querySelector('strong');
    if (strong) strong.textContent = displayTitle;

    const copy = toast.querySelector('.toast-copy');
    const rawMessage = toast.dataset.i18nMessage || '';
    const message = en && toast.dataset.i18nMessageEn ? toast.dataset.i18nMessageEn : rawMessage;
    let span = copy ? copy.querySelector('span') : null;

    if (message) {
      if (!span && copy) {
        span = document.createElement('span');
        copy.appendChild(span);
      }
      if (span) span.textContent = message;
    } else if (span) {
      span.remove();
    }
  });
}

/* =========================================================
   STORAGE & DATA MODEL
   ========================================================= */

function uid() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
}

function xpNeeded(level) {
  return Math.max(1, Math.floor(level)) * 9;
}

function totalExpFor(level, exp) {
  const safeLevel = Math.max(1, Math.floor(level));
  return 9 * ((safeLevel - 1) * safeLevel) / 2 + Math.max(0, Math.floor(exp));
}

function expToReachLevel(level, exp, levels) {
  const steps = Math.max(1, Math.min(99, Math.floor(Number(levels) || 1)));
  let currentLevel = Math.max(1, Math.floor(level));
  let currentExp = Math.max(0, Math.floor(exp));
  let total = 0;

  for (let i = 0; i < steps; i += 1) {
    total += Math.max(0, xpNeeded(currentLevel) - currentExp);
    currentExp = 0;
    currentLevel += 1;
  }

  return total;
}

function simulateExp(level, exp, amount) {
  let nextLevel = Math.max(1, Math.floor(level));
  let nextExp = Math.max(0, Math.floor(exp)) + Math.max(0, Math.floor(amount));
  let gained = 0;
  let guard = 0;

  while (nextExp >= xpNeeded(nextLevel) && guard < 100000) {
    nextExp -= xpNeeded(nextLevel);
    nextLevel += 1;
    gained += 1;
    guard += 1;
  }

  return {
    level: nextLevel,
    exp: nextExp,
    gained,
    need: xpNeeded(nextLevel)
  };
}

function overallFromExp(totalExp) {
  let level = 1;
  let exp = Math.max(0, Math.floor(totalExp));
  let guard = 0;

  while (exp >= xpNeeded(level) && guard < 100000) {
    exp -= xpNeeded(level);
    level += 1;
    guard += 1;
  }

  return {
    level,
    exp,
    need: xpNeeded(level)
  };
}

function titleForLevel(level) {
  const safeLevel = Math.max(1, Math.floor(Number(level) || 1));

  for (let index = TITLE_LADDER.length - 1; index >= 0; index -= 1) {
    if (safeLevel >= TITLE_LADDER[index].level) return TITLE_LADDER[index];
  }

  return TITLE_LADDER[0];
}

function nextTitleForLevel(level) {
  const safeLevel = Math.max(1, Math.floor(Number(level) || 1));
  return TITLE_LADDER.find((title) => title.level > safeLevel) || null;
}

function rankTitle(level) {
  return titleForLevel(level).name;
}

function clampInt(value, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, Math.floor(number)));
}

function normalizeSkill(item) {
  if (!item || typeof item !== 'object' || typeof item.name !== 'string') return null;

  const name = item.name.trim().replace(/\s+/g, ' ').slice(0, 32);
  if (!name) return null;

  let level = clampInt(item.level, 1, 100000);
  let exp = clampInt(item.exp, 0, Number.MAX_SAFE_INTEGER);
  let guard = 0;

  while (exp >= xpNeeded(level) && guard < 100000) {
    exp -= xpNeeded(level);
    level += 1;
    guard += 1;
  }

  return {
    id: typeof item.id === 'string' && item.id ? item.id.slice(0, 100) : uid(),
    name,
    icon: ICONS[item.icon] ? item.icon : 'target',
    category: CATEGORIES.includes(item.category) ? item.category : 'Lainnya',
    color: COLORS[item.color] ? item.color : 'lime',
    level,
    exp,
    totalExp: totalExpFor(level, exp),
    createdAt: Number.isFinite(Number(item.createdAt)) ? Number(item.createdAt) : Date.now(),
    updatedAt: Number.isFinite(Number(item.updatedAt)) ? Number(item.updatedAt) : Date.now()
  };
}

function normalizeState(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.skills)) return null;

  const skills = [];
  const usedIds = new Set();

  raw.skills.forEach((item) => {
    const skill = normalizeSkill(item);
    if (!skill) return;
    if (usedIds.has(skill.id)) skill.id = uid();
    usedIds.add(skill.id);
    skills.push(skill);
  });

  const validIds = new Set(skills.map((skill) => skill.id));
  const history = [];

  if (Array.isArray(raw.history)) {
    raw.history.forEach((item) => {
      if (!item || typeof item !== 'object') return;
      if (!validIds.has(item.skillId)) return;

      const skill = skills.find((entry) => entry.id === item.skillId);
      if (!skill) return;

      history.push({
        id: typeof item.id === 'string' && item.id ? item.id : uid(),
        type: item.type === 'created' ? 'created' : 'exp',
        skillId: skill.id,
        skillName: skill.name,
        icon: ICONS[item.icon] ? item.icon : skill.icon,
        color: COLORS[item.color] ? item.color : skill.color,
        amount: clampInt(item.amount, 0, 1000000),
        levelsGained: clampInt(item.levelsGained, 0, 1000),
        fromLevel: clampInt(item.fromLevel, 1, 100000),
        toLevel: clampInt(item.toLevel, 1, 100000),
        at: Number.isFinite(Number(item.at)) ? Number(item.at) : Date.now(),
        source: item.source === 'ai' ? 'ai' : 'manual',
        note: typeof item.note === 'string' ? item.note.trim().slice(0, 160) : ''
      });
    });
  }

  history.sort((a, b) => b.at - a.at);

  return {
    skills,
    history: history.slice(0, MAX_HISTORY),
    createdAt: Number.isFinite(Number(raw.createdAt)) ? Number(raw.createdAt) : Date.now(),
    updatedAt: Number.isFinite(Number(raw.updatedAt)) ? Number(raw.updatedAt) : Date.now()
  };
}

function loadState() {
  let raw = null;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    state.storageOK = false;
  }

  if (raw !== null) {
    try {
      const parsed = JSON.parse(raw);
      const normalized = normalizeState(parsed);
      if (normalized) {
        state.skills = normalized.skills;
        state.history = normalized.history;
        state.createdAt = normalized.createdAt;
        state.updatedAt = normalized.updatedAt;
        return;
      }
      boot.recovered = true;
    } catch (error) {
      boot.recovered = true;
    }
  }

  const seeded = createSeedState();
  state.skills = seeded.skills;
  state.history = seeded.history;
  state.createdAt = seeded.createdAt;
  state.updatedAt = seeded.updatedAt;
  boot.seeded = true;
}

function createSeedState() {
  const now = Date.now();

  const definitions = [
    {
      name: 'Membaca Buku',
      icon: 'book',
      category: 'Kognitif',
      color: 'cyan',
      level: 4,
      exp: 16,
      updatedAt: now - 2.3 * 60 * 60 * 1000,
      createdAt: now - 34 * DAY
    },
    {
      name: 'Olahraga Rutin',
      icon: 'dumbbell',
      category: 'Fisik',
      color: 'lime',
      level: 3,
      exp: 21,
      updatedAt: now - 26 * 60 * 60 * 1000,
      createdAt: now - 21 * DAY
    },
    {
      name: 'Menulis Diary',
      icon: 'pen',
      category: 'Kreativitas',
      color: 'violet',
      level: 2,
      exp: 10,
      updatedAt: now - 50 * 60 * 60 * 1000,
      createdAt: now - 12 * DAY
    },
    {
      name: 'Bahasa Jepang',
      icon: 'languages',
      category: 'Karier',
      color: 'amber',
      level: 1,
      exp: 5,
      updatedAt: now - 3 * 60 * 60 * 1000,
      createdAt: now - 8 * DAY
    }
  ];

  const skills = definitions.map((item) => ({
    id: uid(),
    name: item.name,
    icon: item.icon,
    category: item.category,
    color: item.color,
    level: item.level,
    exp: item.exp,
    totalExp: totalExpFor(item.level, item.exp),
    createdAt: item.createdAt,
    updatedAt: item.updatedAt
  }));

  const reading = skills[0];
  const sport = skills[1];
  const writing = skills[2];
  const japanese = skills[3];

  const history = [
    {
      id: uid(),
      type: 'exp',
      skillId: japanese.id,
      skillName: japanese.name,
      icon: japanese.icon,
      color: japanese.color,
      amount: 5,
      levelsGained: 0,
      fromLevel: 1,
      toLevel: 1,
      at: now - 3 * 60 * 60 * 1000
    },
    {
      id: uid(),
      type: 'exp',
      skillId: reading.id,
      skillName: reading.name,
      icon: reading.icon,
      color: reading.color,
      amount: 16,
      levelsGained: 1,
      fromLevel: 3,
      toLevel: 4,
      at: now - 2.3 * 60 * 60 * 1000
    },
    {
      id: uid(),
      type: 'exp',
      skillId: writing.id,
      skillName: writing.name,
      icon: writing.icon,
      color: writing.color,
      amount: 10,
      levelsGained: 1,
      fromLevel: 1,
      toLevel: 2,
      at: now - 50 * 60 * 60 * 1000
    },
    {
      id: uid(),
      type: 'exp',
      skillId: sport.id,
      skillName: sport.name,
      icon: sport.icon,
      color: sport.color,
      amount: 18,
      levelsGained: 1,
      fromLevel: 2,
      toLevel: 3,
      at: now - 26 * 60 * 60 * 1000
    },
    {
      id: uid(),
      type: 'created',
      skillId: japanese.id,
      skillName: japanese.name,
      icon: japanese.icon,
      color: japanese.color,
      amount: 0,
      levelsGained: 0,
      fromLevel: 1,
      toLevel: 1,
      at: now - 8 * DAY
    }
  ];

  history.sort((a, b) => b.at - a.at);

  return {
    skills,
    history,
    createdAt: now - 34 * DAY,
    updatedAt: now
  };
}

function saveState(options = {}) {
  state.updatedAt = Date.now();

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1,
      skills: state.skills,
      history: state.history,
      createdAt: state.createdAt,
      updatedAt: state.updatedAt
    }));
    state.storageOK = true;
    updateSaveChip('saved', options.initial);
    return true;
  } catch (error) {
    state.storageOK = false;
    updateSaveChip('error');
    if (!state.storageWarned && !options.initial) {
      state.storageWarned = true;
      showToast('Gagal menyimpan data', 'localStorage tidak bisa diakses pada browser ini.', 'error');
    }
    return false;
  }
}

/* =========================================================
   HELPERS
   ========================================================= */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return entities[character];
  });
}

function formatNumber(value) {
  return numberFormatter.format(Math.max(0, Math.floor(Number(value) || 0)));
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function iconMarkup(name, className = 'icon') {
  const safeName = AVAILABLE_ICONS.has(name) ? name : 'target';
  return `<svg class="${className}" aria-hidden="true"><use href="#i-${safeName}"></use></svg>`;
}

function colorStyle(colorId) {
  const color = COLORS[colorId] || COLORS.lime;
  return `--accent:${color.hex};--accent-soft:${color.soft};--accent-border:${color.border};`;
}

function colorValue(colorId) {
  return (COLORS[colorId] || COLORS.lime).hex;
}

function getSkill(id) {
  return state.skills.find((skill) => skill.id === id) || null;
}

function getVisibleSkills() {
  const term = ui.search.trim().toLowerCase();
  let list = state.skills.slice();

  if (term) {
    list = list.filter((skill) => {
      return skill.name.toLowerCase().includes(term) ||
        skill.category.toLowerCase().includes(term) ||
        L10N.t(skill.category).toLowerCase().includes(term);
    });
  }

  if (ui.sort === 'level') {
    list.sort((a, b) => b.level - a.level || b.exp - a.exp);
  } else if (ui.sort === 'progress') {
    list.sort((a, b) => (b.exp / xpNeeded(b.level)) - (a.exp / xpNeeded(a.level)));
  } else if (ui.sort === 'name') {
    list.sort((a, b) => a.name.localeCompare(b.name, L10N.locale()));
  } else {
    list.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  return list;
}

function relativeTime(timestamp) {
  const value = Number(timestamp);
  if (!Number.isFinite(value)) return 'baru saja';

  const diff = Math.max(0, Date.now() - value);
  const minutes = Math.floor(diff / 60000);

  if (minutes < 1) return 'baru saja';
  if (minutes < 60) return `${minutes} mnt lalu`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;
  if (days < 30) return `${Math.floor(days / 7)} mgg lalu`;

  return new Intl.DateTimeFormat(L10N.locale(), {
    day: 'numeric',
    month: 'short'
  }).format(new Date(value));
}

function trimHistory() {
  state.history.sort((a, b) => b.at - a.at);
  state.history = state.history.slice(0, MAX_HISTORY);
}

function setDateAndGreeting() {
  const now = new Date();
  const dateLabel = new Intl.DateTimeFormat(L10N.locale(), {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  }).format(now).replace(/\./g, '');

  if (el.currentDate) el.currentDate.textContent = dateLabel;

  const hour = now.getHours();
  let greeting = 'Selamat malam';
  if (hour >= 4 && hour < 11) greeting = 'Selamat pagi';
  else if (hour >= 11 && hour < 15) greeting = 'Selamat siang';
  else if (hour >= 15 && hour < 19) greeting = 'Selamat sore';

  if (el.greetingText) {
    el.greetingText.textContent = `${greeting.toUpperCase()}, ADVENTURER`;
  }
}

/* =========================================================
   DOM CACHE & PICKERS
   ========================================================= */

function cacheDom() {
  el.currentDate = document.getElementById('currentDate');
  el.greetingText = document.getElementById('greetingText');
  el.saveChip = document.getElementById('saveChip');
  el.saveText = document.getElementById('saveText');
  el.langSwitch = document.getElementById('langSwitch');

  el.navSkillCount = document.getElementById('navSkillCount');
  el.navQuestCount = document.getElementById('navQuestCount');

  el.overallLevel = document.getElementById('overallLevel');
  el.overallRank = document.getElementById('overallRank');
  el.rankProgress = document.getElementById('rankProgress');
  el.overallExpText = document.getElementById('overallExpText');
  el.overallPercent = document.getElementById('overallPercent');
  el.overallBar = document.getElementById('overallBar');
  el.nextTitleName = document.getElementById('nextTitleName');
  el.nextTitleLevel = document.getElementById('nextTitleLevel');

  el.statSkills = document.getElementById('statSkills');
  el.statSkillsHint = document.getElementById('statSkillsHint');
  el.statExp = document.getElementById('statExp');
  el.statHighest = document.getElementById('statHighest');
  el.statHighestHint = document.getElementById('statHighestHint');
  el.statAverage = document.getElementById('statAverage');
  el.statAverageBar = document.getElementById('statAverageBar');

  el.skillsGrid = document.getElementById('skillsGrid');
  el.emptyState = document.getElementById('emptyState');
  el.noResults = document.getElementById('noResults');
  el.skillsResultText = document.getElementById('skillsResultText');
  el.skillSearch = document.getElementById('skillSearch');
  el.sortSelect = document.getElementById('sortSelect');

  el.focusContent = document.getElementById('focusContent');
  el.activityList = document.getElementById('activityList');

  el.skillDialog = document.getElementById('skillDialog');
  el.skillForm = document.getElementById('skillForm');
  el.skillDialogTitle = document.getElementById('skillDialogTitle');
  el.skillDialogSub = document.getElementById('skillDialogSub');
  el.skillName = document.getElementById('skillName');
  el.skillCategory = document.getElementById('skillCategory');
  el.nameError = document.getElementById('nameError');
  el.nameCount = document.getElementById('nameCount');
  el.iconPicker = document.getElementById('iconPicker');
  el.colorPicker = document.getElementById('colorPicker');
  el.skillFormNote = document.getElementById('skillFormNote');
  el.skillSubmit = document.getElementById('skillSubmit');

  el.expDialog = document.getElementById('expDialog');
  el.expForm = document.getElementById('expForm');
  el.expSkillSummary = document.getElementById('expSkillSummary');
  el.expSkillIcon = document.getElementById('expSkillIcon');
  el.expSkillName = document.getElementById('expSkillName');
  el.expSkillLevel = document.getElementById('expSkillLevel');
  el.expSkillExp = document.getElementById('expSkillExp');
  el.expSkillBar = document.getElementById('expSkillBar');
  el.expNeedText = document.getElementById('expNeedText');
  el.expQuick = document.getElementById('expQuick');
  el.expAmount = document.getElementById('expAmount');
  el.expError = document.getElementById('expError');
  el.expPreview = document.getElementById('expPreview');
  el.expSubmit = document.getElementById('expSubmit');

  el.confirmDialog = document.getElementById('confirmDialog');
  el.confirmIcon = document.getElementById('confirmIcon');
  el.confirmTitle = document.getElementById('confirmTitle');
  el.confirmMessage = document.getElementById('confirmMessage');
  el.confirmAction = document.getElementById('confirmAction');

  el.levelUpDialog = document.getElementById('levelUpDialog');
  el.levelUpIcon = document.getElementById('levelUpIcon');
  el.levelUpSkill = document.getElementById('levelUpSkill');
  el.levelUpFrom = document.getElementById('levelUpFrom');
  el.levelUpTo = document.getElementById('levelUpTo');
  el.levelUpExtra = document.getElementById('levelUpExtra');
  el.levelUpTitleWrap = document.getElementById('levelUpTitleWrap');
  el.levelUpTitleName = document.getElementById('levelUpTitleName');
  el.levelUpTitleNote = document.getElementById('levelUpTitleNote');
  el.levelUpClose = document.getElementById('levelUpClose');
  el.confetti = document.getElementById('confetti');

  el.toastStack = document.getElementById('toastStack');

  el.dataSkillCount = document.getElementById('dataSkillCount');
  el.dataTotalExp = document.getElementById('dataTotalExp');
  el.dataHistoryCount = document.getElementById('dataHistoryCount');
  el.dataUpdatedAt = document.getElementById('dataUpdatedAt');
  el.dataBackupInfo = document.getElementById('dataBackupInfo');
  el.restoreBackupBtn = document.getElementById('restoreBackupBtn');
  el.importFileInput = document.getElementById('importFileInput');
  el.importDialog = document.getElementById('importDialog');
  el.importFileName = document.getElementById('importFileName');
  el.importFileMeta = document.getElementById('importFileMeta');
  el.importSub = document.getElementById('importSub');
  el.importSummary = document.getElementById('importSummary');
  el.importList = document.getElementById('importList');
  el.importWarning = document.getElementById('importWarning');
  el.importConfirm = document.getElementById('importConfirm');

  el.chartSkill = document.getElementById('chartSkill');
  el.chartRange = document.getElementById('chartRange');
  el.chartSummary = document.getElementById('chartSummary');
  el.chartStage = document.getElementById('chartStage');

  el.calendarPrev = document.getElementById('calendarPrev');
  el.calendarNext = document.getElementById('calendarNext');
  el.calendarToday = document.getElementById('calendarToday');
  el.calendarMonthLabel = document.getElementById('calendarMonthLabel');
  el.calendarSummary = document.getElementById('calendarSummary');
  el.calendarWeekdays = document.getElementById('calendarWeekdays');
  el.calendarGrid = document.getElementById('calendarGrid');
  el.calendarDetail = document.getElementById('calendarDetail');

  el.aiTrigger = document.getElementById('aiTrigger');
  el.aiDrawer = document.getElementById('aiDrawer');
  el.aiScrim = document.getElementById('aiScrim');
  el.aiCloseBtn = document.getElementById('aiCloseBtn');
  el.aiSettingsBtn = document.getElementById('aiSettingsBtn');
  el.aiClearBtn = document.getElementById('aiClearBtn');
  el.aiStatus = document.getElementById('aiStatus');
  el.aiMessages = document.getElementById('aiMessages');
  el.aiForm = document.getElementById('aiForm');
  el.aiInput = document.getElementById('aiInput');
  el.aiSend = document.getElementById('aiSend');
  el.aiSettingsDialog = document.getElementById('aiSettingsDialog');
  el.aiSettingsForm = document.getElementById('aiSettingsForm');
  el.aiApiKey = document.getElementById('aiApiKey');
  el.aiKeyStatus = document.getElementById('aiKeyStatus');
  el.aiKeyToggle = document.getElementById('aiKeyToggle');
  el.aiModel = document.getElementById('aiModel');
  el.aiModelFetch = document.getElementById('aiModelFetch');
  el.aiModelList = document.getElementById('aiModelList');
  el.aiRubric = document.getElementById('aiRubric');
  el.aiKeyDelete = document.getElementById('aiKeyDelete');
  el.aiAppShell = document.querySelector('.app-shell');
  if (el.aiDrawer) el.aiDrawer.inert = true;
}

function buildPickers() {
  el.iconPicker.innerHTML = Object.entries(ICONS).map(([name, label]) => {
    return `<button class="icon-choice" type="button" data-icon="${name}" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}" aria-pressed="false">${iconMarkup(name)}</button>`;
  }).join('');

  el.colorPicker.innerHTML = Object.entries(COLORS).map(([name, color]) => {
    return `<button class="color-choice" type="button" data-color="${name}" style="--choice:${color.hex}" title="${name}" aria-label="Warna ${name}" aria-pressed="false"></button>`;
  }).join('');

  el.iconPicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-icon]');
    if (!button) return;
    ui.selectedIcon = button.dataset.icon;
    syncIconPicker();
  });

  el.colorPicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-color]');
    if (!button) return;
    ui.selectedColor = button.dataset.color;
    syncColorPicker();
  });
}

function syncIconPicker() {
  el.iconPicker.querySelectorAll('[data-icon]').forEach((button) => {
    const selected = button.dataset.icon === ui.selectedIcon;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function syncColorPicker() {
  el.colorPicker.querySelectorAll('[data-color]').forEach((button) => {
    const selected = button.dataset.color === ui.selectedColor;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

/* =========================================================
   RENDER
   ========================================================= */

function renderAll() {
  renderHero();
  renderStats();
  renderSkills();
  renderFocus();
  renderActivity();
  renderNavCounts();
  renderDataPanel();
  renderStatistics();
  renderCalendar();
  renderAiChat();
  renderAiStatus();
}

function renderHero() {
  const totalExp = state.skills.reduce((sum, skill) => sum + skill.totalExp, 0);
  const overall = overallFromExp(totalExp);
  const percent = overall.need > 0 ? Math.round((overall.exp / overall.need) * 100) : 0;
  const title = titleForLevel(overall.level);
  const nextTitle = nextTitleForLevel(overall.level);

  el.overallLevel.textContent = pad2(overall.level);
  el.overallRank.textContent = title.name;
  el.overallRank.title = title.note;
  el.overallExpText.textContent = `${formatNumber(overall.exp)} / ${formatNumber(overall.need)} EXP`;
  el.overallPercent.textContent = `${percent}%`;
  el.overallBar.style.width = `${percent}%`;
  el.rankProgress.style.strokeDashoffset = String(100 - percent);

  if (el.nextTitleName && el.nextTitleLevel) {
    el.nextTitleName.textContent = nextTitle ? nextTitle.name : 'Max Title';
    el.nextTitleLevel.textContent = nextTitle ? `LVL ${nextTitle.level}` : '—';
  }
}

function renderStats() {
  const count = state.skills.length;
  const totalExp = state.skills.reduce((sum, skill) => sum + skill.totalExp, 0);
  const highest = state.skills.reduce((best, skill) => {
    if (!best) return skill;
    if (skill.level > best.level) return skill;
    if (skill.level === best.level && skill.exp > best.exp) return skill;
    return best;
  }, null);
  const average = count
    ? state.skills.reduce((sum, skill) => sum + (skill.exp / xpNeeded(skill.level)), 0) / count
    : 0;
  const averagePercent = Math.round(average * 100);
  const latest = state.skills.reduce((best, skill) => {
    if (!best || skill.updatedAt > best.updatedAt) return skill;
    return best;
  }, null);

  el.statSkills.textContent = pad2(count);
  el.statSkillsHint.textContent = latest
    ? `Terakhir aktif ${relativeTime(latest.updatedAt)}`
    : 'Mulai quest pertamamu';
  el.statExp.textContent = formatNumber(totalExp);
  el.statHighest.textContent = highest ? `LVL ${highest.level}` : '—';
  el.statHighestHint.textContent = highest ? highest.name : 'Belum ada data';
  el.statAverage.textContent = `${averagePercent}%`;
  el.statAverageBar.style.width = `${averagePercent}%`;
}

function renderSkills() {
  const visible = getVisibleSkills();
  const total = state.skills.length;
  const hasSearch = ui.search.trim().length > 0;

  el.skillsGrid.innerHTML = visible.map((skill, index) => renderSkillCard(skill, index)).join('');
  el.skillsGrid.hidden = visible.length === 0;

  el.emptyState.hidden = total > 0;
  el.noResults.hidden = !(total > 0 && visible.length === 0);

  if (total === 0) {
    el.skillsResultText.textContent = '0 skill';
  } else if (hasSearch) {
    el.skillsResultText.textContent = `${visible.length} dari ${total} skill`;
  } else {
    el.skillsResultText.textContent = `${total} skill · ${SORT_LABELS[ui.sort]}`;
  }

  if (ui.highlightId) {
    const highlightId = ui.highlightId;
    ui.highlightId = null;
    window.requestAnimationFrame(() => {
      const card = Array.from(el.skillsGrid.querySelectorAll('.skill-card'))
        .find((node) => node.dataset.skillId === highlightId);
      if (!card) return;
      card.classList.add('just-added');
      window.setTimeout(() => card.classList.remove('just-added'), 1500);
    });
  }
}

function renderSkillCard(skill, index) {
  const need = xpNeeded(skill.level);
  const remaining = Math.max(0, need - skill.exp);
  const percentage = Math.min(100, Math.max(0, (skill.exp / need) * 100));
  const delay = Math.min(index * 55, 275);
  const safeName = escapeHtml(skill.name);
  const safeId = escapeHtml(skill.id);

  return `
    <article class="skill-card" data-skill-id="${safeId}" style="${colorStyle(skill.color)}--delay:${delay}ms">
      <div class="skill-card-top">
        <div class="skill-icon">${iconMarkup(skill.icon)}</div>
        <div class="skill-heading">
          <span class="skill-category">${escapeHtml(skill.category)}</span>
          <h3 class="skill-title" title="${safeName}" data-user-text>${safeName}</h3>
          <span class="skill-updated">${iconMarkup('clock')} Diperbarui ${relativeTime(skill.updatedAt)}</span>
        </div>
        <div class="card-actions">
          <span class="level-pill">LVL <strong>${skill.level}</strong></span>
          <div class="card-menu-wrap">
            <button class="icon-btn card-menu-btn" type="button" data-action="toggle-menu" aria-haspopup="menu" aria-expanded="false" aria-label="Opsi untuk ${safeName}">
              ${iconMarkup('more')}
            </button>
            <div class="card-menu" role="menu" aria-label="Opsi ${safeName}" hidden>
              <button type="button" role="menuitem" data-action="edit-skill">
                ${iconMarkup('pencil')} Edit Skill
              </button>
              <button class="is-danger" type="button" role="menuitem" data-action="delete-skill">
                ${iconMarkup('trash')} Hapus Skill
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="skill-progress-block">
        <div class="skill-progress-label">
          <span>PROGRESS EXP</span>
          <span><strong>${formatNumber(skill.exp)}</strong> / ${formatNumber(need)}</span>
        </div>
        <div class="progress-track">
          <span class="progress-fill" style="width:${percentage.toFixed(2)}%"></span>
        </div>
      </div>

      <div class="skill-card-foot">
        <div class="to-next">
          <strong>${remaining === 0 ? 'Siap naik level' : `${formatNumber(remaining)} EXP lagi`}</strong>
          <span>menuju Level ${skill.level + 1}</span>
        </div>
        <button class="card-add" type="button" data-action="add-exp" data-id="${safeId}" aria-label="Tambah EXP untuk ${safeName}">
          ${iconMarkup('plus')} Tambah EXP
        </button>
      </div>
    </article>
  `;
}

function renderFocus() {
  if (state.skills.length === 0) {
    el.focusContent.innerHTML = `
      <div class="focus-empty">
        Belum ada target. Tambahkan skill pertamamu untuk melihat progres terdekat di sini.
      </div>
    `;
    return;
  }

  const skill = state.skills.slice().sort((a, b) => {
    return (b.exp / xpNeeded(b.level)) - (a.exp / xpNeeded(a.level)) || b.level - a.level;
  })[0];
  const need = xpNeeded(skill.level);
  const remaining = Math.max(0, need - skill.exp);
  const percentage = Math.min(100, Math.max(0, (skill.exp / need) * 100));
  const safeName = escapeHtml(skill.name);

  el.focusContent.innerHTML = `
    <div class="focus-skill" style="${colorStyle(skill.color)}">
      <div class="skill-icon small">${iconMarkup(skill.icon)}</div>
      <div class="focus-copy">
        <span class="focus-category">${escapeHtml(skill.category)}</span>
        <h3 class="focus-name" title="${safeName}" data-user-text>${safeName}</h3>
        <span class="focus-level">LEVEL ${skill.level}</span>
      </div>
      <span class="focus-percent">${Math.round(percentage)}%</span>
    </div>
    <div class="focus-progress-row">
      <span>EXP SAAT INI</span>
      <span>${formatNumber(skill.exp)} / ${formatNumber(need)}</span>
    </div>
    <div class="focus-track"><span style="width:${percentage.toFixed(2)}%"></span></div>
    <p class="focus-hint">
      ${remaining === 0 ? 'Ambang level sudah penuh.' : `${formatNumber(remaining)} EXP lagi menuju`} <strong>LVL ${skill.level + 1}</strong>
    </p>
    <button class="btn btn-ghost focus-button" type="button" data-action="add-exp" data-id="${escapeHtml(skill.id)}">
      ${iconMarkup('plus')} Catat EXP
    </button>
  `;
}

function renderActivity() {
  if (state.history.length === 0) {
    el.activityList.innerHTML = `
      <div class="activity-empty">
        Quest log masih kosong. EXP pertama akan muncul di sini.
      </div>
    `;
    return;
  }

  el.activityList.innerHTML = state.history.slice(0, 6).map((entry) => {
    const isCreated = entry.type === 'created';
    const sourceTag = entry.source === 'ai' ? '<b class="activity-ai">AI</b>' : '';
    const subtitle = `${relativeTime(entry.at)}${entry.levelsGained > 0 ? `<b class="activity-level">LEVEL +${entry.levelsGained}</b>` : ''}${sourceTag}`;

    return `
      <div class="activity-item" style="${colorStyle(entry.color)}">
        <span class="activity-icon">${iconMarkup(entry.icon)}</span>
        <span class="activity-copy">
          <strong title="${escapeHtml(entry.note || entry.skillName)}" data-user-text>${escapeHtml(entry.skillName)}</strong>
          <span>${isCreated ? 'Skill baru' : 'EXP tercatat'} · ${subtitle}</span>
        </span>
        <span class="activity-amount ${isCreated ? 'is-new' : ''}" title="${isCreated ? 'Skill baru' : `${formatNumber(entry.amount)} EXP`}">
          ${isCreated ? 'NEW' : `+${formatNumber(entry.amount)}`}
        </span>
      </div>
    `;
  }).join('');
}

function renderNavCounts() {
  el.navSkillCount.textContent = pad2(state.skills.length);
  el.navQuestCount.textContent = pad2(state.history.length);
}

/* =========================================================
   DATA VAULT — EXPORT, IMPORT & AUTO BACKUP
   ========================================================= */

function currentSnapshot() {
  return {
    version: 1,
    skills: state.skills,
    history: state.history,
    createdAt: state.createdAt,
    updatedAt: state.updatedAt
  };
}

function totalStateExp(source) {
  return source.skills.reduce((sum, skill) => sum + totalExpFor(skill.level, skill.exp), 0);
}

function formatDateTime(timestamp) {
  const value = Number(timestamp);
  if (!Number.isFinite(value) || value <= 0) return '—';

  return new Intl.DateTimeFormat(L10N.locale(), {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value));
}

function fileStamp() {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}

function exportData() {
  const payload = {
    app: 'LevelUp',
    kind: 'levelup-backup',
    version: APP_VERSION,
    storageKey: STORAGE_KEY,
    exportedAt: new Date().toISOString(),
    summary: {
      skills: state.skills.length,
      totalExp: totalStateExp(state),
      history: state.history.length
    },
    data: currentSnapshot()
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `levelup-backup-${fileStamp()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);

  showToast(
    'Export selesai',
    `${formatNumber(state.skills.length)} skill dan ${formatNumber(state.history.length)} riwayat tersimpan di file JSON.`
  );
}

function parseImportText(text) {
  let parsed;

  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new Error('File bukan JSON yang valid.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Isi file tidak dikenali sebagai data LevelUp.');
  }

  const source = parsed.data && typeof parsed.data === 'object' && Array.isArray(parsed.data.skills)
    ? parsed.data
    : parsed;

  if (!Array.isArray(source.skills)) {
    throw new Error('File tidak berisi daftar skill LevelUp.');
  }

  if (!source.skills.length) {
    throw new Error('File tidak berisi skill apa pun.');
  }

  const normalized = normalizeState(source);
  if (!normalized || !normalized.skills.length) {
    throw new Error('Tidak ada skill valid di dalam file.');
  }

  const version = parsed.version;

  return {
    state: normalized,
    meta: {
      app: typeof parsed.app === 'string' ? parsed.app : null,
      version: typeof version === 'string' || typeof version === 'number' ? String(version) : null,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null
    }
  };
}

async function handleImportFile() {
  const file = el.importFileInput.files && el.importFileInput.files[0];
  el.importFileInput.value = '';
  if (!file) return;

  if (file.size > MAX_IMPORT_BYTES) {
    showToast('File terlalu besar', 'Ukuran maksimal file import adalah 8 MB.', 'error');
    return;
  }

  try {
    const text = await file.text();
    const result = parseImportText(text);
    openImportPreview(result, file);
  } catch (error) {
    showToast('Import gagal', error && error.message ? error.message : 'File tidak bisa dibaca.', 'error');
  }
}

function findDuplicateSkill(skill, list = state.skills) {
  const name = skill.name.toLowerCase();
  return list.find((entry) => entry.id === skill.id || entry.name.toLowerCase() === name) || null;
}

function openImportPreview(result, file) {
  ui.pendingImport = result;
  const incoming = result.state;

  el.importFileName.textContent = file.name;

  const metaBits = [`${(file.size / 1024).toFixed(1)} KB`];
  if (result.meta.version) metaBits.push(`v${result.meta.version}`);
  if (result.meta.exportedAt) {
    const exported = new Date(result.meta.exportedAt);
    if (!Number.isNaN(exported.getTime())) metaBits.push(`dibuat ${formatDateTime(exported.getTime())}`);
  }
  el.importFileMeta.textContent = metaBits.join(' · ');

  el.importSummary.innerHTML = `
    <div><span>Skill di file</span><strong>${formatNumber(incoming.skills.length)}</strong></div>
    <div><span>Total EXP</span><strong>${formatNumber(totalStateExp(incoming))}</strong></div>
    <div><span>Riwayat</span><strong>${formatNumber(incoming.history.length)}</strong></div>
  `;

  const ordered = incoming.skills
    .slice()
    .sort((a, b) => totalExpFor(b.level, b.exp) - totalExpFor(a.level, a.exp));

  const shown = ordered.slice(0, 40);
  el.importList.innerHTML = shown.map((skill) => {
    const duplicate = findDuplicateSkill(skill);
    return `
      <div class="import-item">
        <span class="import-item-icon" style="${colorStyle(skill.color)}">${iconMarkup(skill.icon)}</span>
        <div class="import-item-copy">
          <strong data-user-text>${escapeHtml(skill.name)}</strong>
          <span>LVL ${skill.level} · ${formatNumber(skill.exp)}/${formatNumber(xpNeeded(skill.level))} EXP · ${escapeHtml(skill.category)}</span>
        </div>
        <span class="import-badge ${duplicate ? 'is-dupe' : 'is-new'}">${duplicate ? 'Ada' : 'Baru'}</span>
      </div>
    `;
  }).join('');

  if (ordered.length > shown.length) {
    el.importList.insertAdjacentHTML(
      'beforeend',
      `<p class="import-more">+${formatNumber(ordered.length - shown.length)} skill lain di file ini.</p>`
    );
  }

  el.importSub.textContent = `${formatNumber(incoming.skills.length)} skill siap diperiksa sebelum diterapkan.`;
  el.importDialog.querySelectorAll('input[name="importMode"]').forEach((input) => {
    input.checked = input.value === 'merge';
  });
  setImportMode('merge');
  openDialog(el.importDialog);
}

function importModeValue() {
  const checked = el.importDialog.querySelector('input[name="importMode"]:checked');
  return checked ? checked.value : 'merge';
}

function setImportMode(mode) {
  const isReplace = mode === 'replace';

  el.importConfirm.querySelector('span').textContent = isReplace ? 'Ganti Semua Data' : 'Gabungkan Data';
  el.importConfirm.classList.toggle('btn-danger', isReplace);
  el.importConfirm.classList.toggle('btn-primary', !isReplace);
  el.importWarning.classList.toggle('is-danger', isReplace);

  el.importWarning.innerHTML = isReplace
    ? `<svg class="icon" aria-hidden="true"><use href="#i-info"></use></svg>
       <p><strong>Ganti Semua</strong> akan menimpa ${formatNumber(state.skills.length)} skill yang ada sekarang. Backup otomatis tetap dibuat dan bisa dipulihkan lewat tombol <strong>Pulihkan Backup</strong>.</p>`
    : `<svg class="icon" aria-hidden="true"><use href="#i-info"></use></svg>
       <p>Data saat ini akan dibackup otomatis sebelum import. EXP tidak dijumlahkan; progres tertinggi yang dipakai untuk skill yang sama.</p>`;
}

function mergeImportedState(incoming) {
  const skills = state.skills.map((skill) => ({ ...skill }));
  let added = 0;
  let updated = 0;
  let kept = 0;

  incoming.skills.forEach((source) => {
    const index = skills.findIndex((skill) => {
      return skill.id === source.id || skill.name.toLowerCase() === source.name.toLowerCase();
    });

    if (index === -1) {
      skills.push({ ...source });
      added += 1;
      return;
    }

    const existing = skills[index];

    if (totalExpFor(source.level, source.exp) > totalExpFor(existing.level, existing.exp)) {
      skills[index] = {
        ...source,
        id: existing.id,
        createdAt: Math.min(existing.createdAt, source.createdAt)
      };
      updated += 1;
    } else {
      kept += 1;
    }
  });

  const seen = new Set();
  const history = [];

  [...state.history, ...incoming.history].forEach((entry) => {
    if (!entry || !entry.id || seen.has(entry.id)) return;
    seen.add(entry.id);
    history.push(entry);
  });

  state.skills = skills;
  state.history = history.sort((a, b) => b.at - a.at).slice(0, MAX_HISTORY);

  return { added, updated, kept };
}

function applyImport() {
  const pending = ui.pendingImport;
  if (!pending) return;

  const mode = importModeValue();
  const backupOK = writeAutoBackup(mode === 'replace' ? 'sebelum ganti semua' : 'sebelum gabung');
  let result;

  if (mode === 'replace') {
    state.skills = pending.state.skills.map((skill) => ({ ...skill }));
    state.history = pending.state.history.slice(0, MAX_HISTORY);
    state.createdAt = pending.state.createdAt;
    result = { added: state.skills.length, updated: 0, kept: 0 };
  } else {
    result = mergeImportedState(pending.state);
  }

  state.updatedAt = Date.now();
  ui.pendingImport = null;
  saveState();
  closeDialog(el.importDialog);
  renderAll();

  const backupNote = backupOK ? ' Backup sebelumnya tersedia.' : '';

  if (mode === 'replace') {
    showToast('Data diganti', `${formatNumber(result.added)} skill dari file sekarang aktif.${backupNote}`);
  } else {
    showToast(
      'Data digabungkan',
      `${formatNumber(result.added)} skill baru, ${formatNumber(result.updated)} diperbarui, ${formatNumber(result.kept)} tetap.${backupNote}`
    );
  }
}

function writeAutoBackup(reason) {
  try {
    window.localStorage.setItem(BACKUP_KEY, JSON.stringify({
      reason,
      savedAt: Date.now(),
      data: currentSnapshot()
    }));
    return true;
  } catch (error) {
    return false;
  }
}

function readAutoBackup() {
  try {
    const raw = window.localStorage.getItem(BACKUP_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.data) return null;

    const normalized = normalizeState(parsed.data);
    if (!normalized) return null;

    return {
      savedAt: Number.isFinite(Number(parsed.savedAt)) ? Number(parsed.savedAt) : null,
      reason: typeof parsed.reason === 'string' ? parsed.reason : '',
      state: normalized
    };
  } catch (error) {
    return null;
  }
}

function openRestoreConfirm() {
  const backup = readAutoBackup();

  if (!backup) {
    showToast('Belum ada backup', 'Backup otomatis dibuat saat kamu melakukan import atau restore.', 'error');
    return;
  }

  if (el.confirmIcon) {
    el.confirmIcon.innerHTML = iconMarkup('database');
  }

  el.confirmTitle.textContent = 'Pulihkan backup?';
  el.confirmMessage.textContent = `Backup dari ${formatDateTime(backup.savedAt)} berisi ${formatNumber(backup.state.skills.length)} skill akan menggantikan data sekarang. Data saat ini tetap disimpan sebagai backup baru.`;
  el.confirmAction.textContent = 'Pulihkan';

  confirmCallback = () => restoreBackup(backup);
  openDialog(el.confirmDialog);
}

function restoreBackup(backup) {
  writeAutoBackup('sebelum restore');

  state.skills = backup.state.skills.map((skill) => ({ ...skill }));
  state.history = backup.state.history.slice(0, MAX_HISTORY);
  state.createdAt = backup.state.createdAt;
  state.updatedAt = Date.now();
  saveState();
  renderAll();

  showToast(
    'Backup dipulihkan',
    `${formatNumber(state.skills.length)} skill kembali ke dashboard.`
  );
}

function renderDataPanel() {
  if (!el.dataSkillCount) return;

  el.dataSkillCount.textContent = formatNumber(state.skills.length);
  el.dataTotalExp.textContent = formatNumber(totalStateExp(state));
  el.dataHistoryCount.textContent = formatNumber(state.history.length);
  el.dataUpdatedAt.textContent = state.updatedAt ? formatDateTime(state.updatedAt) : '—';

  const backup = readAutoBackup();

  if (el.restoreBackupBtn) {
    el.restoreBackupBtn.disabled = !backup;
  }

  if (!backup) {
    el.dataBackupInfo.innerHTML = `
      <span class="data-backup-icon">${iconMarkup('info')}</span>
      <p>Belum ada backup otomatis. Backup dibuat sebelum import atau restore.</p>
    `;
    return;
  }

  el.dataBackupInfo.innerHTML = `
    <span class="data-backup-icon">${iconMarkup('clock')}</span>
    <p>Backup otomatis <strong>${formatDateTime(backup.savedAt)}</strong> · ${formatNumber(backup.state.skills.length)} skill · ${escapeHtml(backup.reason || 'sebelum perubahan')}. Klik <strong>Pulihkan Backup</strong> untuk kembali.</p>
  `;
}

/* =========================================================
   STATISTICS — EXP BAR CHART PER SKILL
   ========================================================= */

function chartStartOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/* Minggu dimulai hari Senin supaya batasnya konsisten. */
function chartStartOfWeek(date) {
  const start = chartStartOfDay(date);
  const offset = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - offset);
  return start;
}

function chartBucketKey(range, date) {
  if (range === 'month') {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
  }

  const base = range === 'week' ? chartStartOfWeek(date) : chartStartOfDay(date);
  return `${base.getFullYear()}-${pad2(base.getMonth() + 1)}-${pad2(base.getDate())}`;
}

function buildChartBuckets(range, now = new Date()) {
  const config = CHART_RANGES[range] || CHART_RANGES.day;
  const buckets = [];

  for (let offset = config.buckets - 1; offset >= 0; offset -= 1) {
    let start;
    let end;

    if (range === 'month') {
      start = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      end = new Date(start.getFullYear(), start.getMonth() + 1, 1);
    } else if (range === 'week') {
      const anchor = chartStartOfWeek(now);
      start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - offset * 7);
      end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
    } else {
      const anchor = chartStartOfDay(now);
      start = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - offset);
      end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    }

    buckets.push({ start, end, key: chartBucketKey(range, start), value: 0 });
  }

  return buckets;
}

function chartFormatDate(options, date) {
  return new Intl.DateTimeFormat(L10N.locale(), options).format(date).replace(/\./g, '');
}

function chartTickLabel(range, bucket) {
  if (range === 'month') return chartFormatDate({ month: 'short' }, bucket.start);
  if (range === 'week') return chartFormatDate({ day: 'numeric', month: 'numeric' }, bucket.start);
  return chartFormatDate({ day: 'numeric' }, bucket.start);
}

function chartTooltipLabel(range, bucket) {
  if (range === 'month') return chartFormatDate({ month: 'long', year: 'numeric' }, bucket.start);

  if (range === 'week') {
    const last = new Date(bucket.end.getTime() - 1);
    const short = (date) => chartFormatDate({ day: 'numeric', month: 'short' }, date);
    return `${short(bucket.start)} – ${short(last)}`;
  }

  return chartFormatDate({ weekday: 'short', day: 'numeric', month: 'short' }, bucket.start);
}

/* Sembunyikan label sumbu-X tertentu yang akan bertabrakan, mulai dari
   bucket terbaru di kanan supaya tanggal terkini selalu terlihat. */
function fitChartTicks() {
  if (!el.chartStage) return;

  const axis = el.chartStage.querySelector('.chart-x');
  if (!axis || !axis.getBoundingClientRect().width) return;

  const ticks = Array.from(axis.querySelectorAll('span'));
  const minGap = 9;
  let lastLeft = Infinity;

  for (let index = ticks.length - 1; index >= 0; index -= 1) {
    const tick = ticks[index];
    const label = tick.firstElementChild;
    if (!label) continue;

    const tickRect = tick.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();
    const center = tickRect.left + tickRect.width / 2;
    const left = center - labelRect.width / 2;
    const right = center + labelRect.width / 2;

    if (right + minGap <= lastLeft) {
      tick.classList.remove('is-hidden');
      lastLeft = left;
    } else {
      tick.classList.add('is-hidden');
    }
  }
}

function renderStatistics() {
  if (!el.chartSkill || !el.chartRange || !el.chartSummary || !el.chartStage) return;

  const activeRange = CHART_RANGES[ui.chartRange] ? ui.chartRange : 'day';
  ui.chartRange = activeRange;

  el.chartRange.querySelectorAll('[data-chart-range]').forEach((button) => {
    const active = button.dataset.chartRange === activeRange;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  const skills = state.skills;
  let skill = ui.chartSkillId ? getSkill(ui.chartSkillId) : null;

  if (!skill && skills.length > 0) skill = skills[0];

  ui.chartSkillId = skill ? skill.id : null;
  el.chartSkill.disabled = skills.length === 0;

  if (!skill) {
    el.chartSkill.innerHTML = '<option value="">—</option>';
    el.chartSummary.innerHTML = '';
    el.chartStage.removeAttribute('style');
    el.chartStage.innerHTML = `
      <div class="chart-empty">
        ${iconMarkup('chart')}
        <strong>Belum ada skill untuk dianalisis</strong>
        <p>Tambahkan skill pertamamu untuk mulai melihat grafik EXP.</p>
        <button class="btn btn-primary" type="button" data-action="add-skill">
          ${iconMarkup('plus')} Skill Baru
        </button>
      </div>
    `;
    return;
  }

  el.chartSkill.innerHTML = skills.map((entry) => {
    const selected = entry.id === skill.id ? ' selected' : '';
    return `<option value="${escapeHtml(entry.id)}"${selected} data-user-text>${escapeHtml(entry.name)}</option>`;
  }).join('');

  const range = activeRange;
  const config = CHART_RANGES[range];
  const buckets = buildChartBuckets(range);
  const bucketMap = new Map(buckets.map((bucket) => [bucket.key, bucket]));
  let hasAnyExp = false;

  state.history.forEach((entry) => {
    if (entry.skillId !== skill.id || entry.type !== 'exp' || entry.amount <= 0) return;
    hasAnyExp = true;

    const bucket = bucketMap.get(chartBucketKey(range, new Date(entry.at)));
    if (!bucket) return;
    bucket.value += entry.amount;
  });

  const total = buckets.reduce((sum, bucket) => sum + bucket.value, 0);
  let peak = null;

  buckets.forEach((bucket) => {
    if (bucket.value <= 0) return;
    if (!peak || bucket.value >= peak.value) peak = bucket;
  });

  const max = peak ? peak.value : 0;
  const averageText = new Intl.NumberFormat(L10N.locale(), { maximumFractionDigits: 1 }).format(total / buckets.length);

  el.chartSummary.innerHTML = `
    <div class="chart-stat">
      <span class="chart-stat-label">Total</span>
      <strong class="chart-stat-value">${total > 0 ? `+${formatNumber(total)}` : '0'} EXP</strong>
      <span class="chart-stat-hint">${config.windowLabel}</span>
    </div>
    <div class="chart-stat">
      <span class="chart-stat-label">Rata-rata</span>
      <strong class="chart-stat-value">${averageText} EXP</strong>
      <span class="chart-stat-hint">${config.unitLabel}</span>
    </div>
    <div class="chart-stat">
      <span class="chart-stat-label">Puncak</span>
      <strong class="chart-stat-value">${peak ? `+${formatNumber(peak.value)} EXP` : '—'}</strong>
      <span class="chart-stat-hint">${peak ? escapeHtml(chartTooltipLabel(range, peak)) : '—'}</span>
    </div>
  `;

  el.chartStage.style.cssText = colorStyle(skill.color);

  if (!hasAnyExp) {
    el.chartStage.innerHTML = `
      <div class="chart-empty">
        ${iconMarkup('chart')}
        <strong>Belum ada EXP untuk skill ini</strong>
        <p>Catat aktivitas pertamamu agar grafik mulai terisi.</p>
        <button class="btn btn-ghost" type="button" data-action="add-exp" data-id="${escapeHtml(skill.id)}">
          ${iconMarkup('plus')} Catat EXP
        </button>
      </div>
    `;
    return;
  }

  const columns = buckets.map((bucket) => {
    const label = chartTooltipLabel(range, bucket);
    const valueText = `${bucket.value > 0 ? '+' : ''}${formatNumber(bucket.value)} EXP`;
    const fill = bucket.value > 0
      ? `<span class="chart-fill" style="height:${((bucket.value / max) * 100).toFixed(2)}%"></span>`
      : '<span class="chart-fill is-zero"></span>';

    return `
      <button class="chart-col" type="button" aria-label="${escapeHtml(`${label}: ${valueText}`)}">
        ${fill}
        <span class="chart-tip">
          <strong>${escapeHtml(label)}</strong>
          <span>${escapeHtml(valueText)}</span>
        </span>
      </button>
    `;
  }).join('');

  const ticks = buckets
    .map((bucket) => `<span><i>${escapeHtml(chartTickLabel(range, bucket))}</i></span>`)
    .join('');

  const topLabel = max > 0 ? formatNumber(max) : '0';
  const midLabel = max > 0 ? formatNumber(Math.round(max / 2)) : '';

  el.chartStage.innerHTML = `
    ${total === 0 ? '<p class="chart-alert">Tidak ada EXP untuk skill ini di rentang ini.</p>' : ''}
    <div class="chart-wrap" style="--chart-cols:${buckets.length}">
      <div class="chart-y" aria-hidden="true">
        <span>${topLabel}</span>
        <span>${midLabel}</span>
        <span>0</span>
      </div>
      <div class="chart-plot">${columns}</div>
      <div class="chart-x" aria-hidden="true">${ticks}</div>
    </div>
  `;

  fitChartTicks();
  window.setTimeout(fitChartTicks, 0);
}

/* =========================================================
   CALENDAR — EXP LOG BY DATE
   ========================================================= */

function localDateKey(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function dateFromKey(key) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(key || ''));
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);

  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function calendarFormatDate(options, date) {
  return new Intl.DateTimeFormat(L10N.locale(), options).format(date).replace(/\./g, '');
}

function calendarCompactExp(value) {
  if (value < 10000) return formatNumber(value);
  try {
    return new Intl.NumberFormat(L10N.locale(), {
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(value);
  } catch (error) {
    return formatNumber(value);
  }
}

function collectCalendarDays() {
  const days = new Map();

  state.history.forEach((entry) => {
    if (!entry || entry.type !== 'exp') return;
    const amount = Number(entry.amount);
    if (!Number.isFinite(amount) || amount <= 0) return;

    const timestamp = Number(entry.at);
    if (!Number.isFinite(timestamp)) return;
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) return;

    const key = localDateKey(date);
    let day = days.get(key);

    if (!day) {
      day = { key, total: 0, entries: [], skills: new Map() };
      days.set(key, day);
    }

    day.total += amount;
    day.entries.push(entry);

    let skill = day.skills.get(entry.skillId);
    if (!skill) {
      skill = { id: entry.skillId, color: entry.color, amount: 0 };
      day.skills.set(entry.skillId, skill);
    }
    skill.amount += amount;
  });

  days.forEach((day) => {
    day.entries.sort((a, b) => Number(b.at) - Number(a.at));
  });

  return days;
}

function ensureCalendarView() {
  const today = new Date();

  if (!Number.isInteger(ui.calendarYear) || !Number.isInteger(ui.calendarMonth)) {
    ui.calendarYear = today.getFullYear();
    ui.calendarMonth = today.getMonth();
  }

  const anchor = new Date(ui.calendarYear, ui.calendarMonth, 1);
  ui.calendarYear = anchor.getFullYear();
  ui.calendarMonth = anchor.getMonth();

  if (ui.calendarSelected && !dateFromKey(ui.calendarSelected)) {
    ui.calendarSelected = null;
  }

  if (!ui.calendarSelected) {
    const viewingToday = ui.calendarYear === today.getFullYear() && ui.calendarMonth === today.getMonth();
    if (viewingToday) ui.calendarSelected = localDateKey(today);
  }
}

function latestCalendarActiveKey(year, month, days) {
  const prefix = `${year}-${pad2(month + 1)}-`;
  let latest = null;

  days.forEach((day, key) => {
    if (!key.startsWith(prefix) || !(day.total > 0)) return;
    if (!latest || key > latest) latest = key;
  });

  return latest;
}

function renderCalendar(daysOverride = null) {
  if (
    !el.calendarGrid ||
    !el.calendarSummary ||
    !el.calendarWeekdays ||
    !el.calendarDetail ||
    !el.calendarMonthLabel
  ) {
    return;
  }

  ensureCalendarView();

  const today = new Date();
  const todayKey = localDateKey(today);
  const days = daysOverride || collectCalendarDays();
  const monthAnchor = new Date(ui.calendarYear, ui.calendarMonth, 1);
  const monthLabel = calendarFormatDate({ month: 'long', year: 'numeric' }, monthAnchor);
  const en = isEnglish();

  el.calendarMonthLabel.textContent = monthLabel;

  const weekdayLabels = [];
  for (let index = 0; index < 7; index += 1) {
    const reference = new Date(2024, 0, 1 + index);
    weekdayLabels.push(`<span>${escapeHtml(calendarFormatDate({ weekday: 'short' }, reference))}</span>`);
  }
  el.calendarWeekdays.innerHTML = weekdayLabels.join('');

  const firstOffset = (monthAnchor.getDay() + 6) % 7;
  const daysInMonth = new Date(ui.calendarYear, ui.calendarMonth + 1, 0).getDate();
  const totalCells = Math.ceil((firstOffset + daysInMonth) / 7) * 7;
  const gridStart = new Date(ui.calendarYear, ui.calendarMonth, 1 - firstOffset);

  let monthTotal = 0;
  let activeDays = 0;
  const cells = [];

  for (let index = 0; index < totalCells; index += 1) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
    const key = localDateKey(date);
    const inMonth = date.getFullYear() === ui.calendarYear && date.getMonth() === ui.calendarMonth;
    const day = days.get(key);
    const total = day ? day.total : 0;

    if (inMonth) {
      monthTotal += total;
      if (total > 0) activeDays += 1;
    }

    const selected = ui.calendarSelected === key;
    const isToday = key === todayKey;
    const skillCount = day ? day.skills.size : 0;
    const dateLabel = calendarFormatDate({
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }, date);
    const totalLabel = `${total > 0 ? '+' : ''}${formatNumber(total)} EXP`;
    const ariaLabel = en
      ? (total > 0
        ? `${dateLabel}: ${totalLabel} from ${skillCount} ${skillCount === 1 ? 'skill' : 'skills'}`
        : `${dateLabel}: no EXP`)
      : (total > 0
        ? `${dateLabel}: ${totalLabel} dari ${formatNumber(skillCount)} skill`
        : `${dateLabel}: tidak ada EXP`);

    let dotsMarkup = '';
    if (day && day.skills.size > 0) {
      const skills = Array.from(day.skills.values()).sort((a, b) => b.amount - a.amount);
      const shown = skills.slice(0, 4);
      const extra = skills.length - shown.length;
      dotsMarkup = shown
        .map((skill) => `<i class="calendar-dot" style="--dot:${colorValue(skill.color)}"></i>`)
        .join('') + (extra > 0 ? `<b class="calendar-dot-more">+${formatNumber(extra)}</b>` : '');
    }

    const classes = ['calendar-day'];
    if (!inMonth) classes.push('is-outside');
    if (selected) classes.push('is-selected');
    if (isToday) classes.push('is-today');
    if (total > 0) classes.push('has-exp');

    cells.push(`
      <button class="${classes.join(' ')}" type="button" data-calendar-date="${key}" aria-pressed="${selected}"${isToday ? ' aria-current="date"' : ''} aria-label="${escapeHtml(ariaLabel)}" title="${escapeHtml(ariaLabel)}">
        <span class="calendar-day-num">${date.getDate()}</span>
        <span class="calendar-day-total${total > 0 ? '' : ' is-empty'}" aria-hidden="true">${total > 0 ? `+${escapeHtml(calendarCompactExp(total))}` : '·'}</span>
        <span class="calendar-day-dots" aria-hidden="true">${dotsMarkup}</span>
      </button>
    `);
  }

  el.calendarGrid.innerHTML = cells.join('');

  const average = activeDays > 0 ? monthTotal / activeDays : 0;
  const averageText = new Intl.NumberFormat(L10N.locale(), { maximumFractionDigits: 1 }).format(average);

  el.calendarSummary.innerHTML = `
    <div class="chart-stat">
      <span class="chart-stat-label">Total</span>
      <strong class="chart-stat-value">${monthTotal > 0 ? `+${formatNumber(monthTotal)} EXP` : '0 EXP'}</strong>
      <span class="chart-stat-hint">${escapeHtml(monthLabel)}</span>
    </div>
    <div class="chart-stat">
      <span class="chart-stat-label">${en ? 'Active days' : 'Hari aktif'}</span>
      <strong class="chart-stat-value">${formatNumber(activeDays)}</strong>
      <span class="chart-stat-hint">${en ? 'days with EXP' : 'hari dengan EXP'}</span>
    </div>
    <div class="chart-stat">
      <span class="chart-stat-label">${en ? 'Average' : 'Rata-rata'}</span>
      <strong class="chart-stat-value">${averageText} EXP</strong>
      <span class="chart-stat-hint">${en ? 'per active day' : 'per hari aktif'}</span>
    </div>
  `;

  renderCalendarDetail(days);
}

function renderCalendarDetail(days) {
  if (!el.calendarDetail) return;

  const en = isEnglish();
  const monthPrefix = `${ui.calendarYear}-${pad2(ui.calendarMonth + 1)}-`;
  let monthHasExp = false;

  days.forEach((day, key) => {
    if (key.startsWith(monthPrefix) && day.total > 0) monthHasExp = true;
  });

  const selectedDate = dateFromKey(ui.calendarSelected);

  if (!selectedDate) {
    el.calendarDetail.innerHTML = `
      <div class="calendar-detail-head">
        <span class="calendar-detail-kicker">${en ? 'EXP BY DATE' : 'EXP PER TANGGAL'}</span>
        <div class="calendar-detail-title-row">
          <h3 class="calendar-detail-title">${en ? 'Date details' : 'Rincian tanggal'}</h3>
        </div>
      </div>
      <div class="calendar-empty">
        ${iconMarkup('calendar')}
        <strong>${en
          ? (monthHasExp ? 'Pick a date' : 'No EXP in this month yet')
          : (monthHasExp ? 'Pilih tanggal' : 'Belum ada EXP di bulan ini')}</strong>
        <p>${en
          ? (monthHasExp
            ? 'Pick a date on the calendar to see its details.'
            : 'Pick another date or add EXP to start filling the calendar.')
          : (monthHasExp
            ? 'Pilih tanggal di kalender untuk melihat rinciannya.'
            : 'Pilih tanggal lain atau tambahkan EXP untuk mulai mengisi kalender.')}</p>
      </div>
    `;
    return;
  }

  const dateLabel = calendarFormatDate({
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }, selectedDate);
  const day = days.get(ui.calendarSelected);
  const total = day ? day.total : 0;
  const header = `
    <div class="calendar-detail-head">
      <span class="calendar-detail-kicker">${en ? 'EXP BY DATE' : 'EXP PER TANGGAL'}</span>
      <div class="calendar-detail-title-row">
        <h3 class="calendar-detail-title">${escapeHtml(dateLabel)}</h3>
        <span class="calendar-detail-total${total > 0 ? '' : ' is-zero'}">${total > 0 ? `+${formatNumber(total)} EXP` : '0 EXP'}</span>
      </div>
    </div>
  `;

  if (!day || day.entries.length === 0) {
    el.calendarDetail.innerHTML = header + `
      <div class="calendar-empty">
        ${iconMarkup('calendar')}
        <strong>${en ? 'No EXP on this date yet' : 'Belum ada EXP pada tanggal ini'}</strong>
        <p>${en
          ? 'Log EXP from a skill card or AI Coach, then the details appear here.'
          : 'Catat EXP lewat kartu skill atau AI Coach, lalu rinciannya muncul di sini.'}</p>
      </div>
    `;
    return;
  }

  const timeFormatter = new Intl.DateTimeFormat(L10N.locale(), {
    hour: '2-digit',
    minute: '2-digit'
  });

  const entries = day.entries.map((entry) => {
    const at = new Date(Number(entry.at));
    const timeLabel = Number.isNaN(at.getTime()) ? '—' : timeFormatter.format(at);
    const amount = Number(entry.amount) || 0;
    const isAi = entry.source === 'ai';
    const sourceLabel = isAi ? 'AI Coach' : 'Manual';
    const skillName = entry.skillName || (getSkill(entry.skillId) || {}).name || '—';
    const title = entry.note || skillName;

    return `
      <div class="calendar-entry" style="${colorStyle(entry.color)}" title="${escapeHtml(title)}">
        <span class="calendar-entry-icon">${iconMarkup(entry.icon)}</span>
        <div class="calendar-entry-copy">
          <strong data-user-text>${escapeHtml(skillName)}</strong>
          <span class="calendar-entry-meta">
            <span>${escapeHtml(timeLabel)}</span>
            <i>·</i>
            <span class="calendar-entry-source${isAi ? ' is-ai' : ''}">${sourceLabel}</span>
          </span>
        </div>
        <strong class="calendar-entry-amount">+${formatNumber(amount)} EXP</strong>
      </div>
    `;
  }).join('');

  el.calendarDetail.innerHTML = header + `<div class="calendar-entry-list">${entries}</div>`;
}

function selectCalendarDate(key) {
  const date = dateFromKey(key);
  if (!date) return;

  const year = date.getFullYear();
  const month = date.getMonth();
  const viewChanged = year !== ui.calendarYear || month !== ui.calendarMonth;

  ui.calendarSelected = key;

  if (viewChanged) {
    ui.calendarYear = year;
    ui.calendarMonth = month;
    renderCalendar();
    return;
  }

  if (el.calendarGrid) {
    el.calendarGrid.querySelectorAll('[data-calendar-date]').forEach((button) => {
      const selected = button.dataset.calendarDate === key;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
  }

  renderCalendarDetail(collectCalendarDays());
}

function navigateCalendarMonth(delta) {
  ensureCalendarView();

  const base = new Date(ui.calendarYear, ui.calendarMonth + delta, 1);
  const year = base.getFullYear();
  const month = base.getMonth();
  const today = new Date();
  const days = collectCalendarDays();
  const latest = latestCalendarActiveKey(year, month, days);

  ui.calendarYear = year;
  ui.calendarMonth = month;
  if (latest) {
    ui.calendarSelected = latest;
  } else if (year === today.getFullYear() && month === today.getMonth()) {
    ui.calendarSelected = localDateKey(today);
  } else {
    ui.calendarSelected = null;
  }

  renderCalendar(days);
}

function goToCalendarToday() {
  const today = new Date();
  ui.calendarYear = today.getFullYear();
  ui.calendarMonth = today.getMonth();
  ui.calendarSelected = localDateKey(today);
  renderCalendar();
}

/* =========================================================
   AI COACH — GEMINI CHAT & EXP PREVIEW
   ========================================================= */

const AI_CATEGORY_STYLE = {
  Disiplin: { icon: 'target', color: 'lime' },
  Kognitif: { icon: 'brain', color: 'cyan' },
  Fisik: { icon: 'dumbbell', color: 'lime' },
  Kreativitas: { icon: 'palette', color: 'violet' },
  Sosial: { icon: 'sprout', color: 'mint' },
  Karier: { icon: 'briefcase', color: 'amber' },
  Lainnya: { icon: 'target', color: 'silver' }
};

const AI_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    reply: {
      type: 'STRING',
      description: 'Balasan singkat dalam Bahasa Indonesia untuk pengguna.'
    },
    actions: {
      type: 'ARRAY',
      description: 'Daftar usulan aksi: tambah EXP atau hapus skill. Kosongkan jika tidak ada aktivitas atau permintaan yang jelas.',
      items: {
        type: 'OBJECT',
        properties: {
          type: {
            type: 'STRING',
            description: 'Jenis aksi: "exp" untuk menambah EXP atau membuat skill baru, "update" untuk mengubah ikon/kategori/warna skill, atau "delete" untuk mengusulkan hapus skill.'
          },
          skillId: {
            type: 'STRING',
            description: 'ID skill yang sudah ada, atau string kosong untuk skill baru.'
          },
          skillName: {
            type: 'STRING',
            description: 'Nama skill baru jika belum ada. String kosong untuk skill lama.'
          },
          category: {
            type: 'STRING',
            description: `Kategori skill. Salah satu: ${CATEGORIES.join(', ')}. Untuk aksi update, isi kategori baru atau kategori lama.`
          },
          icon: {
            type: 'STRING',
            description: `Ikon skill. Salah satu: ${Object.keys(ICONS).join(', ')}. Untuk aksi update, isi ikon baru atau ikon lama.`
          },
          color: {
            type: 'STRING',
            description: `Warna skill. Salah satu: ${Object.keys(COLORS).join(', ')}. Untuk aksi update, isi warna baru atau warna lama.`
          },
          exp: {
            type: 'INTEGER',
            description: `Jumlah EXP bulat 0-${AI_MAX_EXP_PER_ACTION}. Isi 0 untuk type "delete" atau saat hanya membuat skill baru tanpa EXP.`
          },
          reason: {
            type: 'STRING',
            description: 'Satu kalimat alasan pemberian EXP atau alasan penghapusan skill.'
          },
          createIfMissing: {
            type: 'BOOLEAN',
            description: 'True bila skill baru perlu dibuat, termasuk saat pengguna hanya minta menambahkan skill tanpa EXP.'
          }
        },
        required: ['type', 'skillId', 'skillName', 'category', 'icon', 'color', 'exp', 'reason', 'createIfMissing']
      }
    }
  },
  required: ['reply', 'actions']
};

function normalizeAiRubric(rubric) {
  const text = String(rubric || '').replace(/\r\n/g, '\n').trim();
  if (!text) return AI_DEFAULT_RUBRIC;

  const isLegacy = AI_LEGACY_RUBRICS.some((item) => item.replace(/\r\n/g, '\n').trim() === text);
  return isLegacy ? AI_DEFAULT_RUBRIC : text.slice(0, 800);
}

function loadAiStorage() {
  try {
    const rawSettings = window.localStorage.getItem(AI_SETTINGS_KEY);
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings);

      if (parsed && typeof parsed === 'object') {
        ai.settings.apiKey = typeof parsed.apiKey === 'string' ? parsed.apiKey.trim().slice(0, 200) : '';

        const storedModel = typeof parsed.model === 'string'
          ? parsed.model.trim().replace(/^models\//i, '').slice(0, 80)
          : '';

        ai.settings.model = /^[A-Za-z0-9._-]+$/.test(storedModel) ? storedModel : AI_DEFAULT_MODEL;
        ai.settings.rubric = typeof parsed.rubric === 'string' && parsed.rubric.trim()
          ? normalizeAiRubric(parsed.rubric.slice(0, 800))
          : AI_DEFAULT_RUBRIC;
      }
    }
  } catch (error) {
    ai.settings.apiKey = '';
    ai.settings.model = AI_DEFAULT_MODEL;
    ai.settings.rubric = AI_DEFAULT_RUBRIC;
  }

  try {
    const rawChat = window.localStorage.getItem(AI_CHAT_KEY);
    if (rawChat) {
      const parsed = JSON.parse(rawChat);

      if (Array.isArray(parsed)) {
        ai.chat = parsed
          .filter((item) => item && typeof item === 'object' && typeof item.text === 'string')
          .slice(-AI_MAX_CHAT)
          .map((item) => ({
            id: typeof item.id === 'string' && item.id ? item.id : uid(),
            role: item.role === 'user' ? 'user' : 'model',
            text: item.text.slice(0, 4000),
            at: Number.isFinite(Number(item.at)) ? Number(item.at) : Date.now()
          }));
      }
    }
  } catch (error) {
    ai.chat = [];
  }

  ai.lastError = '';
}

function saveAiSettings() {
  try {
    window.localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify({
      apiKey: ai.settings.apiKey,
      model: ai.settings.model,
      rubric: ai.settings.rubric
    }));
    return true;
  } catch (error) {
    showToast('Gagal menyimpan pengaturan', 'localStorage tidak bisa diakses pada browser ini.', 'error');
    return false;
  }
}

function saveAiChat() {
  try {
    const persisted = ai.chat
      .filter((message) => !message.error)
      .slice(-AI_MAX_CHAT)
      .map((message) => ({
        id: message.id,
        role: message.role,
        text: message.text,
        at: message.at
      }));

    window.localStorage.setItem(AI_CHAT_KEY, JSON.stringify(persisted));
    return true;
  } catch (error) {
    return false;
  }
}

function pushAiMessage(role, text, options = {}) {
  const message = {
    id: uid(),
    role: role === 'user' ? 'user' : 'model',
    text: String(text || '').slice(0, 4000),
    at: Date.now(),
    error: Boolean(options.error)
  };

  ai.chat.push(message);

  if (ai.chat.length > AI_MAX_CHAT) {
    ai.chat = ai.chat.slice(-AI_MAX_CHAT);
  }

  if (!message.error && options.save !== false) saveAiChat();
  return message;
}

function updateAiInputState() {
  if (!el.aiSend || !el.aiInput) return;

  const hasText = el.aiInput.value.trim().length > 0;
  el.aiSend.disabled = ai.loading || !hasText;

  const label = el.aiSend.querySelector('span');
  if (label) label.textContent = ai.loading ? 'Mengirim' : 'Kirim';

  if (el.aiClearBtn) {
    el.aiClearBtn.disabled = ai.loading || (ai.chat.length === 0 && ai.batches.size === 0);
  }
}

function renderAiStatus() {
  if (!el.aiStatus) return;

  const hasKey = Boolean(ai.settings.apiKey);
  let kind = '';
  let text = `Gemini siap · ${ai.settings.model}`;

  if (!hasKey) {
    kind = 'is-warning';
    text = 'API key belum diatur. AI Coach belum aktif.';
  } else if (ai.loading) {
    text = ai.retryNote || 'Menghubungi Gemini...';
  } else if (ai.lastError) {
    kind = 'is-error';
    text = ai.lastError;
  }

  el.aiStatus.className = `ai-status ${kind}`.trim();
  el.aiStatus.innerHTML = `
    <span class="status-dot"></span>
    <span title="${escapeHtml(text)}">${escapeHtml(text)}</span>
    <button class="ai-status-btn" type="button" data-ai-action="settings">${hasKey ? 'Pengaturan' : 'Atur API key'}</button>
  `;
}

function renderAiChat() {
  if (!el.aiMessages) return;

  if (ai.chat.length === 0) {
    el.aiMessages.innerHTML = `
      <div class="ai-empty">
        <span class="ai-empty-icon">${iconMarkup('wand')}</span>
        <h3>Ceritakan harimu</h3>
        <p>Tulis aktivitas dengan bahasa biasa. AI mencocokkan skill, menghitung EXP, lalu menunggu persetujuanmu sebelum menyimpan.</p>
        <div class="ai-suggestions">
          <button type="button" data-ai-suggest="Hari ini lari pagi 5 km, beri 18 EXP. Menulis diary 2 halaman, tentukan EXP-nya.">Lari 5 km + diary</button>
          <button type="button" data-ai-suggest="Belajar bahasa Jepang 30 menit dan membaca buku 20 halaman.">Belajar &amp; baca</button>
          <button type="button" data-ai-suggest="Hari ini aku latihan public speaking 15 menit.">Public speaking</button>
        </div>
      </div>
    `;
    return;
  }

  let html = ai.chat.map((message) => renderAiMessage(message)).join('');

  if (ai.loading) {
    html += `
      <div class="ai-msg">
        <span class="ai-avatar">${iconMarkup('spark')}</span>
        <div class="ai-msg-main">
          <div class="ai-typing" aria-label="AI sedang mengetik"><span></span><span></span><span></span></div>
        </div>
      </div>
    `;
  }

  el.aiMessages.innerHTML = html;
  el.aiMessages.scrollTop = el.aiMessages.scrollHeight;
}

function renderAiMessage(message) {
  const isUser = message.role === 'user';
  const bubble = `<div class="ai-bubble${message.error ? ' is-error' : ''}" data-user-text>${escapeHtml(message.text)}</div>`;

  if (isUser) {
    return `
      <div class="ai-msg is-user">
        <div class="ai-msg-main">${bubble}</div>
      </div>
    `;
  }

  const batch = ai.batches.get(message.id);
  return `
    <div class="ai-msg">
      <span class="ai-avatar">${iconMarkup('spark')}</span>
      <div class="ai-msg-main">
        ${bubble}
        ${batch ? renderAiBatch(batch) : ''}
      </div>
    </div>
  `;
}

function renderAiBatch(batch) {
  if (!batch || !Array.isArray(batch.actions) || batch.actions.length === 0) return '';

  const en = isEnglish();
  const total = batch.actions.reduce((sum, action) => sum + (action.type === 'delete' ? 0 : action.exp), 0);
  const deleteCount = batch.actions.filter((action) => action.type === 'delete').length;
  const updateCount = batch.actions.filter((action) => action.type === 'update').length;
  const expCount = batch.actions.length - deleteCount - updateCount;

  if (batch.state === 'applied') {
    const appliedExp = batch.totalExp || 0;
    const appliedDeletes = batch.deletedCount || 0;
    const appliedCreates = batch.createdCount || 0;
    const appliedUpdates = batch.updatedCount || 0;
    const parts = [];

    if (appliedExp > 0) parts.push(`+${formatNumber(appliedExp)} EXP`);
    if (appliedCreates > 0) {
      parts.push(en
        ? `${appliedCreates} new skill${appliedCreates === 1 ? '' : 's'}`
        : `${appliedCreates} skill baru`);
    }
    if (appliedUpdates > 0) {
      parts.push(en
        ? `${appliedUpdates} skill detail${appliedUpdates === 1 ? '' : 's'} updated`
        : `${appliedUpdates} detail skill diubah`);
    }
    if (appliedDeletes > 0) {
      parts.push(en
        ? `${appliedDeletes} skill${appliedDeletes === 1 ? '' : 's'} deleted`
        : `${appliedDeletes} skill dihapus`);
    }

    return `
      <div class="ai-batch-status is-applied${appliedDeletes > 0 ? ' is-deleted' : ''}">
        ${iconMarkup('check')}
        <span>${en ? 'Applied' : 'Diterapkan'} · ${parts.join(' · ')}</span>
      </div>
    `;
  }

  if (batch.state === 'dismissed') {
    return `
      <div class="ai-batch-status is-dismissed">
        ${iconMarkup('close')}
        <span>${en
          ? 'Proposal cancelled · nothing was changed'
          : 'Usulan dibatalkan · tidak ada data yang berubah'}</span>
      </div>
    `;
  }

  const mode = deleteCount === batch.actions.length && deleteCount > 0
    ? 'delete'
    : updateCount === batch.actions.length && updateCount > 0
      ? 'update'
      : expCount === batch.actions.length
        ? 'exp'
        : 'mixed';
  const newCount = batch.actions.filter((action) => action.type === 'exp' && action.isNew).length;
  const pureCreate = mode === 'exp' && newCount === batch.actions.length && total === 0;
  const actionWord = batch.actions.length === 1 ? 'ACTION' : 'ACTIONS';
  const headLabel = pureCreate
    ? (en
      ? `NEW SKILL PROPOSAL · ${batch.actions.length} ${actionWord}`
      : `USULAN SKILL BARU · ${batch.actions.length} AKSI`)
    : mode === 'delete'
      ? (en
        ? `DELETE PROPOSAL · ${deleteCount} ${deleteCount === 1 ? 'ACTION' : 'ACTIONS'}`
        : `USULAN HAPUS · ${deleteCount} AKSI`)
      : mode === 'update'
        ? (en
          ? `SKILL UPDATE PROPOSAL · ${updateCount} ${updateCount === 1 ? 'ACTION' : 'ACTIONS'}`
          : `USULAN PERUBAHAN · ${updateCount} AKSI`)
        : mode === 'mixed'
          ? (en
            ? `MIXED PROPOSAL · ${batch.actions.length} ${actionWord}`
            : `USULAN CAMPURAN · ${batch.actions.length} AKSI`)
          : (en
            ? `EXP PROPOSAL · ${batch.actions.length} ${actionWord}`
            : `USULAN EXP · ${batch.actions.length} AKSI`);

  const headPieces = [];

  if (pureCreate) {
    headPieces.push(`<b>${en ? `${newCount} NEW SKILL${newCount === 1 ? '' : 'S'}` : `${newCount} SKILL BARU`}</b>`);
  } else if (mode === 'exp') {
    headPieces.push(`<b>+${formatNumber(total)} EXP</b>`);
  } else if (mode === 'delete') {
    headPieces.push(`<b class="is-danger">${en ? 'PERMANENT' : 'PERMANEN'}</b>`);
  } else if (mode === 'update') {
    headPieces.push(`<b class="is-update">${updateCount} ${en ? 'DETAIL' : 'DETAIL'}</b>`);
  } else {
    if (total > 0) headPieces.push(`<b>+${formatNumber(total)} EXP</b>`);
    if (updateCount > 0) headPieces.push(`<b class="is-update">${updateCount} ${en ? `UPDATE${updateCount === 1 ? '' : 'S'}` : 'DIUBAH'}</b>`);
    if (deleteCount > 0) headPieces.push(`<b class="is-danger">${deleteCount} ${en ? 'DELETED' : 'DIHAPUS'}</b>`);
  }

  const headValue = headPieces.join('');

  const rows = batch.actions.map((action) => {
    if (action.type === 'update') {
      const prev = action.previous || action;
      const iconLabel = (name) => (en ? L10N.t(ICONS[name] || name) : (ICONS[name] || name));
      const bits = [];

      if (action.changes.includes('icon')) {
        bits.push(`${en ? 'Icon' : 'Ikon'}: ${iconLabel(prev.icon)} → ${iconLabel(action.icon)}`);
      }
      if (action.changes.includes('category')) {
        bits.push(`${en ? 'Category' : 'Kategori'}: ${en ? L10N.t(prev.category) : prev.category} → ${en ? L10N.t(action.category) : action.category}`);
      }
      if (action.changes.includes('color')) {
        const colorLabel = (name) => String(name || '').charAt(0).toUpperCase() + String(name || '').slice(1);
        bits.push(`${en ? 'Color' : 'Warna'}: ${colorLabel(prev.color)} → ${colorLabel(action.color)}`);
      }

      return `
        <div class="ai-action is-update" style="${colorStyle(action.color)}">
          <span class="ai-action-icon">${iconMarkup(prev.icon)}</span>
          <span class="ai-action-copy">
            <strong><span data-user-text>${escapeHtml(action.skillName)}</span><b class="ai-edit">${en ? 'UPDATE' : 'UBAH'}</b></strong>
            <span class="ai-action-meta is-update">${escapeHtml(bits.join(' · '))}</span>
            <span${action.reason ? ' data-user-text' : ''}>${escapeHtml(action.reason || '')}</span>
          </span>
          <span class="ai-action-exp is-update">${iconMarkup('arrow-right')}${iconMarkup(action.icon)}</span>
        </div>
      `;
    }

    if (action.type === 'delete') {
      const level = action.level || 1;
      const expBefore = formatNumber(action.expBefore || 0);
      const meta = en
        ? `Level ${level} · ${expBefore} EXP · history removed too`
        : `Level ${level} · ${expBefore} EXP · riwayat ikut terhapus`;

      return `
        <div class="ai-action is-delete" style="${colorStyle(action.color)}">
          <span class="ai-action-icon">${iconMarkup(action.icon)}</span>
          <span class="ai-action-copy">
            <strong><span data-user-text>${escapeHtml(action.skillName)}</span><b class="ai-del">${en ? 'DELETE' : 'HAPUS'}</b></strong>
            <span class="ai-action-meta">${escapeHtml(meta)}</span>
            <span${action.reason ? ' data-user-text' : ''}>${escapeHtml(action.reason || '')}</span>
          </span>
          <span class="ai-action-exp is-del">${iconMarkup('trash')}</span>
        </div>
      `;
    }

    return `
      <div class="ai-action" style="${colorStyle(action.color)}">
        <span class="ai-action-icon">${iconMarkup(action.icon)}</span>
        <span class="ai-action-copy">
          <strong><span data-user-text>${escapeHtml(action.skillName)}</span>${action.isNew ? `<b class="ai-new">${en ? 'NEW' : 'BARU'}</b>` : ''}</strong>
          <span${action.reason ? ' data-user-text' : ''}>${escapeHtml(action.reason || action.category)}</span>
        </span>
        <span class="ai-action-exp${action.exp < 1 ? ' is-new-skill' : ''}">${action.exp < 1
          ? '0 EXP'
          : `+${formatNumber(action.exp)}`}</span>
      </div>
    `;
  }).join('');

  const warning = deleteCount > 0
    ? `
      <div class="ai-actions-warning">
        ${iconMarkup('info')}
        <span>${en
          ? 'Level, EXP, and history of the deleted skills are lost permanently. An automatic backup is created first.'
          : 'Level, EXP, dan riwayat skill yang dihapus akan hilang permanen. Backup otomatis dibuat lebih dulu.'}</span>
      </div>
    `
    : '';

  return `
    <div class="ai-actions${deleteCount > 0 ? ' is-delete' : ''}">
      <div class="ai-actions-head">
        <span>${headLabel}</span>
        <span class="ai-actions-head-value">${headValue}</span>
      </div>
      ${rows}
      ${warning}
      <div class="ai-actions-foot">
        <button class="btn btn-ghost" type="button" data-ai-action="dismiss" data-batch-id="${escapeHtml(batch.id)}">${en ? 'Cancel' : 'Batal'}</button>
        <button class="btn ${deleteCount > 0 ? 'btn-danger' : 'btn-primary'}" type="button" data-ai-action="apply" data-batch-id="${escapeHtml(batch.id)}">${mode === 'delete'
          ? (en ? 'Delete Skill' : 'Hapus Skill')
          : (en ? 'Apply' : 'Terapkan')}</button>
      </div>
    </div>
  `;
}

function openAiDrawer() {
  if (!el.aiDrawer) return;

  el.aiDrawer.classList.add('is-open');
  el.aiDrawer.setAttribute('aria-hidden', 'false');
  el.aiDrawer.inert = false;
  if (el.aiTrigger) el.aiTrigger.setAttribute('aria-expanded', 'true');
  if (el.aiScrim) el.aiScrim.hidden = false;
  if (el.aiAppShell) el.aiAppShell.inert = true;
  document.body.classList.add('ai-open');

  renderAiStatus();
  renderAiChat();
  updateAiInputState();

  window.setTimeout(() => {
    if (ai.settings.apiKey) el.aiInput.focus({ preventScroll: true });
  }, reducedMotion ? 0 : 220);
}

function closeAiDrawer() {
  if (!el.aiDrawer) return;

  el.aiDrawer.classList.remove('is-open');
  el.aiDrawer.setAttribute('aria-hidden', 'true');
  el.aiDrawer.inert = true;
  if (el.aiTrigger) el.aiTrigger.setAttribute('aria-expanded', 'false');
  if (el.aiScrim) el.aiScrim.hidden = true;
  if (el.aiAppShell) el.aiAppShell.inert = false;
  document.body.classList.remove('ai-open');

  if (el.aiTrigger) {
    window.setTimeout(() => {
      el.aiTrigger.focus({ preventScroll: true });
    }, 0);
  }
}

function toggleAiDrawer() {
  if (el.aiDrawer && el.aiDrawer.classList.contains('is-open')) {
    closeAiDrawer();
  } else {
    openAiDrawer();
  }
}

function updateAiKeyField() {
  const hasKey = Boolean(ai.settings.apiKey);

  if (el.aiKeyStatus) {
    el.aiKeyStatus.textContent = hasKey ? 'Tersimpan di browser ini' : 'Belum disimpan';
  }

  if (el.aiKeyDelete) {
    el.aiKeyDelete.disabled = !hasKey;
  }
}

function openAiSettings() {
  if (!el.aiSettingsDialog) return;

  el.aiApiKey.value = ai.settings.apiKey;
  el.aiModel.value = ai.settings.model;
  el.aiRubric.value = ai.settings.rubric;
  el.aiApiKey.type = 'password';
  el.aiKeyToggle.setAttribute('aria-pressed', 'false');
  el.aiKeyToggle.setAttribute('aria-label', 'Tampilkan API key');
  updateAiKeyField();
  openDialog(el.aiSettingsDialog);

  window.setTimeout(() => {
    el.aiApiKey.focus({ preventScroll: true });
  }, 60);
}

function handleAiSettingsSubmit(event) {
  event.preventDefault();

  const key = el.aiApiKey.value.trim();
  let model = el.aiModel.value.trim().replace(/^models\//i, '');
  const rubric = el.aiRubric.value.trim().slice(0, 800) || AI_DEFAULT_RUBRIC;

  if (key && key.length < 20) {
    showToast('API key terlalu pendek', 'Tempel API key Gemini lengkap dari Google AI Studio.', 'error');
    el.aiApiKey.focus();
    return;
  }

  if (!model) model = AI_DEFAULT_MODEL;

  if (!/^[A-Za-z0-9._-]+$/.test(model)) {
    showToast('Nama model tidak valid', 'Gunakan huruf, angka, titik, atau tanda hubung. Contoh: gemini-3.5-flash-lite.', 'error');
    el.aiModel.focus();
    return;
  }

  ai.settings.apiKey = key.slice(0, 200);
  ai.settings.model = model.slice(0, 80);
  ai.settings.rubric = rubric;
  ai.lastError = '';

  const saved = saveAiSettings();
  closeDialog(el.aiSettingsDialog);
  renderAiStatus();
  updateAiInputState();

  if (saved) {
    showToast(
      'Pengaturan AI disimpan',
      key ? `Model ${ai.settings.model} siap dipakai.` : 'API key kosong. Kamu masih bisa mencatat EXP manual.'
    );
  }
}

async function loadAiModelList() {
  if (!el.aiModel || !el.aiModelList) return;

  const key = (el.aiApiKey ? el.aiApiKey.value : '').trim() || ai.settings.apiKey;

  if (!key) {
    showToast('API key masih kosong', 'Tempel API key Gemini dulu, lalu klik Muat daftar.', 'error');
    if (el.aiApiKey) el.aiApiKey.focus();
    return;
  }

  const button = el.aiModelFetch;
  if (button) {
    button.disabled = true;
    button.textContent = 'Memuat...';
  }

  try {
    const response = await fetch(`${AI_ENDPOINT}?pageSize=1000&key=${encodeURIComponent(key)}`);
    let detail = '';

    if (!response.ok) {
      try {
        const body = await response.json();
        detail = body?.error?.message || '';
      } catch (error) {
        detail = '';
      }

      throw aiError(aiHttpErrorMessage(response.status, detail));
    }

    const data = await response.json();
    const names = [];

    (Array.isArray(data?.models) ? data.models : []).forEach((item) => {
      if (!item || typeof item.name !== 'string') return;

      const methods = Array.isArray(item.supportedGenerationMethods) ? item.supportedGenerationMethods : [];
      if (!methods.includes('generateContent')) return;

      const name = item.name.replace(/^models\//i, '');
      if (!/^gemini/i.test(name)) return;
      if (/(embedding|imagen|veo|aqa|tts|image|live)/i.test(name)) return;
      if (names.includes(name)) return;

      names.push(name);
    });

    if (names.length === 0) {
      showToast('Tidak ada model teks', 'Key ini tidak punya akses ke model Gemini teks. Periksa key-mu di Google AI Studio.', 'error');
      return;
    }

    el.aiModelList.innerHTML = names.map((name) => `<option value="${escapeHtml(name)}"></option>`).join('');

    const current = el.aiModel.value.trim().replace(/^models\//i, '');
    if (!names.includes(current)) {
      const preferred = AI_MODEL_PREFERENCE.find((name) => names.includes(name));
      const fallback = names.find((name) => /flash/i.test(name)) || names[0];
      el.aiModel.value = preferred || fallback;
    }

    const available = names.slice(0, 6).join(', ');
    showToast('Daftar model dimuat', `${names.length} model tersedia (${available}${names.length > 6 ? ', ...' : ''}). Model ${el.aiModel.value} dipilih, tekan Simpan.`);
  } catch (error) {
    showToast(
      'Gagal memuat daftar model',
      error && error.aiFriendly ? error.message : 'Periksa koneksi internet lalu coba lagi.',
      'error'
    );
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = 'Muat daftar';
    }
  }
}

function toggleAiKeyVisibility() {
  if (!el.aiApiKey) return;

  const show = el.aiApiKey.type === 'password';
  el.aiApiKey.type = show ? 'text' : 'password';
  el.aiKeyToggle.setAttribute('aria-pressed', show ? 'true' : 'false');
  el.aiKeyToggle.setAttribute('aria-label', show ? 'Sembunyikan API key' : 'Tampilkan API key');
}

function deleteAiKey() {
  if (!ai.settings.apiKey) return;

  ai.settings.apiKey = '';
  ai.lastError = '';
  saveAiSettings();

  if (el.aiApiKey) {
    el.aiApiKey.value = '';
    el.aiApiKey.type = 'password';
  }

  el.aiKeyToggle.setAttribute('aria-pressed', 'false');
  updateAiKeyField();
  renderAiStatus();
  updateAiInputState();
  showToast('API key dihapus', 'Tracker tetap berjalan manual tanpa AI Coach.');
}

function clearAiChat() {
  if (ai.chat.length === 0 && ai.batches.size === 0) {
    showToast('Riwayat chat kosong', 'Belum ada percakapan AI untuk dihapus.');
    return;
  }

  el.confirmIcon.innerHTML = iconMarkup('trash');
  el.confirmTitle.textContent = 'Hapus riwayat chat?';
  el.confirmMessage.textContent = 'Percakapan AI Coach akan dihapus dari browser ini. Skill, level, EXP, dan riwayat aktivitas tidak terpengaruh.';
  el.confirmAction.textContent = 'Hapus Chat';

  confirmCallback = () => {
    ai.chat = [];
    ai.batches.clear();
    ai.lastError = '';
    saveAiChat();
    renderAiChat();
    renderAiStatus();
    updateAiInputState();
    showToast('Riwayat chat dihapus', 'Data skill dan EXP tetap aman.');
  };

  openDialog(el.confirmDialog);
}

function aiSystemPrompt() {
  const rubric = (ai.settings.rubric || AI_DEFAULT_RUBRIC).trim().slice(0, 800);

  const lines = [
    'Kamu adalah "AI Coach" di LevelUp, aplikasi tracker skill kehidupan nyata berbahasa Indonesia.',
    'Tugasmu: membaca cerita aktivitas pengguna, mencocokkannya ke skill yang ada, lalu mengusulkan EXP.',
    '',
    'ATURAN WAJIB:',
    '1. Balas hanya dengan JSON yang sesuai skema. Tanpa markdown dan tanpa teks di luar JSON.',
    '2. Jika aktivitas cocok dengan skill yang ada, isi skillId persis dari daftar. Jangan mengarang ID.',
    '3. Jika tidak ada skill yang cocok, usulkan skill baru: isi skillName, category, icon, dan createIfMissing=true. Jika pengguna hanya minta menambahkan skill tanpa aktivitas, isi exp=0.',
    `4. category harus salah satu dari: ${CATEGORIES.join(', ')}.`,
    `5. icon harus salah satu dari: ${Object.keys(ICONS).join(', ')}.`,
    `6. exp adalah bilangan bulat 0-${AI_MAX_EXP_PER_ACTION}. Untuk aktivitas gunakan minimal 1. Nilai 0 hanya untuk type "delete" atau pembuatan skill baru tanpa EXP. Jika pengguna menyebut angka EXP, pakai angka itu kecuali melebihi batas.`,
    `7. Total exp semua aksi maksimal ${AI_MAX_EXP_PER_BATCH}. Jika melebihi, perkecil secara proporsional.`,
    '8. Maksimal 10 aksi. Gabungkan beberapa aktivitas untuk skill yang sama menjadi satu aksi.',
    '9. reason: satu kalimat pendek yang menjelaskan dasar pemberian EXP.',
    '10. reply: 1-3 kalimat ramah dalam Bahasa Indonesia. Sebutkan usulan aksi secara singkat. Tanpa emoji.',
    '11. Jika tidak ada aktivitas yang jelas, kembalikan actions kosong dan minta detail di reply.',
    '12. Isi field yang tidak dipakai dengan string kosong atau false.',
    '13. Jika pengguna meminta naik level (misalnya "naikkan 2 level"), hitung exp dari data: jumlahkan sisa EXP ke level berikutnya sebanyak level yang diminta. Contoh: level 3 dengan exp 10/27, minta naik 1 level, maka exp = 17. Jangan menebak angka bulat seperti 100.',
    '14. Naik 1 level artinya tepat menyentuh level berikutnya, bukan melewatinya. Jangan memberi EXP lebih dari yang dibutuhkan kecuali pengguna menyebut aktivitas nyata yang lebih besar.',
    '15. Jangan menulis bahwa EXP sudah dicatat, ditambahkan, atau diberikan, dan jangan menulis bahwa skill baru sudah dibuat atau skill sudah dihapus. Semua masih usulan yang menunggu persetujuan; gunakan kata "usulan" dan sebutkan bahwa pengguna perlu menekan Terapkan atau Hapus Skill.',
    '16. Jika pengguna menyebut durasi, hitung exp dari pedoman: 5 menit = 1 EXP, jadi 2 jam = 24 EXP dan 4 jam = 48 EXP. Jangan memakai pengali lain.',
    '17. Kamu BOLEH mengusulkan penghapusan skill, tetapi hanya jika pengguna secara eksplisit meminta menghapus, membuang, atau mendelete skill tertentu. Gunakan type "delete", isi skillId persis dari daftar, exp 0, dan reason singkat.',
    '18. Jangan pernah mengusulkan hapus tanpa permintaan eksplisit, dan jangan mengarang skillId. Jika nama skill tidak ada di daftar, jangan buat aksi hapus; jelaskan di reply bahwa skill tidak ditemukan.',
    '19. Satu aksi delete hanya untuk satu skill. Jika pengguna menyebut beberapa skill, buat satu aksi delete per skill, maksimal 10 aksi.',
    '20. Jangan mencampur aksi delete dan exp untuk skill yang sama. Jangan memberi EXP kepada skill yang diminta dihapus.',
    '21. Untuk usulan hapus, sebutkan di reply bahwa level, EXP, dan riwayat skill akan hilang permanen, backup otomatis dibuat, dan pengguna harus menekan tombol Hapus Skill atau Terapkan untuk mengonfirmasi. Jangan menulis bahwa skill sudah dihapus.',
    '22. Untuk aksi tambah EXP, isi type "exp". Untuk aksi perubahan ikon/kategori/warna, isi type "update". Untuk aksi hapus, isi type "delete". Jangan memakai nilai type lain.',
    '23. Jika pengguna meminta menambahkan, membuat, atau menambah skill baru, buat aksi type "exp" dengan createIfMissing=true, skillId string kosong, skillName baru, category dan icon yang sesuai, serta exp=0 bila tidak ada aktivitas/EXP yang disebut. Jangan memakai skillId milik skill lain untuk aksi ini.',
    '24. Jika pengguna meminta hapus dan tambah dalam satu pesan, kembalikan dua aksi terpisah: satu "delete" untuk skill lama dan satu "exp" dengan createIfMissing=true untuk skill baru.',
    '25. Jika pengguna meminta mengganti ikon, kategori, atau warna skill yang sudah ada, buat aksi "update" dengan skillId persis dari daftar. Isi icon, category, dan color baru; biarkan field yang tidak diubah sama dengan nilai sekarang. Gunakan exp=0 dan createIfMissing=false.',
    '26. Jangan mengganti nama skill lewat aksi "update". Jika pengguna meminta ganti nama, jelaskan di reply bahwa nama diubah manual lewat Edit Skill.',
    '27. Jangan menulis bahwa ikon, kategori, atau warna sudah diganti. Semua perubahan masih usulan yang menunggu tombol Terapkan.',
    '',
    'PEDOMAN EXP DARI PENGGUNA:',
    rubric,
    '',
    'Pengingat: aplikasi hanya menampilkan usulan. Pengguna tetap harus menekan Terapkan sebelum EXP masuk.'
  ];

  if (isEnglish()) {
    lines.push(
      '',
      'BAHASA OUTPUT (WAJIB):',
      'Antarmuka LevelUp sedang memakai Bahasa Inggris. Tulis reply dan reason dalam Bahasa Inggris yang natural dan ringkas.',
      'Tetap gunakan category dan icon dari daftar di atas. Untuk skill baru, pakai skillName dalam Bahasa Inggris yang wajar.',
      'Pesan pengguna tetap boleh dalam Bahasa Indonesia; pahami isinya, lalu jawab dalam Bahasa Inggris.',
      'Jangan menerjemahkan nama skill yang sudah ada; pakai nama persis dari daftar skill.'
    );
  }

  return lines.join('\n');
}

function buildAiContents(text) {
  const contents = [];
  const recent = ai.chat.filter((message) => !message.error).slice(-6);

  recent.forEach((message) => {
    const role = message.role === 'user' ? 'user' : 'model';
    const last = contents[contents.length - 1];

    if (last && last.role === role) {
      last.parts[0].text += `\n${message.text}`;
    } else {
      contents.push({ role, parts: [{ text: message.text }] });
    }
  });

  while (contents.length > 0 && contents[0].role === 'model') {
    contents.shift();
  }

  const skillLines = state.skills.map((skill) => {
    const safeName = skill.name.replace(/\s+/g, ' ').slice(0, 32);
    const need = xpNeeded(skill.level);
    const remaining = Math.max(0, need - skill.exp);
    return `- id:${skill.id} | ${safeName} | kategori: ${skill.category} | level: ${skill.level} | exp: ${skill.exp}/${need} (kurang ${remaining} EXP untuk naik ke level ${skill.level + 1})`;
  }).join('\n');

  const contextText = [
    'Daftar skill pengguna saat ini (level, exp di dalam level, dan sisa EXP ke level berikutnya):',
    skillLines || '(belum ada skill)',
    '',
    'Aktivitas baru yang perlu dinilai:',
    text
  ].join('\n');

  const last = contents[contents.length - 1];
  if (last && last.role === 'user') {
    last.parts[0].text += `\n\n${contextText}`;
  } else {
    contents.push({ role: 'user', parts: [{ text: contextText }] });
  }

  return contents;
}

function aiError(message) {
  const error = new Error(message);
  error.aiFriendly = true;
  return error;
}

function aiHttpErrorMessage(status, detail = '') {
  let message;

  if (status === 400) {
    message = 'Permintaan ditolak Gemini (400). Periksa nama model di Pengaturan AI.';
  } else if (status === 401 || status === 403) {
    message = 'API key tidak valid atau tidak punya akses (401/403). Periksa key di Google AI Studio.';
  } else if (status === 404) {
    message = 'Model Gemini tidak ditemukan (404). Buka Pengaturan AI lalu klik "Muat daftar" untuk memilih model yang tersedia.';
  } else if (status === 429) {
    message = 'Kuota Gemini habis atau terlalu banyak permintaan (429). Coba lagi beberapa saat.';
  } else if (status === 503) {
    message = 'Server Gemini sedang kelebihan beban (503). Ini dari sisi Google, bukan aplikasimu. Biasanya pulih dalam beberapa menit, coba lagi.';
  } else if (status >= 500) {
    message = isEnglish()
      ? `The Gemini server is having problems (${status}). Try again later.`
      : `Server Gemini sedang bermasalah (${status}). Coba lagi nanti.`;
  } else {
    message = isEnglish()
      ? `Gemini returned error ${status}. Try again.`
      : `Gemini mengembalikan error ${status}. Coba lagi.`;
  }

  const cleanDetail = String(detail || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const localized = isEnglish() ? L10N.t(message) : message;
  return cleanDetail ? `${localized} Detail: ${cleanDetail}` : localized;
}

function aiSuggestedModel(detail) {
  const match = String(detail || '').match(/use\s+models\/([A-Za-z0-9._-]{1,80})/i);
  return match ? match[1] : '';
}

function stripCodeFence(text) {
  const trimmed = String(text || '').trim();
  const match = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return match ? match[1].trim() : trimmed;
}

async function aiGenerateRequest(model, key, payload) {
  const url = `${AI_ENDPOINT}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), AI_REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (response.ok) return { ok: true, response };

    let detail = '';
    try {
      const errorBody = await response.json();
      detail = errorBody?.error?.message || '';
    } catch (error) {
      detail = '';
    }

    return { ok: false, status: response.status, detail };
  } catch (error) {
    if (error && error.name === 'AbortError') {
      throw aiError('Gemini tidak merespons dalam 45 detik. Periksa koneksi lalu coba lagi.');
    }
    throw aiError('Tidak bisa menghubungi Gemini. Periksa koneksi internet dan coba lagi.');
  } finally {
    window.clearTimeout(timer);
  }
}

async function requestAiReply(text) {
  const key = ai.settings.apiKey.trim();
  if (!key) throw aiError('API key belum diatur. Buka Pengaturan AI untuk menambahkan key.');

  let model = (ai.settings.model || AI_DEFAULT_MODEL)
    .trim()
    .replace(/^models\//i, '');

  const payload = {
    systemInstruction: {
      parts: [{ text: aiSystemPrompt() }]
    },
    contents: buildAiContents(text),
    generationConfig: {
      temperature: 0.4,
      responseMimeType: 'application/json',
      responseSchema: AI_RESPONSE_SCHEMA
    }
  };

  const tried = new Set();
  let result;
  let attempts = 0;
  let retryIndex = 0;

  while (attempts < 5) {
    attempts += 1;
    tried.add(model);
    result = await aiGenerateRequest(model, key, payload);

    if (result.ok) break;

    const suggested = aiSuggestedModel(result.detail);
    if (result.status === 404 && suggested && !tried.has(suggested)) {
      ai.retryNote = '';
      model = suggested;
      continue;
    }

    if (AI_RETRYABLE_STATUS.includes(result.status) && retryIndex < AI_RETRY_DELAYS.length) {
      const delay = AI_RETRY_DELAYS[retryIndex];
      retryIndex += 1;
      ai.retryNote = `Gemini sedang sibuk. Mencoba ulang (${retryIndex}/${AI_RETRY_DELAYS.length})...`;
      renderAiStatus();
      await new Promise((resolve) => window.setTimeout(resolve, delay));
      continue;
    }

    ai.retryNote = '';
    throw aiError(aiHttpErrorMessage(result.status, result.detail));
  }

  ai.retryNote = '';

  if (!result || !result.ok) {
    throw aiError(aiHttpErrorMessage(result ? result.status : 0, result ? result.detail : ''));
  }

  if (model !== ai.settings.model) {
    ai.settings.model = model;
    saveAiSettings();
    if (el.aiModel) el.aiModel.value = model;
    renderAiStatus();
    showToast('Model Gemini diperbarui', `Model sebelumnya sudah tidak tersedia. Sekarang memakai ${model}.`);
  }

  const response = result.response;

  let data;

  try {
    data = await response.json();
  } catch (error) {
    throw aiError('Balasan Gemini tidak bisa dibaca. Coba lagi.');
  }

  const blockReason = data?.promptFeedback?.blockReason;
  const raw = (data?.candidates?.[0]?.content?.parts || [])
    .map((part) => part && typeof part.text === 'string' ? part.text : '')
    .filter(Boolean)
    .join('');

  if (!raw.trim()) {
    if (blockReason) throw aiError(`Gemini menolak memproses pesan (${blockReason}). Coba tulis dengan kata lain.`);
    throw aiError('Gemini mengirim balasan kosong. Coba lagi.');
  }

  let parsed;

  try {
    parsed = JSON.parse(stripCodeFence(raw));
  } catch (error) {
    throw aiError('Balasan AI tidak sesuai format. Coba kirim ulang pesanmu.');
  }

  const sanitized = sanitizeAiReply(parsed);
  if (!sanitized) throw aiError('Format usulan AI tidak valid. Tidak ada data yang diubah.');

  return sanitized;
}

function sanitizeAiReply(parsed) {
  if (!parsed || typeof parsed !== 'object') return null;

  const reply = (typeof parsed.reply === 'string' ? parsed.reply.trim() : '').slice(0, 1200);
  const rawActions = Array.isArray(parsed.actions) ? parsed.actions : [];
  const actions = [];
  const deleteIds = new Set();
  const deleteNames = new Set();
  const newNames = new Set();
  const updateIds = new Set();
  let budget = AI_MAX_EXP_PER_BATCH;

  rawActions.slice(0, AI_MAX_ACTIONS * 2).forEach((item) => {
    if (actions.length >= AI_MAX_ACTIONS) return;
    if (!item || typeof item !== 'object') return;

    const type = item.type === 'delete'
      ? 'delete'
      : item.type === 'update' || item.type === 'edit'
        ? 'update'
        : 'exp';
    const reason = (typeof item.reason === 'string' ? item.reason.trim() : '')
      .replace(/\s+/g, ' ')
      .slice(0, 160);
    const skillId = typeof item.skillId === 'string' ? item.skillId.trim() : '';
    const rawName = typeof item.skillName === 'string'
      ? item.skillName.trim().replace(/\s+/g, ' ').slice(0, 32)
      : '';
    const nameMatch = rawName
      ? state.skills.find((entry) => entry.name.toLowerCase() === rawName.toLowerCase()) || null
      : null;
    const createRequested = item.createIfMissing === true || item.type === 'create';
    const wantsNew = type === 'exp' && createRequested && Boolean(rawName) && !nameMatch;
    const skill = wantsNew ? null : (skillId ? getSkill(skillId) : null) || nameMatch;

    if (type === 'delete') {
      if (!skill || deleteIds.has(skill.id)) return;

      deleteIds.add(skill.id);
      deleteNames.add(skill.name.toLowerCase());
      actions.push({
        type: 'delete',
        skillId: skill.id,
        skillName: skill.name,
        isNew: false,
        icon: skill.icon,
        color: skill.color,
        category: skill.category,
        exp: 0,
        level: skill.level,
        expBefore: skill.exp,
        reason: reason || (isEnglish() ? `Remove ${skill.name}` : `Hapus ${skill.name}`)
      });
      return;
    }

    if (type === 'update') {
      if (!skill || deleteIds.has(skill.id) || updateIds.has(skill.id)) return;

      const nextIcon = ICONS[item.icon] ? item.icon : skill.icon;
      const nextCategory = CATEGORIES.includes(item.category) ? item.category : skill.category;
      const nextColor = COLORS[item.color] ? item.color : skill.color;
      const changes = [];

      if (nextIcon !== skill.icon) changes.push('icon');
      if (nextCategory !== skill.category) changes.push('category');
      if (nextColor !== skill.color) changes.push('color');
      if (changes.length === 0) return;

      updateIds.add(skill.id);
      actions.push({
        type: 'update',
        skillId: skill.id,
        skillName: skill.name,
        isNew: false,
        icon: nextIcon,
        color: nextColor,
        category: nextCategory,
        previous: { icon: skill.icon, category: skill.category, color: skill.color },
        changes,
        exp: 0,
        level: skill.level,
        expBefore: skill.exp,
        reason: reason || (isEnglish() ? `Update ${skill.name}` : `Perbarui ${skill.name}`)
      });
      return;
    }

    const requested = Math.round(Number(item.exp));
    const requestedExp = Number.isFinite(requested) && requested > 0 ? requested : 0;

    /* Skill baru boleh dibuat tanpa EXP (exp 0) saat pengguna hanya minta menambah skill. */
    if (requestedExp > 0 && budget <= 0) return;

    const exp = Math.min(requestedExp, AI_MAX_EXP_PER_ACTION, Math.max(0, budget));

    if (!skill) {
      if (!wantsNew) return;
      if (newNames.has(rawName.toLowerCase())) return;
      if (deleteNames.has(rawName.toLowerCase())) return;
      if (state.skills.some((entry) => entry.name.toLowerCase() === rawName.toLowerCase())) return;

      newNames.add(rawName.toLowerCase());

      const category = CATEGORIES.includes(item.category) ? item.category : 'Lainnya';
      const fallback = AI_CATEGORY_STYLE[category] || AI_CATEGORY_STYLE.Lainnya;
      const newReason = exp > 0
        ? (isEnglish() ? `New activity: ${rawName}` : `Aktivitas baru: ${rawName}`)
        : (isEnglish() ? `New skill: ${rawName}` : `Skill baru: ${rawName}`);

      actions.push({
        type: 'exp',
        skillId: null,
        skillName: rawName,
        isNew: true,
        icon: ICONS[item.icon] ? item.icon : fallback.icon,
        color: COLORS[item.color] ? item.color : fallback.color,
        category,
        exp,
        reason: reason || newReason
      });
    } else {
      if (exp < 1) return;

      actions.push({
        type: 'exp',
        skillId: skill.id,
        skillName: skill.name,
        isNew: false,
        icon: skill.icon,
        color: skill.color,
        category: skill.category,
        exp,
        reason: reason || (isEnglish() ? 'Logged via AI Coach' : 'Aktivitas tercatat lewat AI Coach')
      });
    }

    budget -= exp;
  });

  /* Satu skill tidak boleh menerima EXP dan dihapus dalam usulan yang sama. */
  const cleanActions = actions.filter((action) => {
    if (action.type === 'delete') return true;
    if (action.type === 'update' && deleteIds.has(action.skillId)) return false;
    if (deleteIds.has(action.skillId)) return false;
    if (action.isNew && deleteNames.has(action.skillName.toLowerCase())) return false;
    return true;
  });

  if (!reply && cleanActions.length === 0) {
    return {
      reply: isEnglish()
        ? 'I could not find an activity or a skill that matches. Try mentioning the skill name exactly, for example "delete skill Reading" or "change the icon of skill Reading".'
        : 'Aku belum menemukan aktivitas atau skill yang cocok. Coba sebut nama skill dengan persis, misalnya "hapus skill Membaca Buku" atau "ganti ikon skill Membaca Buku".',
      actions: []
    };
  }

  const onlyDeletes = cleanActions.length > 0 && cleanActions.every((action) => action.type === 'delete');
  const onlyUpdates = cleanActions.length > 0 && cleanActions.every((action) => action.type === 'update');
  const hasDeletes = cleanActions.some((action) => action.type === 'delete');
  const hasUpdates = cleanActions.some((action) => action.type === 'update');

  return {
    reply: reply || (onlyDeletes
      ? (isEnglish()
        ? 'Here is the skill removal proposal. Review it and confirm before anything is deleted.'
        : 'Ini usulan hapus skill. Periksa dulu dan konfirmasi sebelum ada yang dihapus.')
      : onlyUpdates
        ? (isEnglish()
          ? 'Here is the skill detail update proposal. Review it before applying.'
          : 'Ini usulan perubahan detail skill. Periksa dulu sebelum diterapkan.')
        : hasDeletes || hasUpdates
          ? (isEnglish()
            ? 'Here is the mixed proposal with EXP, skill changes, or deletion. Review it before applying.'
            : 'Ini usulan gabungan EXP, perubahan detail, atau hapus skill. Periksa dulu sebelum diterapkan.')
          : (isEnglish()
            ? 'Here is the EXP proposal from your activities. Review it before applying.'
            : 'Ini usulan EXP dari aktivitasmu. Periksa dulu sebelum diterapkan.')),
    actions: cleanActions
  };
}

function detectLevelUpLevels(text) {
  const normalized = String(text || '')
    .toLowerCase()
    .replace(/\s+/g, ' ');

  if (!normalized) return 0;

  const words = { satu: 1, one: 1, dua: 2, two: 2, tiga: 3, three: 3 };
  const parse = (raw) => {
    if (/^\d{1,2}$/.test(raw)) return Math.min(99, Math.max(1, Number(raw)));
    return words[raw] || 0;
  };
  const numberPattern = '(\\d{1,2}|satu|one|dua|two|tiga|three)';
  const verbPattern = '(?:naik(?:kan|in)?|menaikkan|raise|increase|level\\s*up|up)';

  const before = normalized.match(new RegExp(`${verbPattern}\\s*(?:by|sebanyak|sampai)?\\s*${numberPattern}\\s*(?:level|lvl)`));
  if (before) return parse(before[1]);

  const after = normalized.match(new RegExp(`${verbPattern}\\s*(?:skill\\s*)?(?:level|lvl)(?:nya)?\\s*(?:by|sebanyak)?\\s*${numberPattern}`));
  if (after) return parse(after[1]);

  if (/(?:naik(?:kan|in)?|menaikkan|raise)\s*(?:skill\s*)?(?:level|lvl)/.test(normalized)) return 1;
  if (/\blevel\s*up\b/.test(normalized)) return 1;

  return 0;
}

function applyLevelUpCorrection(result, text) {
  const levels = detectLevelUpLevels(text);

  if (!levels || !result || !Array.isArray(result.actions) || result.actions.length !== 1) {
    return result;
  }

  const action = result.actions[0];
  if (action.type === 'delete' || action.type === 'update') return result;
  const skill = action.skillId ? getSkill(action.skillId) : null;
  if (!skill) return result;

  const need = xpNeeded(skill.level);
  const exact = expToReachLevel(skill.level, skill.exp, levels);
  if (exact <= 0) return result;

  const capped = Math.min(AI_MAX_EXP_PER_ACTION, exact);
  const partial = capped < exact;
  const exp = Math.max(1, capped);

  if (action.exp === exp) return result;

  action.exp = exp;
  action.reason = (isEnglish()
    ? (partial
      ? `Raising ${levels} level${levels === 1 ? '' : 's'} takes ${exact} EXP, capped at ${exp} EXP per action.`
      : `Raising ${levels} level${levels === 1 ? '' : 's'} from level ${skill.level}: exactly ${exp} EXP needed (${skill.exp}/${need}).`)
    : (partial
      ? `Naik ${levels} level butuh ${exact} EXP, dibatasi ${exp} EXP per aksi.`
      : `Naik ${levels} level dari level ${skill.level}: butuh tepat ${exp} EXP (${skill.exp}/${need}).`)
  ).slice(0, 160);

  result.reply = isEnglish()
    ? (partial
      ? `Raising ${levels} level${levels === 1 ? '' : 's'} from ${skill.name} takes ${exact} EXP, but one action is capped at ${exp} EXP. Apply a few times to finish it.`
      : `Raising ${levels} level${levels === 1 ? '' : 's'} from ${skill.name} takes exactly ${exp} EXP (currently ${skill.exp}/${need}). Here is the proposal.`)
    : (partial
      ? `Naik ${levels} level dari ${skill.name} butuh ${exact} EXP, tapi satu aksi dibatasi ${exp} EXP. Terapkan beberapa kali untuk menuntaskannya.`
      : `Naik ${levels} level dari ${skill.name} butuh tepat ${exp} EXP (sekarang ${skill.exp}/${need}). Ini usulannya.`);

  result.corrected = true;
  return result;
}

function createSkillFromAi(action) {
  const now = Date.now();
  const skill = {
    id: uid(),
    name: action.skillName,
    icon: action.icon,
    category: action.category,
    color: action.color,
    level: 1,
    exp: 0,
    totalExp: 0,
    createdAt: now,
    updatedAt: now
  };

  state.skills.unshift(skill);
  state.history.unshift({
    id: uid(),
    type: 'created',
    skillId: skill.id,
    skillName: skill.name,
    icon: skill.icon,
    color: skill.color,
    amount: 0,
    levelsGained: 0,
    fromLevel: 1,
    toLevel: 1,
    at: now,
    source: 'ai',
    note: 'Dibuat lewat AI Coach'
  });

  return skill;
}

function applyExpToSkill(skill, amount, note) {
  const fromLevel = skill.level;
  const result = simulateExp(skill.level, skill.exp, amount);
  const now = Date.now();

  skill.level = result.level;
  skill.exp = result.exp;
  skill.totalExp = totalExpFor(result.level, result.exp);
  skill.updatedAt = now;

  state.history.unshift({
    id: uid(),
    type: 'exp',
    skillId: skill.id,
    skillName: skill.name,
    icon: skill.icon,
    color: skill.color,
    amount,
    levelsGained: result.gained,
    fromLevel,
    toLevel: result.level,
    at: now,
    source: 'ai',
    note: note || 'Dicatat lewat AI Coach'
  });

  return { fromLevel, result, amount };
}

function applyAiBatch(batchId) {
  const batch = ai.batches.get(batchId);
  if (!batch || batch.state !== 'pending' || batch.actions.length === 0) return;

  const backupOK = writeAutoBackup('sebelum AI Coach');
  const overallBefore = overallFromExp(totalStateExp(state));
  const titleBefore = titleForLevel(overallBefore.level);
  const results = [];
  const deletedNames = [];
  const createdNames = [];
  const updatedNames = [];
  const updatedIds = [];
  let createdCount = 0;

  const expActions = batch.actions.filter((action) => action.type === 'exp');
  const updateActions = batch.actions.filter((action) => action.type === 'update');
  const deleteActions = batch.actions.filter((action) => action.type === 'delete');

  expActions.forEach((action) => {
    let skill = action.skillId ? getSkill(action.skillId) : null;

    if (!skill) {
      skill = state.skills.find((entry) => entry.name.toLowerCase() === action.skillName.toLowerCase()) || null;
    }

    /* Skill baru tanpa EXP: cukup dibuat, tanpa menambah entri EXP 0. */
    if (!skill && action.isNew && action.exp < 1) {
      skill = createSkillFromAi(action);
      createdCount += 1;
      createdNames.push(skill.name);
      results.push({
        skill,
        fromLevel: 1,
        amount: 0,
        result: { gained: 0, level: 1, exp: 0 }
      });
      return;
    }

    if (!skill && action.isNew) {
      skill = createSkillFromAi(action);
      createdCount += 1;
      createdNames.push(skill.name);
    }

    if (!skill) return;

    const outcome = applyExpToSkill(skill, action.exp, action.reason);
    results.push({ skill, ...outcome });
  });

  updateActions.forEach((action) => {
    let skill = action.skillId ? getSkill(action.skillId) : null;

    if (!skill) {
      skill = state.skills.find((entry) => entry.name.toLowerCase() === action.skillName.toLowerCase()) || null;
    }

    if (!skill) return;

    const nextIcon = ICONS[action.icon] ? action.icon : skill.icon;
    const nextCategory = CATEGORIES.includes(action.category) ? action.category : skill.category;
    const nextColor = COLORS[action.color] ? action.color : skill.color;

    if (nextIcon === skill.icon && nextCategory === skill.category && nextColor === skill.color) return;

    skill.icon = nextIcon;
    skill.category = nextCategory;
    skill.color = nextColor;
    skill.updatedAt = Date.now();

    state.history.forEach((entry) => {
      if (entry.skillId === skill.id) {
        entry.icon = skill.icon;
        entry.color = skill.color;
      }
    });

    updatedNames.push(skill.name);
    updatedIds.push(skill.id);
  });

  deleteActions.forEach((action) => {
    let skill = action.skillId ? getSkill(action.skillId) : null;

    if (!skill) {
      skill = state.skills.find((entry) => entry.name.toLowerCase() === action.skillName.toLowerCase()) || null;
    }

    if (!skill) return;

    const removedName = skill.name;
    state.skills = state.skills.filter((entry) => entry.id !== skill.id);
    state.history = state.history.filter((entry) => entry.skillId !== skill.id);
    deletedNames.push(removedName);
  });

  if (results.length === 0 && deletedNames.length === 0 && updatedNames.length === 0) {
    batch.state = 'dismissed';
    renderAiChat();
    showToast('Usulan tidak bisa diterapkan', 'Skill tujuan tidak ditemukan. Coba minta AI lagi.', 'error');
    return;
  }

  if (createdCount > 0 || updatedNames.length > 0) {
    ui.search = '';
    ui.sort = 'recent';
    if (el.skillSearch) el.skillSearch.value = '';
    if (el.sortSelect) el.sortSelect.value = 'recent';
  }

  trimHistory();
  saveState();

  batch.state = 'applied';
  batch.appliedAt = Date.now();
  batch.totalExp = results.reduce((sum, item) => sum + item.amount, 0);
  batch.deletedCount = deletedNames.length;
  batch.deletedNames = deletedNames.slice();
  batch.createdCount = createdCount;
  batch.createdNames = createdNames.slice();
  batch.updatedCount = updatedNames.length;
  batch.updatedNames = updatedNames.slice();

  const best = results
    .filter((item) => item.result.gained > 0)
    .sort((a, b) => b.result.gained - a.result.gained)[0] || null;

  ui.highlightId = best
    ? best.skill.id
    : (results[0] ? results[0].skill.id : (updatedIds[0] || null));

  const totalExpAfter = totalStateExp(state);
  const overallAfter = overallFromExp(totalExpAfter);
  const titleAfter = titleForLevel(overallAfter.level);
  const titleUnlock = titleAfter.name !== titleBefore.name && overallAfter.level > overallBefore.level
    ? { ...titleAfter, reachedAt: overallAfter.level }
    : null;

  renderAll();

  const totalApplied = batch.totalExp;
  const skillCount = new Set(
    results.filter((item) => item.amount > 0).map((item) => item.skill.id)
  ).size;
  const deletedCount = deletedNames.length;
  const updatedCount = updatedNames.length;
  const backupId = backupOK ? ' Backup otomatis tersedia.' : ' Backup otomatis gagal dibuat.';
  const backupEn = backupOK ? ' An automatic backup is available.' : ' The automatic backup failed.';
  const partsId = [];
  const partsEn = [];

  if (skillCount > 0) {
    partsId.push(`${skillCount} skill diperbarui`);
    partsEn.push(`${skillCount} skill${skillCount === 1 ? '' : 's'} updated`);
  }
  if (createdCount > 0) {
    partsId.push(`${createdCount} skill baru`);
    partsEn.push(`${createdCount} new skill${createdCount === 1 ? '' : 's'}`);
  }
  if (updatedCount > 0) {
    partsId.push(`${updatedCount} detail skill diubah`);
    partsEn.push(`${updatedCount} skill detail${updatedCount === 1 ? '' : 's'} changed`);
  }
  if (deletedCount > 0) {
    partsId.push(`${deletedCount} skill dihapus`);
    partsEn.push(`${deletedCount} skill${deletedCount === 1 ? '' : 's'} deleted`);
  }
  if (!backupOK) {
    partsId.push('backup otomatis gagal');
    partsEn.push('automatic backup failed');
  }

  if (totalApplied > 0) {
    showToast(
      `AI Coach mencatat ${formatNumber(totalApplied)} EXP`,
      `${partsId.join(' · ')}.`,
      'success',
      {
        title: `AI Coach logged ${formatNumber(totalApplied)} EXP`,
        message: `${partsEn.join(' · ')}.`
      }
    );
  } else if (deletedCount > 0) {
    const names = deletedNames.join(', ');
    const createdId = createdCount > 0 ? ` ${createdNames.join(', ')} ditambahkan di Level 1.` : '';
    const createdEn = createdCount > 0 ? ` ${createdNames.join(', ')} added at Level 1.` : '';
    const updatedId = updatedCount > 0 ? ` ${updatedNames.join(', ')} sudah memakai detail baru.` : '';
    const updatedEn = updatedCount > 0 ? ` ${updatedNames.join(', ')} ${updatedCount === 1 ? 'now uses' : 'now use'} the new details.` : '';

    showToast(
      `AI Coach menghapus ${deletedCount} skill`,
      `${names} sudah keluar dari arsenal.${createdId}${updatedId}${backupId}`,
      'success',
      {
        title: `AI Coach deleted ${deletedCount} skill${deletedCount === 1 ? '' : 's'}`,
        message: `${names} removed from your arsenal.${createdEn}${updatedEn}${backupEn}`
      }
    );
  } else if (updatedCount > 0) {
    const names = updatedNames.join(', ');
    const createdId = createdCount > 0 ? ` ${createdNames.join(', ')} ditambahkan di Level 1.` : '';
    const createdEn = createdCount > 0 ? ` ${createdNames.join(', ')} added at Level 1.` : '';

    showToast(
      'Skill diperbarui',
      `${names} sudah memakai detail baru.${createdId}`,
      'success',
      {
        title: 'Skill updated',
        message: `${names} ${updatedCount === 1 ? 'now uses' : 'now use'} the new details.${createdEn}`
      }
    );
  } else if (createdCount > 0) {
    const names = createdNames.join(', ');

    showToast(
      'Skill baru ditambahkan',
      `${names} mulai di Level 1.`,
      'success',
      {
        title: createdCount === 1 ? 'New skill added' : 'New skills added',
        message: `${names} ${createdCount === 1 ? 'starts' : 'start'} at Level 1.`
      }
    );
  }

  if (best) {
    window.setTimeout(() => {
      showLevelUp(best.skill, best.fromLevel, best.result, titleUnlock);
    }, 220);
  } else if (titleUnlock) {
    showToast(
      `Gelar baru: ${titleUnlock.name}`,
      `Level keseluruhan ${titleUnlock.reachedAt} · ${titleUnlock.note}`
    );
  }
}

function dismissAiBatch(batchId) {
  const batch = ai.batches.get(batchId);
  if (!batch || batch.state !== 'pending') return;

  batch.state = 'dismissed';
  batch.dismissedAt = Date.now();
  renderAiChat();

  showToast(
    'Usulan dibatalkan',
    'Tidak ada level, EXP, atau skill yang berubah.',
    'success',
    { title: 'Proposal cancelled', message: 'No level, EXP, or skill was changed.' }
  );
}

async function handleAiSubmit(event) {
  event.preventDefault();
  if (ai.loading) return;

  const text = el.aiInput.value.trim();
  if (!text) {
    updateAiInputState();
    return;
  }

  if (!ai.settings.apiKey) {
    showToast('API key belum diatur', 'Tambahkan API key Gemini dulu agar AI bisa mengusulkan EXP.', 'error');
    openAiSettings();
    return;
  }

  const payload = text.slice(0, AI_MAX_INPUT);

  ai.lastError = '';
  ai.retryNote = '';
  ai.lastUserText = payload;
  el.aiInput.value = '';
  pushAiMessage('user', payload);

  ai.loading = true;
  updateAiInputState();
  renderAiStatus();
  renderAiChat();

  try {
    const result = applyLevelUpCorrection(await requestAiReply(payload), payload);
    const message = pushAiMessage('model', result.reply, { save: false });

    if (result.actions.length > 0) {
      ai.batches.set(message.id, {
        id: message.id,
        actions: result.actions,
        state: 'pending',
        createdAt: Date.now()
      });
    }

    saveAiChat();
  } catch (error) {
    const message = error && error.aiFriendly
      ? error.message
      : 'Terjadi kesalahan saat menghubungi Gemini. Coba lagi.';

    ai.lastError = message;
    pushAiMessage('model', message, { error: true });
  } finally {
    ai.loading = false;
    updateAiInputState();
    renderAiChat();
    renderAiStatus();
    saveAiChat();
  }
}

function handleAiClick(event) {
  const suggestion = event.target.closest('[data-ai-suggest]');
  if (suggestion) {
    if (!el.aiInput) return;

    el.aiInput.value = suggestion.dataset.aiSuggest || '';
    updateAiInputState();
    el.aiInput.focus({ preventScroll: true });
    return;
  }

  const trigger = event.target.closest('[data-ai-action]');
  if (!trigger) return;

  const action = trigger.dataset.aiAction;

  if (action === 'settings') {
    openAiSettings();
  } else if (action === 'apply') {
    applyAiBatch(trigger.dataset.batchId);
  } else if (action === 'dismiss') {
    dismissAiBatch(trigger.dataset.batchId);
  }
}

/* =========================================================
   EVENTS
   ========================================================= */

function bindEvents() {
  if (el.langSwitch) {
    el.langSwitch.addEventListener('click', (event) => {
      const button = event.target.closest('[data-lang-choice]');
      if (!button) return;
      const next = button.dataset.langChoice === 'en' ? 'en' : 'id';
      if (next === L10N.lang) return;
      applyLanguage(next);
    });
  }

  el.skillSearch.addEventListener('input', () => {
    ui.search = el.skillSearch.value;
    renderSkills();
  });

  el.sortSelect.addEventListener('change', () => {
    ui.sort = el.sortSelect.value;
    renderSkills();
  });

  if (el.chartSkill) {
    el.chartSkill.addEventListener('change', () => {
      ui.chartSkillId = el.chartSkill.value;
      renderStatistics();
    });
  }

  if (el.chartRange) {
    el.chartRange.addEventListener('click', (event) => {
      const button = event.target.closest('[data-chart-range]');
      if (!button) return;
      const range = button.dataset.chartRange;
      if (!CHART_RANGES[range] || ui.chartRange === range) return;
      ui.chartRange = range;
      renderStatistics();
    });
  }

  if (el.calendarPrev) {
    el.calendarPrev.addEventListener('click', () => navigateCalendarMonth(-1));
  }

  if (el.calendarNext) {
    el.calendarNext.addEventListener('click', () => navigateCalendarMonth(1));
  }

  if (el.calendarToday) {
    el.calendarToday.addEventListener('click', goToCalendarToday);
  }

  if (el.calendarGrid) {
    el.calendarGrid.addEventListener('click', (event) => {
      const button = event.target.closest('[data-calendar-date]');
      if (!button) return;
      selectCalendarDate(button.dataset.calendarDate);
    });
  }

  window.addEventListener('resize', fitChartTicks);

  el.skillName.addEventListener('input', () => {
    el.nameCount.textContent = `${el.skillName.value.length} / 32`;
    if (el.nameError.textContent) setNameError('');
  });

  el.skillForm.addEventListener('submit', handleSkillSubmit);
  el.expForm.addEventListener('submit', handleExpSubmit);

  el.expAmount.addEventListener('input', () => {
    updateExpPreview();
  });

  el.expQuick.addEventListener('click', (event) => {
    const button = event.target.closest('[data-amount]');
    if (!button) return;
    el.expAmount.value = button.dataset.amount;
    updateExpPreview();
    el.expAmount.focus();
  });

  el.importFileInput.addEventListener('change', handleImportFile);

  el.importDialog.addEventListener('change', (event) => {
    const input = event.target.closest('input[name="importMode"]');
    if (input) setImportMode(input.value);
  });

  el.importConfirm.addEventListener('click', applyImport);

  el.confirmAction.addEventListener('click', () => {
    const callback = confirmCallback;
    confirmCallback = null;
    closeDialog(el.confirmDialog);
    if (typeof callback === 'function') callback();
  });

  el.levelUpClose.addEventListener('click', closeLevelUp);

  if (el.aiTrigger) el.aiTrigger.addEventListener('click', toggleAiDrawer);
  if (el.aiCloseBtn) el.aiCloseBtn.addEventListener('click', closeAiDrawer);
  if (el.aiScrim) el.aiScrim.addEventListener('click', closeAiDrawer);
  if (el.aiSettingsBtn) el.aiSettingsBtn.addEventListener('click', openAiSettings);
  if (el.aiClearBtn) el.aiClearBtn.addEventListener('click', clearAiChat);
  if (el.aiKeyToggle) el.aiKeyToggle.addEventListener('click', toggleAiKeyVisibility);
  if (el.aiModelFetch) el.aiModelFetch.addEventListener('click', loadAiModelList);
  if (el.aiKeyDelete) el.aiKeyDelete.addEventListener('click', deleteAiKey);
  if (el.aiSettingsForm) el.aiSettingsForm.addEventListener('submit', handleAiSettingsSubmit);

  if (el.aiForm) el.aiForm.addEventListener('submit', handleAiSubmit);

  if (el.aiInput) {
    el.aiInput.addEventListener('input', updateAiInputState);
    el.aiInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        if (el.aiSend && !el.aiSend.disabled) el.aiForm.requestSubmit();
      }
    });
  }

  document.addEventListener('click', handleAiClick);
  document.addEventListener('click', handleActionClick);

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.card-menu-wrap')) closeAllCardMenus();
  });

  document.addEventListener('keydown', handleKeydown);

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) {
        document.body.classList.remove('dialog-open');
      }
      if (dialog === el.confirmDialog) confirmCallback = null;
      if (dialog === el.importDialog) ui.pendingImport = null;
      if (dialog === el.levelUpDialog) {
        window.clearTimeout(levelUpTimer);
        levelUpTimer = null;
        spawnConfetti(null);
      }
    });

    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) closeDialog(dialog);
    });
  });

  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.addEventListener('click', () => setActiveNav(link.dataset.nav));
  });

  initNavObserver();
}

function handleActionClick(event) {
  const closeButton = event.target.closest('[data-close]');
  if (closeButton) {
    const dialog = closeButton.closest('dialog');
    if (dialog) closeDialog(dialog);
    return;
  }

  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;

  const action = trigger.dataset.action;
  const card = trigger.closest('[data-skill-id]');
  const skillId = trigger.dataset.id || (card ? card.dataset.skillId : null);

  if (action === 'toggle-menu') {
    toggleCardMenu(trigger);
    return;
  }

  closeAllCardMenus();

  if (action === 'add-skill') {
    openSkillDialog();
  } else if (action === 'add-exp') {
    if (skillId) openExpDialog(skillId);
  } else if (action === 'edit-skill') {
    const skill = getSkill(skillId);
    if (skill) openSkillDialog(skill);
  } else if (action === 'delete-skill') {
    const skill = getSkill(skillId);
    if (skill) openDeleteConfirm(skill);
  } else if (action === 'clear-search') {
    clearSearch();
  } else if (action === 'focus-search') {
    focusSkillSearch();
  } else if (action === 'export-data') {
    exportData();
  } else if (action === 'import-data') {
    el.importFileInput.value = '';
    el.importFileInput.click();
  } else if (action === 'restore-backup') {
    openRestoreConfirm();
  }
}

function handleKeydown(event) {
  if (event.key === 'Escape') {
    closeAllCardMenus();

    if (
      el.aiDrawer &&
      el.aiDrawer.classList.contains('is-open') &&
      !document.querySelector('dialog[open]')
    ) {
      closeAiDrawer();
      return;
    }
  }

  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (document.querySelector('dialog[open]')) return;

  const target = event.target;
  const isTyping = target instanceof Element &&
    target.matches('input, textarea, select, [contenteditable="true"]');

  if (event.key === '/' && !isTyping) {
    event.preventDefault();
    focusSkillSearch();
    return;
  }

  if ((event.key === 'n' || event.key === 'N') && !isTyping) {
    event.preventDefault();
    openSkillDialog();
  }
}

function initNavObserver() {
  if (!('IntersectionObserver' in window)) return;

  const sections = ['overview', 'skills', 'activity', 'statistics', 'calendar']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveNav(entry.target.id);
    });
  }, {
    rootMargin: '-24% 0px -58% 0px',
    threshold: 0
  });

  sections.forEach((section) => observer.observe(section));
}

function setActiveNav(id) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === id);
  });
}

function toggleCardMenu(button) {
  const wrap = button.closest('.card-menu-wrap');
  if (!wrap) return;
  const menu = wrap.querySelector('.card-menu');
  if (!menu) return;

  const wasHidden = menu.hidden;
  closeAllCardMenus();

  if (wasHidden) {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
  }
}

function closeAllCardMenus() {
  document.querySelectorAll('.card-menu').forEach((menu) => {
    if (!menu.hidden) menu.hidden = true;
    const button = menu.closest('.card-menu-wrap')?.querySelector('.card-menu-toggle, .card-menu-btn');
    if (button) button.setAttribute('aria-expanded', 'false');
  });
}

function focusSkillSearch() {
  setActiveNav('skills');
  const section = document.getElementById('skills');
  if (section) {
    section.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  window.setTimeout(() => {
    el.skillSearch.focus({ preventScroll: true });
  }, reducedMotion ? 0 : 380);
}

function clearSearch() {
  ui.search = '';
  el.skillSearch.value = '';
  renderSkills();
  el.skillSearch.focus();
}

function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeDialog(dialog) {
  if (!dialog || !dialog.open) return;
  dialog.close();
}

/* =========================================================
   SKILL DIALOG
   ========================================================= */

function openSkillDialog(skill = null) {
  const editing = Boolean(skill);

  ui.editingId = editing ? skill.id : null;
  ui.selectedIcon = editing ? skill.icon : 'book';
  ui.selectedColor = editing ? skill.color : 'cyan';

  el.skillForm.reset();
  el.skillName.value = editing ? skill.name : '';
  el.skillCategory.value = editing ? skill.category : 'Kognitif';
  el.nameCount.textContent = `${el.skillName.value.length} / 32`;
  setNameError('');

  el.skillDialogTitle.textContent = editing ? 'Edit Skill' : 'Temukan Skill Baru';
  el.skillDialogSub.textContent = editing
    ? 'Perbarui detail skill tanpa menghilangkan level dan EXP-mu.'
    : 'Pilih kemampuan yang ingin kamu tingkatkan di dunia nyata.';
  el.skillSubmit.querySelector('span').textContent = editing ? 'Simpan Perubahan' : 'Mulai dari Level 1';

  const kicker = el.skillDialog.querySelector('.section-kicker');
  if (kicker) {
    kicker.innerHTML = `<span>${editing ? '~' : '+'}</span> // ${editing ? 'EDIT QUEST' : 'NEW QUEST'}`;
  }

  if (editing) {
    el.skillFormNote.innerHTML = `
      <span class="modal-note-icon">${iconMarkup('pencil', 'icon')}</span>
      <p>Level <strong>${skill.level}</strong> dan EXP <strong>${formatNumber(skill.exp)} / ${formatNumber(xpNeeded(skill.level))}</strong> tetap tersimpan. Perubahan nama juga memperbarui quest log.</p>
    `;
  } else {
    el.skillFormNote.innerHTML = `
      <span class="modal-note-icon">${iconMarkup('bolt', 'icon')}</span>
      <p>Skill baru selalu dimulai dari <strong>Level 1</strong> dengan <strong>0 EXP</strong>. Kebutuhan naik level mengikuti rumus <strong>N × 9</strong>.</p>
    `;
  }

  syncIconPicker();
  syncColorPicker();
  openDialog(el.skillDialog);

  window.setTimeout(() => {
    el.skillName.focus();
    el.skillName.select();
  }, 80);
}

function setNameError(message) {
  el.nameError.textContent = message;
  el.skillName.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function handleSkillSubmit(event) {
  event.preventDefault();

  const name = el.skillName.value.trim().replace(/\s+/g, ' ');
  const editingId = ui.editingId;

  if (name.length < 2) {
    setNameError('Nama skill minimal 2 karakter.');
    el.skillName.focus();
    return;
  }

  if (name.length > 32) {
    setNameError('Nama skill maksimal 32 karakter.');
    el.skillName.focus();
    return;
  }

  const duplicate = state.skills.some((skill) => {
    return skill.id !== editingId && skill.name.toLowerCase() === name.toLowerCase();
  });

  if (duplicate) {
    setNameError('Nama skill ini sudah ada di arsenalmu.');
    el.skillName.focus();
    return;
  }

  const category = CATEGORIES.includes(el.skillCategory.value) ? el.skillCategory.value : 'Lainnya';
  const now = Date.now();

  if (editingId) {
    const skill = getSkill(editingId);
    if (!skill) {
      closeDialog(el.skillDialog);
      return;
    }

    skill.name = name;
    skill.category = category;
    skill.icon = ui.selectedIcon;
    skill.color = ui.selectedColor;
    skill.updatedAt = now;

    state.history.forEach((entry) => {
      if (entry.skillId === skill.id) {
        entry.skillName = skill.name;
        entry.icon = skill.icon;
        entry.color = skill.color;
      }
    });

    saveState();
    closeDialog(el.skillDialog);
    ui.highlightId = skill.id;
    renderAll();
    showToast('Skill diperbarui', `${skill.name} sudah memakai detail baru.`);
    return;
  }

  const skill = {
    id: uid(),
    name,
    icon: ui.selectedIcon,
    category,
    color: ui.selectedColor,
    level: 1,
    exp: 0,
    totalExp: 0,
    createdAt: now,
    updatedAt: now
  };

  state.skills.unshift(skill);
  state.history.unshift({
    id: uid(),
    type: 'created',
    skillId: skill.id,
    skillName: skill.name,
    icon: skill.icon,
    color: skill.color,
    amount: 0,
    levelsGained: 0,
    fromLevel: 1,
    toLevel: 1,
    at: now
  });
  trimHistory();

  ui.search = '';
  ui.sort = 'recent';
  el.skillSearch.value = '';
  el.sortSelect.value = 'recent';

  saveState();
  closeDialog(el.skillDialog);
  ui.highlightId = skill.id;
  renderAll();
  showToast('Quest baru dimulai', `${skill.name} masuk di Level 1 dengan 0 EXP.`);
}

function openDeleteConfirm(skill) {
  confirmCallback = () => {
    state.skills = state.skills.filter((item) => item.id !== skill.id);
    state.history = state.history.filter((entry) => entry.skillId !== skill.id);
    saveState();
    renderAll();
    showToast('Skill dihapus', `${skill.name} sudah keluar dari arsenal.`);
  };

  if (el.confirmIcon) {
    el.confirmIcon.innerHTML = iconMarkup('trash');
  }

  el.confirmTitle.textContent = isEnglish() ? 'Delete this skill?' : 'Hapus skill ini?';
  el.confirmMessage.textContent = isEnglish()
    ? `“${skill.name}” along with its level, EXP, and history will be permanently deleted.`
    : `“${skill.name}” beserta level, EXP, dan riwayatnya akan dihapus permanen.`;
  el.confirmAction.textContent = isEnglish() ? 'Delete Skill' : 'Hapus Skill';
  openDialog(el.confirmDialog);
}

/* =========================================================
   EXP DIALOG
   ========================================================= */

function openExpDialog(skillId) {
  const skill = getSkill(skillId);
  if (!skill) return;

  ui.expSkillId = skill.id;
  const need = xpNeeded(skill.level);
  const style = colorStyle(skill.color);

  el.expSkillSummary.setAttribute('style', style);
  el.expSkillIcon.innerHTML = iconMarkup(skill.icon);
  el.expSkillName.textContent = skill.name;
  el.expSkillLevel.textContent = `LEVEL ${skill.level}`;
  el.expSkillExp.textContent = `${formatNumber(skill.exp)} / ${formatNumber(need)} EXP`;
  el.expSkillBar.style.width = `${Math.min(100, (skill.exp / need) * 100)}%`;
  el.expSkillBar.style.background = colorValue(skill.color);
  el.expNeedText.textContent = `${formatNumber(need - skill.exp)} EXP`;

  const quickAmounts = Array.from(new Set([
    need - skill.exp,
    9,
    18,
    27,
    50
  ].filter((amount) => amount > 0 && amount <= MAX_EXP_ADD)));

  el.expQuick.innerHTML = quickAmounts.map((amount, index) => {
    return `<button type="button" data-amount="${amount}">+${formatNumber(amount)}${index === 0 ? ' <span>naik level</span>' : ''}</button>`;
  }).join('');

  el.expAmount.value = '';
  el.expAmount.max = String(MAX_EXP_ADD);
  el.expError.textContent = '';
  el.expAmount.setAttribute('aria-invalid', 'false');
  el.expSubmit.disabled = true;
  renderExpPreviewEmpty();
  openDialog(el.expDialog);

  window.setTimeout(() => {
    el.expAmount.focus();
  }, 80);
}

function readExpAmount() {
  const raw = el.expAmount.value.trim();

  if (raw === '') {
    return { valid: false, blank: true, error: '' };
  }

  const amount = Number(raw);
  if (!Number.isFinite(amount) || !Number.isInteger(amount) || amount < 1) {
    return { valid: false, error: 'Masukkan angka bulat minimal 1 EXP.' };
  }

  if (amount > MAX_EXP_ADD) {
    return { valid: false, error: `Maksimal ${formatNumber(MAX_EXP_ADD)} EXP sekali catat.` };
  }

  return { valid: true, amount };
}

function updateExpPreview() {
  const skill = getSkill(ui.expSkillId);
  const parsed = readExpAmount();

  el.expError.textContent = parsed.error || '';
  el.expAmount.setAttribute('aria-invalid', parsed.error ? 'true' : 'false');

  if (!skill) {
    el.expSubmit.disabled = true;
    renderExpPreviewEmpty();
    return;
  }

  if (!parsed.valid) {
    el.expSubmit.disabled = true;
    renderExpPreviewEmpty();
    syncQuickSelection(null);
    return;
  }

  const result = simulateExp(skill.level, skill.exp, parsed.amount);
  const currentNeed = xpNeeded(skill.level);

  el.expSubmit.disabled = false;
  syncQuickSelection(parsed.amount);

  if (result.gained > 0) {
    el.expPreview.innerHTML = `
      <div class="preview-result">
        <div class="preview-flow">
          <span class="preview-node">LVL ${skill.level}</span>
          <span class="preview-arrow">→</span>
          <span class="preview-node up">LVL ${result.level}</span>
        </div>
        <div class="preview-copy">
          <strong>${result.gained > 1 ? `Naik ${result.gained} level sekaligus!` : 'Naik 1 level!'}</strong>
          <span>Sisa ${formatNumber(result.exp)} / ${formatNumber(result.need)} EXP ke Level ${result.level + 1}</span>
        </div>
        <span class="preview-gain">+${formatNumber(parsed.amount)}</span>
      </div>
    `;
    return;
  }

  const newExp = skill.exp + parsed.amount;
  const remaining = Math.max(0, currentNeed - newExp);

  el.expPreview.innerHTML = `
    <div class="preview-result">
      <div class="preview-flow">
        <span class="preview-node">LVL ${skill.level}</span>
      </div>
      <div class="preview-copy">
        <strong>+${formatNumber(parsed.amount)} EXP tercatat</strong>
        <span>${formatNumber(remaining)} EXP lagi menuju Level ${skill.level + 1}</span>
      </div>
      <span class="preview-gain">+${formatNumber(parsed.amount)}</span>
    </div>
  `;
}

function renderExpPreviewEmpty() {
  el.expPreview.innerHTML = `
    <div class="preview-empty">
      ${iconMarkup('bolt')}
      Masukkan jumlah EXP untuk melihat hasilnya.
    </div>
  `;
}

function syncQuickSelection(amount) {
  el.expQuick.querySelectorAll('[data-amount]').forEach((button) => {
    button.classList.toggle('is-selected', amount !== null && Number(button.dataset.amount) === amount);
  });
}

function handleExpSubmit(event) {
  event.preventDefault();

  const skill = getSkill(ui.expSkillId);
  if (!skill) {
    closeDialog(el.expDialog);
    return;
  }

  const parsed = readExpAmount();
  if (!parsed.valid) {
    el.expError.textContent = parsed.error || 'Masukkan jumlah EXP terlebih dahulu.';
    el.expAmount.focus();
    return;
  }

  const fromLevel = skill.level;
  const result = simulateExp(skill.level, skill.exp, parsed.amount);
  const now = Date.now();
  const totalExpBefore = state.skills.reduce((sum, entry) => sum + entry.totalExp, 0);
  const titleBefore = titleForLevel(overallFromExp(totalExpBefore).level);

  skill.level = result.level;
  skill.exp = result.exp;
  skill.totalExp = totalExpFor(result.level, result.exp);
  skill.updatedAt = now;

  state.history.unshift({
    id: uid(),
    type: 'exp',
    skillId: skill.id,
    skillName: skill.name,
    icon: skill.icon,
    color: skill.color,
    amount: parsed.amount,
    levelsGained: result.gained,
    fromLevel,
    toLevel: result.level,
    at: now
  });
  trimHistory();

  const totalExpAfter = state.skills.reduce((sum, entry) => sum + entry.totalExp, 0);
  const overallAfter = overallFromExp(totalExpAfter);
  const titleAfter = titleForLevel(overallAfter.level);
  const titleUnlock = titleAfter.name !== titleBefore.name
    ? { ...titleAfter, reachedAt: overallAfter.level }
    : null;

  saveState();
  closeDialog(el.expDialog);
  ui.highlightId = skill.id;
  renderAll();

  if (result.gained > 0) {
    window.setTimeout(() => {
      showLevelUp(skill, fromLevel, result, titleUnlock);
    }, 180);
  } else if (titleUnlock) {
    showToast(
      `Gelar baru: ${titleUnlock.name}`,
      `Level keseluruhan ${titleUnlock.reachedAt} · ${titleUnlock.note}`
    );
  } else {
    showToast(
      `+${formatNumber(parsed.amount)} EXP tercatat`,
      `${skill.name} · ${formatNumber(result.exp)} / ${formatNumber(result.need)} EXP menuju Level ${skill.level + 1}`
    );
  }
}

/* =========================================================
   LEVEL UP & FEEDBACK
   ========================================================= */

function showLevelUp(skill, fromLevel, result, titleUnlock = null) {
  if (!skill || !el.levelUpDialog) return;

  const style = colorStyle(skill.color);
  el.levelUpDialog.setAttribute('style', style);
  el.levelUpIcon.innerHTML = iconMarkup(skill.icon);
  el.levelUpSkill.textContent = skill.name;
  el.levelUpFrom.textContent = `LVL ${fromLevel}`;
  el.levelUpTo.textContent = `LVL ${result.level}`;

  if (titleUnlock && el.levelUpTitleWrap) {
    el.levelUpTitleWrap.hidden = false;
    el.levelUpTitleName.textContent = titleUnlock.name;
    el.levelUpTitleNote.textContent = `Level keseluruhan ${titleUnlock.reachedAt} · ${titleUnlock.note}`;
  } else if (el.levelUpTitleWrap) {
    el.levelUpTitleWrap.hidden = true;
  }

  if (result.gained > 1) {
    el.levelUpExtra.textContent = isEnglish()
      ? `${result.gained} levels gained at once. The remaining ${formatNumber(result.exp)} EXP carries over to Level ${result.level + 1}.`
      : `${result.gained} level naik sekaligus. Sisa ${formatNumber(result.exp)} EXP otomatis dibawa ke Level ${result.level + 1}.`;
  } else if (result.exp > 0) {
    el.levelUpExtra.textContent = isEnglish()
      ? `Overflow ${formatNumber(result.exp)} EXP carries over to Level ${result.level + 1}. No EXP is wasted.`
      : `Overflow ${formatNumber(result.exp)} EXP otomatis dibawa ke Level ${result.level + 1}. Tidak ada EXP yang terbuang.`;
  } else {
    el.levelUpExtra.textContent = isEnglish()
      ? `Level ${result.level} is ready to explore. Keep collecting EXP from real activities.`
      : `Level ${result.level} siap dijelajahi. Terus kumpulkan EXP dari aktivitas nyata.`;
  }

  spawnConfetti(skill.color);
  openDialog(el.levelUpDialog);

  window.clearTimeout(levelUpTimer);
  levelUpTimer = window.setTimeout(closeLevelUp, titleUnlock ? 8600 : 6800);

  window.setTimeout(() => {
    el.levelUpClose.focus({ preventScroll: true });
  }, 120);
}

function closeLevelUp() {
  window.clearTimeout(levelUpTimer);
  levelUpTimer = null;
  closeDialog(el.levelUpDialog);
}

function spawnConfetti(colorId) {
  if (!el.confetti) return;
  el.confetti.replaceChildren();
  if (!colorId || reducedMotion) return;

  const palette = [
    colorValue(colorId),
    '#d2ff5b',
    '#64e7ff',
    '#a78bfa',
    '#f6c453',
    '#ffffff'
  ];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 38; index += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.setProperty('--x', `${Math.random() * 100}%`);
    piece.style.setProperty('--w', `${3 + Math.random() * 5}px`);
    piece.style.setProperty('--h', `${6 + Math.random() * 9}px`);
    piece.style.setProperty('--c', palette[index % palette.length]);
    piece.style.setProperty('--delay', `${Math.random() * 0.8}s`);
    piece.style.setProperty('--dur', `${2.2 + Math.random() * 1.6}s`);
    piece.style.setProperty('--drift', `${-50 + Math.random() * 100}px`);
    piece.style.setProperty('--spin', `${180 + Math.random() * 540}deg`);
    piece.style.setProperty('--r', `${Math.random() * 180}deg`);
    fragment.appendChild(piece);
  }

  el.confetti.appendChild(fragment);
}

function updateSaveChip(mode, initial = false) {
  if (!el.saveChip || !el.saveText) return;

  window.clearTimeout(saveTextTimer);

  if (mode === 'error') {
    el.saveChip.classList.add('is-error');
    el.saveText.textContent = 'MEMORI';
    el.saveChip.title = 'localStorage tidak tersedia. Data hanya bertahan selama sesi.';
    return;
  }

  el.saveChip.classList.remove('is-error');
  el.saveText.textContent = 'TERSIMPAN';
  el.saveChip.title = 'Data berhasil disimpan ke localStorage.';

  saveTextTimer = window.setTimeout(() => {
    if (state.storageOK) el.saveText.textContent = 'AUTO-SAVE';
  }, initial ? 2600 : 1600);
}

function showToast(title, message = '', type = 'success', en = null) {
  if (!el.toastStack) return;

  while (el.toastStack.children.length >= 3) {
    el.toastStack.firstElementChild?.remove();
  }

  const enTitle = en && typeof en.title === 'string' ? en.title : '';
  const enMessage = en && typeof en.message === 'string' ? en.message : '';
  const useEn = isEnglish();
  const activeTitle = useEn && enTitle ? enTitle : title;
  const activeMessage = useEn && enMessage ? enMessage : message;
  const toast = document.createElement('div');
  toast.className = `toast${type === 'error' ? ' is-error' : ''}`;
  toast.dataset.i18nTitle = title;
  toast.dataset.i18nMessage = message;
  if (enTitle) toast.dataset.i18nTitleEn = enTitle;
  if (enMessage) toast.dataset.i18nMessageEn = enMessage;
  toast.innerHTML = `
    <span class="toast-icon">${iconMarkup(type === 'error' ? 'info' : 'check')}</span>
    <div class="toast-copy">
      <strong></strong>
      <span></span>
    </div>
  `;

  toast.querySelector('strong').textContent = activeTitle;
  const messageNode = toast.querySelector('.toast-copy span');
  if (activeMessage) {
    messageNode.textContent = activeMessage;
  } else {
    messageNode.remove();
  }

  el.toastStack.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 230);
  }, 3800);
}
