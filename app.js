'use strict';

const API_URL =
  'https://script.google.com/macros/s/AKfycbxA_FdaHl9JcoDTHoOHTBWXxFP00_pgkCAhWuvnKtpZgZa1pK7YRiCHU1ZuJQYu5VZs5w/exec';

const MAX_AMOUNT = 1000000000;
const MAX_KETERANGAN = 200;
const MAX_PJ = 50;

const SIE_LIST = [
  {
    name: 'Sinoman',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17h20"/><path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 6V4"/><path d="M10 4h4"/><path d="M3 20h18"/></svg>`
  },
  {
    name: 'Olahraga',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="12 7 15.5 10 14 14.5 10 14.5 8.5 10"/><path d="M12 7V3"/><path d="M15.5 10l4-1.5"/><path d="M14 14.5l3.5 3.5"/><path d="M10 14.5L6.5 18"/><path d="M8.5 10l-4-1.5"/></svg>`
  },
  {
    name: 'Rohis',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.5a4 4 0 0 0 0 7 4.5 4.5 0 1 1-4-5.5 4 4 0 0 0 4-1.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H12v4H6.5a2.5 2.5 0 0 1-2.5-1.5z"/><path d="M20 19.5a2.5 2.5 0 0 0-2.5-2.5H12v4h5.5a2.5 2.5 0 0 0 2.5-1.5z"/></svg>`
  },
  {
    name: 'Media dan Informasi',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`
  },
  {
    name: 'Danus',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`
  },
  {
    name: 'Gotong Royong',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`
  },
  {
    name: 'Lampu',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`
  },
  {
    name: 'Listrik',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  }
];

const LOCK_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;

const BENDAHARA_SHIELD_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12h6"/></svg>`;

const RECEIPT_EMPTY_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`;

const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember'
];

const MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des'
];

// In-memory state only. PINs are NEVER persisted to storage or code.
const state = {
  currentScreen: 'screen-home',
  pinMode: 'sie', // 'sie' | 'bendahara'
  pinTargetSie: null,
  pinDigits: '',
  isCheckingPin: false,
  activeSie: null,
  activeSiePin: null,
  bendaharaPin: null,
  formMode: 'masuk', // 'masuk' | 'keluar_bendahara'
  formSie: null,
  isSubmitting: false,
  bannerTimer: null
};

// DOM References
const screens = {
  home: document.getElementById('screen-home'),
  pin: document.getElementById('screen-pin'),
  sie: document.getElementById('screen-sie'),
  bendaharaSie: document.getElementById('screen-bendahara-sie'),
  form: document.getElementById('screen-form'),
  mutasi: document.getElementById('screen-mutasi')
};

const el = {
  toast: document.getElementById('toast-banner'),
  homeTotalAmount: document.getElementById('home-total-amount'),
  homeTotalNote: document.getElementById('home-total-note'),
  homeErrorBox: document.getElementById('home-error-box'),
  homeSieGrid: document.getElementById('home-sie-grid'),
  btnOpenBendahara: document.getElementById('btn-open-bendahara'),
  btnOpenMutasi: document.getElementById('btn-open-mutasi'),

  btnPinBack: document.getElementById('btn-pin-back'),
  pinTopbarTitle: document.getElementById('pin-topbar-title'),
  pinAvatar: document.getElementById('pin-avatar'),
  pinTargetTitle: document.getElementById('pin-target-title'),
  pinTargetSubtitle: document.getElementById('pin-target-subtitle'),
  pinDotsWrap: document.getElementById('pin-dots'),
  pinDots: Array.from(document.querySelectorAll('#pin-dots .pin-dot')),
  pinErrorPill: document.getElementById('pin-error-pill'),
  pinLoading: document.getElementById('pin-loading'),
  pinKeypad: document.getElementById('pin-keypad'),
  btnPinBackspace: document.getElementById('btn-pin-backspace'),

  btnSieHome: document.getElementById('btn-sie-home'),
  sieTopbarTitle: document.getElementById('sie-topbar-title'),
  btnSieRefresh: document.getElementById('btn-sie-refresh'),
  sieBanner: document.getElementById('sie-banner'),
  sieBalanceIcon: document.getElementById('sie-balance-icon'),
  sieBalanceLabel: document.getElementById('sie-balance-label'),
  sieBalanceAmount: document.getElementById('sie-balance-amount'),
  sieBalanceNote: document.getElementById('sie-balance-note'),
  btnOpenIncomeForm: document.getElementById('btn-open-income-form'),
  sieErrorBox: document.getElementById('sie-error-box'),
  sieTxContainer: document.getElementById('sie-tx-container'),

  btnBendaharaHome: document.getElementById('btn-bendahara-home'),
  bendaharaBanner: document.getElementById('bendahara-banner'),
  bendaharaLastResult: document.getElementById('bendahara-last-result'),
  bendaharaSieGrid: document.getElementById('bendahara-sie-grid'),
  btnMutasiHome: document.getElementById('btn-mutasi-home'),
  btnMutasiRefresh: document.getElementById('btn-mutasi-refresh'),
  mutasiErrorBox: document.getElementById('mutasi-error-box'),
  mutasiTxContainer: document.getElementById('mutasi-tx-container'),

  btnFormCancel: document.getElementById('btn-form-cancel'),
  formTopbarTitle: document.getElementById('form-topbar-title'),
  formContextCard: document.getElementById('form-context-card'),
  formSieIcon: document.getElementById('form-sie-icon'),
  formSieName: document.getElementById('form-sie-name'),
  formTypeBadge: document.getElementById('form-type-badge'),
  txForm: document.getElementById('tx-form'),
  inputJumlah: document.getElementById('input-jumlah'),
  inputKeterangan: document.getElementById('input-keterangan'),
  keteranganCount: document.getElementById('keterangan-count'),
  inputTanggal: document.getElementById('input-tanggal'),
  tanggalDisplay: document.getElementById('tanggal-display'),
  inputPj: document.getElementById('input-pj'),
  pjCount: document.getElementById('pj-count'),
  pjHint: document.getElementById('pj-hint'),
  formErrorBox: document.getElementById('form-error-box'),
  btnSubmitTx: document.getElementById('btn-submit-tx')
};

// Utilities
function getSieMeta(sieName) {
  return SIE_LIST.find((item) => item.name === sieName) || SIE_LIST[0];
}

function escapeHtml(value) {
  const str = String(value ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRupiah(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return 'Rp0';
  const rounded = Math.round(num);
  const absFormatted = Math.abs(rounded)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return rounded < 0 ? `-Rp${absFormatted}` : `Rp${absFormatted}`;
}

function formatThousandDots(digitsOnly) {
  if (!digitsOnly) return '';
  const cleaned = digitsOnly.replace(/\D/g, '');
  if (!cleaned) return '';
  const numStr = String(parseInt(cleaned, 10));
  if (numStr === 'NaN' || numStr === '0') return '';
  return numStr.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function parsePlainAmount(formatted) {
  const digits = String(formatted || '').replace(/\D/g, '');
  if (!digits) return 0;
  return parseInt(digits, 10);
}

function getTodayLocalISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateLongID(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '';
  const [y, m, d] = isoDate.split('-');
  const monthIdx = parseInt(m, 10) - 1;
  return `${d} ${MONTH_NAMES_ID[monthIdx] || m} ${y}`;
}

function formatDateShortID(dateInput) {
  if (!dateInput) return '-';
  const raw = String(dateInput).slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [y, m, d] = raw.split('-');
    const monthIdx = parseInt(m, 10) - 1;
    return `${d} ${MONTH_SHORT_ID[monthIdx] || m} ${y}`;
  }
  return String(dateInput);
}

function generateUniqueKey() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return `k_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}

// API Layer (Standard Apps Script GET & form-urlencoded POST)
async function apiGet(params) {
  const qs = new URLSearchParams(params).toString();
  const response = await fetch(`${API_URL}?${qs}`, {
    method: 'GET',
    cache: 'no-store'
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

async function apiPost(params) {
  const body = new URLSearchParams(params);
  const response = await fetch(API_URL, {
    method: 'POST',
    body
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

// Navigation
function showScreen(screenId) {
  Object.values(screens).forEach((section) => {
    section.classList.toggle('active', section.id === screenId);
  });
  state.currentScreen = screenId;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function clearAllPins() {
  state.pinDigits = '';
  state.isCheckingPin = false;
  state.activeSie = null;
  state.activeSiePin = null;
  state.bendaharaPin = null;
}

function goHome() {
  clearAllPins();
  el.bendaharaLastResult.classList.add('hidden');
  el.bendaharaLastResult.innerHTML = '';
  showScreen('screen-home');
  loadTotalSaldo();
}

function showInlineBanner(bannerEl, message) {
  if (state.bannerTimer) {
    clearTimeout(state.bannerTimer);
  }
  bannerEl.textContent = message;
  bannerEl.classList.remove('hidden');
  state.bannerTimer = setTimeout(() => {
    bannerEl.classList.add('hidden');
  }, 3200);
}

// Screen 1: Home
function renderSieGrids() {
  el.homeSieGrid.innerHTML = SIE_LIST.map(
    (sie) => `
      <button class="sie-card" type="button" data-sie="${escapeHtml(sie.name)}">
        <span class="sie-icon-circle" aria-hidden="true">${sie.icon}</span>
        <span class="sie-card-name">${escapeHtml(sie.name)}</span>
        <span class="sie-card-lock" aria-hidden="true">${LOCK_ICON_SVG}</span>
      </button>
    `
  ).join('');

  el.bendaharaSieGrid.innerHTML = SIE_LIST.map(
    (sie) => `
      <button class="sie-card" type="button" data-bendahara-sie="${escapeHtml(sie.name)}">
        <span class="sie-icon-circle" aria-hidden="true">${sie.icon}</span>
        <span class="sie-card-name">${escapeHtml(sie.name)}</span>
      </button>
    `
  ).join('');
}

async function loadTotalSaldo() {
  el.homeErrorBox.classList.add('hidden');

  try {
    const res = await apiGet({ aksi: 'total' });
    if (!res || !res.sukses) {
      el.homeTotalAmount.textContent = '-';
      el.homeTotalNote.textContent = '';
      el.homeErrorBox.textContent =
        (res && res.pesan) || 'Gagal memuat total saldo.';
      el.homeErrorBox.classList.remove('hidden');
      return;
    }

    const data = res.data || {};
    el.homeTotalAmount.textContent = formatRupiah(data.total_saldo);

    if (data.saldo_awal_ditentukan === false) {
      el.homeTotalNote.textContent = 'Saldo awal belum ditentukan';
    } else if (
      typeof data.total_pemasukan === 'number' &&
      typeof data.total_pengeluaran === 'number'
    ) {
      el.homeTotalNote.textContent = `Masuk ${formatRupiah(
        data.total_pemasukan
      )} • Keluar ${formatRupiah(data.total_pengeluaran)}`;
    } else {
      el.homeTotalNote.textContent = '';
    }
  } catch (err) {
    el.homeTotalAmount.textContent = 'Offline';
    el.homeTotalNote.textContent = '';
    el.homeErrorBox.textContent =
      'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
    el.homeErrorBox.classList.remove('hidden');
  }
}

// Screen 2 & 5: PIN Entry (Sie or Bendahara)
function openPinScreen(mode, sieName = null) {
  state.pinMode = mode;
  state.pinTargetSie = sieName;
  state.pinDigits = '';
  state.isCheckingPin = false;

  el.pinErrorPill.classList.add('hidden');
  el.pinErrorPill.textContent = '';
  el.pinLoading.classList.add('hidden');
  el.pinDotsWrap.classList.remove('error', 'shake');

  if (mode === 'bendahara') {
    el.pinTopbarTitle.textContent = 'PIN Bendahara';
    el.pinAvatar.className = 'pin-avatar bendahara';
    el.pinAvatar.innerHTML = BENDAHARA_SHIELD_SVG;
    el.pinTargetTitle.textContent = 'Pengeluaran (Bendahara)';
    el.pinTargetSubtitle.textContent = 'Masukkan 4 digit PIN Bendahara';
  } else {
    const meta = getSieMeta(sieName);
    el.pinTopbarTitle.textContent = 'Masukkan PIN';
    el.pinAvatar.className = 'pin-avatar';
    el.pinAvatar.innerHTML = meta.icon;
    el.pinTargetTitle.textContent = `Sie ${sieName}`;
    el.pinTargetSubtitle.textContent = 'Masukkan 4 digit PIN penanggung jawab';
  }

  updatePinDots();
  setKeypadDisabled(false);
  showScreen('screen-pin');
}

function updatePinDots() {
  const len = state.pinDigits.length;
  el.pinDots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < len);
  });
}

function setKeypadDisabled(disabled) {
  el.pinKeypad.querySelectorAll('button').forEach((btn) => {
    btn.disabled = disabled;
  });
}

function handleDigitInput(digit) {
  if (state.currentScreen !== 'screen-pin' || state.isCheckingPin) return;
  if (state.pinDigits.length >= 4) return;

  el.pinErrorPill.classList.add('hidden');
  el.pinDotsWrap.classList.remove('error', 'shake');

  state.pinDigits += digit;
  updatePinDots();

  if (state.pinDigits.length === 4) {
    verifyPin(state.pinDigits);
  }
}

function handlePinBackspace() {
  if (state.currentScreen !== 'screen-pin' || state.isCheckingPin) return;
  if (state.pinDigits.length === 0) return;

  state.pinDigits = state.pinDigits.slice(0, -1);
  updatePinDots();
}

function triggerPinError(message) {
  el.pinDotsWrap.classList.add('error', 'shake');
  el.pinErrorPill.textContent = message || 'PIN salah. Silakan coba lagi.';
  el.pinErrorPill.classList.remove('hidden');

  setTimeout(() => {
    state.pinDigits = '';
    el.pinDotsWrap.classList.remove('error', 'shake');
    updatePinDots();
    state.isCheckingPin = false;
    setKeypadDisabled(false);
  }, 650);
}

async function verifyPin(pin) {
  state.isCheckingPin = true;
  setKeypadDisabled(true);
  el.pinLoading.classList.remove('hidden');

  try {
    let res;
    if (state.pinMode === 'bendahara') {
      res = await apiGet({
        aksi: 'cek_pin_bendahara',
        pin
      });
    } else {
      res = await apiGet({
        aksi: 'cek_pin',
        sie: state.pinTargetSie,
        pin
      });
    }

    el.pinLoading.classList.add('hidden');

    if (res && res.sukses) {
      if (state.pinMode === 'bendahara') {
        state.bendaharaPin = pin;
        state.pinDigits = '';
        state.isCheckingPin = false;
        setKeypadDisabled(false);
        el.bendaharaBanner.classList.add('hidden');
        showScreen('screen-bendahara-sie');
      } else {
        state.activeSie = state.pinTargetSie;
        state.activeSiePin = pin;
        state.pinDigits = '';
        state.isCheckingPin = false;
        setKeypadDisabled(false);
        openSieMenu();
      }
      return;
    }

    const msg = (res && res.pesan) || 'PIN salah. Silakan coba lagi.';
    triggerPinError(msg);
  } catch (err) {
    el.pinLoading.classList.add('hidden');
    triggerPinError('Gagal memeriksa PIN. Periksa koneksi internet.');
  }
}

// Screen 3: Menu Sie (Uang Masuk saja)
function openSieMenu() {
  const meta = getSieMeta(state.activeSie);
  el.sieTopbarTitle.textContent = `Sie ${state.activeSie}`;
  el.sieBalanceIcon.innerHTML = meta.icon;
  el.sieBalanceLabel.textContent = `Saldo Kas Sie ${state.activeSie}`;
  el.sieBalanceAmount.textContent = 'Memuat...';
  el.sieBalanceNote.textContent = '';
  el.sieErrorBox.classList.add('hidden');
  el.sieTxContainer.innerHTML = '';

  showScreen('screen-sie');
  loadSieData();
}

async function loadSieData() {
  if (!state.activeSie || !state.activeSiePin) return;
  el.btnSieRefresh.classList.add('spinning');
  el.sieErrorBox.classList.add('hidden');

  try {
    const res = await apiGet({
      aksi: 'sie',
      sie: state.activeSie,
      pin: state.activeSiePin,
      batas: '20'
    });

    if (!res || !res.sukses) {
      el.sieBalanceAmount.textContent = '-';
      el.sieErrorBox.textContent = (res && res.pesan) || 'Gagal memuat data Sie.';
      el.sieErrorBox.classList.remove('hidden');
      return;
    }

    const data = res.data || {};
    el.sieBalanceAmount.textContent = formatRupiah(data.saldo);

    if (data.saldo_awal_ditentukan === false) {
      el.sieBalanceNote.textContent = 'Saldo awal belum ditentukan';
    } else if (typeof data.saldo_awal === 'number') {
      el.sieBalanceNote.textContent = `Saldo awal: ${formatRupiah(data.saldo_awal)}`;
    } else {
      el.sieBalanceNote.textContent = '';
    }

    renderTransactions(data.transaksi || []);
  } catch (err) {
    el.sieErrorBox.textContent =
      'Tidak dapat memuat data Sie. Periksa koneksi internet Anda.';
    el.sieErrorBox.classList.remove('hidden');
  } finally {
    el.btnSieRefresh.classList.remove('spinning');
  }
}

function renderTransactions(list) {
  if (!Array.isArray(list) || list.length === 0) {
    el.sieTxContainer.innerHTML = `
      <div class="tx-empty-card">
        <div class="tx-empty-icon" aria-hidden="true">${RECEIPT_EMPTY_SVG}</div>
        <h3>Belum ada transaksi</h3>
        <p>Catat uang masuk lewat tombol di atas.</p>
      </div>
    `;
    return;
  }

  el.sieTxContainer.innerHTML = `<div class="tx-list">${list
    .map((tx) => {
      const pemasukan = Number(tx.pemasukan) || 0;
      const pengeluaran = Number(tx.pengeluaran) || 0;
      const isExpense =
        pengeluaran > 0 || String(tx.jenis || '').toLowerCase() === 'keluar';
      const nominal = isExpense ? pengeluaran : pemasukan;
      const sign = isExpense ? '-' : '+';
      const amountClass = isExpense ? 'expense' : 'income';
      const idBadge =
        tx.id !== undefined && tx.id !== null && String(tx.id).trim() !== ''
          ? `<span class="tx-id-badge">ID ${escapeHtml(tx.id)}</span>`
          : '';

      return `
        <article class="tx-item">
          <div class="tx-item-left">
            <div class="tx-item-desc">${escapeHtml(tx.keterangan || '-')}</div>
            <div class="tx-item-meta">
              ${idBadge}
              <span>${escapeHtml(formatDateShortID(tx.tanggal))}</span>
              <span>•</span>
              <span>PJ: ${escapeHtml(tx.penanggung_jawab || '-')}</span>
            </div>
          </div>
          <div class="tx-item-right">
            <span class="tx-status-pill ${amountClass}">${isExpense ? 'Keluar' : 'Masuk'}</span>
            <div class="tx-item-amount ${amountClass}">${sign}${formatRupiah(nominal)}</div>
          </div>
        </article>
      `;
    })
    .join('')}</div>`;
}

// Screen 8: Mutasi Gabungan (Publik, tanpa PIN)
function openMutasiScreen() {
  el.mutasiErrorBox.classList.add('hidden');
  el.mutasiTxContainer.innerHTML = '';
  showScreen('screen-mutasi');
  loadMutasi();
}

async function loadMutasi() {
  el.btnMutasiRefresh.classList.add('spinning');
  el.mutasiErrorBox.classList.add('hidden');

  try {
    const res = await apiGet({ aksi: 'mutasi', batas: '20' });

    if (!res || !res.sukses) {
      el.mutasiErrorBox.textContent =
        (res && res.pesan) || 'Gagal memuat mutasi.';
      el.mutasiErrorBox.classList.remove('hidden');
      return;
    }

    renderMutasiTransactions((res.data && res.data.transaksi) || []);
  } catch (err) {
    el.mutasiErrorBox.textContent =
      'Tidak dapat memuat mutasi. Periksa koneksi internet Anda.';
    el.mutasiErrorBox.classList.remove('hidden');
  } finally {
    el.btnMutasiRefresh.classList.remove('spinning');
  }
}

function renderMutasiTransactions(list) {
  if (!Array.isArray(list) || list.length === 0) {
    el.mutasiTxContainer.innerHTML = `
      <div class="tx-empty-card">
        <div class="tx-empty-icon" aria-hidden="true">${RECEIPT_EMPTY_SVG}</div>
        <h3>Belum ada transaksi</h3>
        <p>Belum ada pemasukan atau pengeluaran yang tercatat.</p>
      </div>
    `;

    return;
  }

  el.mutasiTxContainer.innerHTML = `<div class="tx-list">${list
    .map((tx) => {
      const pemasukan = Number(tx.pemasukan) || 0;
      const pengeluaran = Number(tx.pengeluaran) || 0;

      const isExpense =
        pengeluaran > 0 || String(tx.jenis || '').toLowerCase() === 'keluar';

      const nominal = isExpense ? pengeluaran : pemasukan;
      const sign = isExpense ? '-' : '+';
      const amountClass = isExpense ? 'expense' : 'income';

      const idBadge =
        tx.kunci !== undefined && tx.kunci !== null && String(tx.kunci).trim() !== ''
          ? `<span class="tx-id-badge">${escapeHtml(tx.kunci)}</span>`
          : '';

      return `
        <article class="tx-item">
          <div class="tx-item-left">
            <div class="tx-item-desc">${escapeHtml(tx.keterangan || '-')}</div>
            <div class="tx-item-meta">
              ${idBadge}
              <span>Sie ${escapeHtml(tx.sie || '-')}</span>
              <span>•</span>
              <span>${escapeHtml(formatDateShortID(tx.tanggal))}</span>
              <span>•</span>
              <span>PJ: ${escapeHtml(tx.penanggung_jawab || '-')}</span>
            </div>
          </div>
          <div class="tx-item-right">
            <span class="tx-status-pill ${amountClass}">${isExpense ? 'Keluar' : 'Masuk'}</span>
            <div class="tx-item-amount ${amountClass}">${sign}${formatRupiah(nominal)}</div>
          </div>
        </article>
      `;
    })
    .join('')}</div>`;
}

// Screen 4 & 7: Form Catat Uang Masuk / Uang Keluar (Bendahara)
function openTransactionForm(mode, sieName) {
  state.formMode = mode; // 'masuk' or 'keluar_bendahara'
  state.formSie = sieName;
  state.isSubmitting = false;

  const meta = getSieMeta(sieName);
  const isIncome = mode === 'masuk';
  const today = getTodayLocalISO();

  el.formTopbarTitle.textContent = isIncome ? 'Catat Uang Masuk' : 'Catat Uang Keluar';
  el.formContextCard.className = `form-context-card ${isIncome ? 'income' : 'expense'}`;
  el.formSieIcon.innerHTML = meta.icon;
  el.formSieName.textContent = `Sie ${sieName}`;

  el.formTypeBadge.textContent = isIncome ? '+ Uang Masuk' : '- Uang Keluar';
  el.formTypeBadge.className = `type-badge ${isIncome ? 'income' : 'expense'}`;

  el.inputJumlah.value = '';
  el.inputKeterangan.value = '';
  el.keteranganCount.textContent = `0/${MAX_KETERANGAN}`;
  el.inputKeterangan.placeholder = isIncome
    ? 'Contoh: Iuran rutin anggota'
    : 'Contoh: Beli perlengkapan kegiatan';

  el.inputTanggal.max = today;
  el.inputTanggal.value = today;
  el.tanggalDisplay.textContent = formatDateLongID(today);

  el.inputPj.value = '';
  el.pjCount.textContent = `0/${MAX_PJ}`;
  if (isIncome) {
    el.inputPj.placeholder = 'Contoh: Budi Santoso';
    el.pjHint.classList.add('hidden');
  } else {
    el.inputPj.placeholder = 'Default: Bendahara';
    el.pjHint.classList.remove('hidden');
  }

  el.formErrorBox.classList.add('hidden');
  el.formErrorBox.textContent = '';

  el.btnSubmitTx.disabled = false;
  el.btnSubmitTx.className = `btn-submit ${isIncome ? 'income' : 'expense'}`;
  el.btnSubmitTx.textContent = isIncome ? 'Simpan Uang Masuk' : 'Simpan Uang Keluar';

  showScreen('screen-form');
}

function showFormError(msg) {
  el.formErrorBox.textContent = msg;
  el.formErrorBox.classList.remove('hidden');
}

async function handleTransactionSubmit(event) {
  event.preventDefault();
  if (state.isSubmitting) return;

  el.formErrorBox.classList.add('hidden');

  const jumlah = parsePlainAmount(el.inputJumlah.value);
  const keterangan = el.inputKeterangan.value.trim();
  const tanggal = el.inputTanggal.value;
  const pjRaw = el.inputPj.value.trim();
  const today = getTodayLocalISO();
  const isIncome = state.formMode === 'masuk';

  // Client-side validation matching API limits
  if (!Number.isInteger(jumlah) || jumlah <= 0) {
    showFormError('Masukkan jumlah uang yang valid (lebih dari Rp0).');
    el.inputJumlah.focus();
    return;
  }
  if (jumlah > MAX_AMOUNT) {
    showFormError('Jumlah maksimal Rp1.000.000.000 per transaksi.');
    el.inputJumlah.focus();
    return;
  }
  if (!keterangan) {
    showFormError('Keterangan wajib diisi.');
    el.inputKeterangan.focus();
    return;
  }
  if (keterangan.length > MAX_KETERANGAN) {
    showFormError(`Keterangan maksimal ${MAX_KETERANGAN} karakter.`);
    el.inputKeterangan.focus();
    return;
  }
  if (!tanggal || !/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
    showFormError('Pilih tanggal yang valid.');
    return;
  }
  if (tanggal > today) {
    showFormError('Tanggal tidak boleh di masa depan.');
    return;
  }

  let penanggungJawab = pjRaw;
  if (isIncome) {
    if (!penanggungJawab) {
      showFormError('Nama penanggung jawab wajib diisi.');
      el.inputPj.focus();
      return;
    }
  } else {
    if (!penanggungJawab) {
      penanggungJawab = 'Bendahara';
    }
  }
  if (penanggungJawab.length > MAX_PJ) {
    showFormError(`Nama penanggung jawab maksimal ${MAX_PJ} karakter.`);
    el.inputPj.focus();
    return;
  }

  const pin = isIncome ? state.activeSiePin : state.bendaharaPin;
  if (!pin) {
    showFormError('Sesi PIN berakhir. Silakan kembali dan masukkan PIN lagi.');
    return;
  }

  // Lock submit button immediately so it cannot be sent twice
  state.isSubmitting = true;
  el.btnSubmitTx.disabled = true;
  el.btnSubmitTx.textContent = 'Menyimpan...';

  const payload = {
    aksi: isIncome ? 'masuk' : 'keluar_bendahara',
    sie: state.formSie,
    pin,
    jumlah: String(jumlah), // Plain integer string e.g. "150000"
    keterangan,
    penanggung_jawab: penanggungJawab,
    tanggal,
    kunci_unik: generateUniqueKey()
  };

  try {
    const res = await apiPost(payload);
    if (!res || !res.sukses) {
      showFormError(
        (res && res.pesan) || 'Gagal menyimpan transaksi. Silakan coba lagi.'
      );
      return;
    }

    const data = res.data || {};
    if (isIncome) {
      showScreen('screen-sie');
      showInlineBanner(el.sieBanner, 'Uang masuk berhasil disimpan');
      await loadSieData();
      loadTotalSaldo();
    } else {
      showScreen('screen-bendahara-sie');
      showInlineBanner(el.bendaharaBanner, 'Uang keluar berhasil disimpan');
      if (typeof data.saldo_sie === 'number') {
        el.bendaharaLastResult.innerHTML = `
          <strong>Terakhir dicatat — Sie ${escapeHtml(state.formSie)}</strong>
          <span>Pengeluaran ${escapeHtml(formatRupiah(jumlah))} berhasil. Saldo Sie ${escapeHtml(
            state.formSie
          )} sekarang: <b>${escapeHtml(formatRupiah(data.saldo_sie))}</b></span>
        `;
        el.bendaharaLastResult.classList.remove('hidden');
      }
      loadTotalSaldo();
    }
  } catch (err) {
    showFormError('Gagal terhubung ke server. Periksa koneksi internet Anda.');
  } finally {
    state.isSubmitting = false;
    el.btnSubmitTx.disabled = false;
    el.btnSubmitTx.textContent = isIncome ? 'Simpan Uang Masuk' : 'Simpan Uang Keluar';
  }
}

// Event Listeners
function bindEvents() {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.currentScreen === 'screen-home') {
      loadTotalSaldo();
    }
  });

  el.homeSieGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-sie]');
    if (!card) return;
    openPinScreen('sie', card.getAttribute('data-sie'));
  });

  el.btnOpenBendahara.addEventListener('click', () => {
    openPinScreen('bendahara');
  });

  el.btnOpenMutasi.addEventListener('click', () => {
    openMutasiScreen();
  });

  el.btnPinBack.addEventListener('click', goHome);

  el.pinKeypad.addEventListener('click', (e) => {
    const digitBtn = e.target.closest('[data-digit]');
    if (digitBtn) {
      handleDigitInput(digitBtn.getAttribute('data-digit'));
      return;
    }
    if (e.target.closest('#btn-pin-backspace')) {
      handlePinBackspace();
    }
  });

  // Physical keyboard support for PIN entry
  document.addEventListener('keydown', (e) => {
    if (state.currentScreen !== 'screen-pin') return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      handleDigitInput(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handlePinBackspace();
    }
  });

  el.btnSieHome.addEventListener('click', goHome);
  el.btnSieRefresh.addEventListener('click', loadSieData);
  el.btnOpenIncomeForm.addEventListener('click', () => {
    if (!state.activeSie) return;
    openTransactionForm('masuk', state.activeSie);
  });

  el.btnBendaharaHome.addEventListener('click', goHome);
  el.btnMutasiHome.addEventListener('click', goHome);
  el.btnMutasiRefresh.addEventListener('click', loadMutasi);
  el.bendaharaSieGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-bendahara-sie]');
    if (!card) return;
    openTransactionForm('keluar_bendahara', card.getAttribute('data-bendahara-sie'));
  });

  el.btnFormCancel.addEventListener('click', () => {
    if (state.isSubmitting) return;
    if (state.formMode === 'masuk') {
      showScreen('screen-sie');
    } else {
      showScreen('screen-bendahara-sie');
    }
  });

  el.inputJumlah.addEventListener('input', (e) => {
    const formatted = formatThousandDots(e.target.value);
    e.target.value = formatted;
  });

  el.inputKeterangan.addEventListener('input', (e) => {
    el.keteranganCount.textContent = `${e.target.value.length}/${MAX_KETERANGAN}`;
  });

  el.inputPj.addEventListener('input', (e) => {
    el.pjCount.textContent = `${e.target.value.length}/${MAX_PJ}`;
  });

  el.inputTanggal.addEventListener('change', (e) => {
    el.tanggalDisplay.textContent = formatDateLongID(e.target.value);
  });

  el.txForm.addEventListener('submit', handleTransactionSubmit);
}

// Register Service Worker for PWA
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration failure on unsupported local origins
      });
    });
  }
}

// Init
renderSieGrids();
bindEvents();
registerServiceWorker();
loadTotalSaldo();
