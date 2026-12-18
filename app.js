const API = 'https://script.google.com/macros/s/AKfycby3h2zIchMXwE7lL0ejSvs3N3CbtA2EH4AZ2AMrSbLv8T8bhhhj46CUichlHndNx9HB/exec';

const AREA_DEFAULTS = [
  'HANGAR 1 LINE 1',
  'HANGAR 1 LINE 2',
  'HANGAR 3 LINE 1',
  'HANGAR 3 LINE 2',
  'HANGAR 3 LINE 3'
];
const ITEM_FINDINGS = ['SYSTEM', 'CABIN', 'STRUCTURE', 'NON A/C'];
const ROLE_LABELS = {
  admin: 'ADMINISTRATOR',
  inspector: 'SURVEILLANCE INSPECTOR',
  responder: 'ACTION RESPONDER',
  both: 'INSPECTOR & RESPONDER'
};


const ICO = {
  cam: `<svg class="ico" viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  gal: `<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  plus: `<svg class="ico" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  chart: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  list: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>`,
  admin: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  dl: `<svg class="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  excel: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13l6 6"/><path d="M15 13l-6 6"/></svg>`,
  pdf: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M8 16v-4h2a1.5 1.5 0 0 1 0 3H8"/><path d="M14 16v-4h1.5a1.5 1.5 0 0 1 0 3H14"/></svg>`,
  ppt: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><rect x="8" y="13" width="8" height="4" rx="1"/></svg>`,
  gemini: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z"/></svg>`,
  search: `<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  tbl: `<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`,
  card: `<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/></svg>`,
  edit: `<svg class="ico" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  key: `<svg class="ico" viewBox="0 0 24 24"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
  trash: `<svg class="ico" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  mail: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  login: `<svg class="ico" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`
};



function getItemBadgeClass(item) {
  const v = String(item || '').trim().toUpperCase();
  if (v === 'SYSTEM') return 'pill-item-system';
  if (v === 'CABIN') return 'pill-item-cabin';
  if (v === 'STRUCTURE') return 'pill-item-structure';
  return 'pill-item-nonac';
}

function formatCompactAxisLabel(str, lineLen = 32, maxLines = 2) {
  const clean = String(str || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= lineLen) return clean;
  const words = clean.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w.length > lineLen ? w.slice(0, lineLen - 1) + '…' : w;
    } else if ((cur + ' ' + w).length <= lineLen) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      if (lines.length >= maxLines) break;
      cur = w.length > lineLen ? w.slice(0, lineLen - 1) + '…' : w;
    }
  }
  if (lines.length < maxLines && cur) lines.push(cur);
  if (lines.length === maxLines) {
    const joined = lines.join(' ');
    if (joined.length < clean.length) {
      lines[maxLines - 1] = lines[maxLines - 1].replace(/[….,;:]+$/, '').slice(0, lineLen - 1) + '…';
    }
  }
  return lines.length > 1 ? lines : lines[0];
}



if (window.Chart && window.ChartDataLabels) {
  Chart.register(ChartDataLabels);
}

const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const isDesktop = () => window.innerWidth >= 900;

const EN_MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const DAY_NAMES = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function parseIsoDate(str) {
  const s = String(str || '').trim().toUpperCase();
  if (!s) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^(\d{1,2})\s+([A-Z]{3})\s+(\d{4})/);
  if (m) {
    const idx = EN_MONTHS.indexOf(m[2]);
    if (idx >= 0) {
      return `${m[3]}-${String(idx + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    }
  }
  const d = new Date(s);
  if (!isNaN(d.getTime())) return d.toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  return '';
}

function fmtDateEn(val) {
  const iso = parseIsoDate(val);
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return String(val || '-');
  const [y, m, d] = iso.split('-');
  const mon = EN_MONTHS[Number(m) - 1] || m;
  return `${d} ${mon} ${y}`;
}

function todayWibStr() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

// Global Auto-UPPERCASE untuk semua input & textarea selain password/date/file/no-upper
document.addEventListener('input', e => {
  const el = e.target;
  if (!el || !el.matches('input, textarea')) return;
  if (el.classList.contains('no-upper')) return;
  const type = (el.type || '').toLowerCase();
  if (['password', 'date', 'file', 'checkbox', 'radio', 'hidden'].includes(type)) return;
  const start = el.selectionStart;
  const end = el.selectionEnd;
  const upper = el.value.toUpperCase();
  if (el.value !== upper) {
    el.value = upper;
    try { el.setSelectionRange(start, end); } catch (err) {}
  }
});

let tok = localStorage.getItem('srv_tok');
let me = JSON.parse(localStorage.getItem('srv_me') || 'null');
let state = { findings: [], katMap: {}, uics: [], divs: [], calc: {} };
let view = 'dash';
let photoData = '';
let selectedSubItem = '';
let dashFilters = {
  periodMode: 'all',
  customStart: '',
  customEnd: '',
  selectedScope: 'TB', // default: 'TB' | 'NON-TB' | 'ALL'
  selectedUnit: 'ALL',
  selectedKatDetail: 'ALL'
};





function toast(m) {
  const t = $('#ts');
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(t.h);
  t.h = setTimeout(() => t.style.display = 'none', 3200);
}

async function api(a, d = {}) {
  if (window.google && google.script && google.script.run) {
    return new Promise((res, rej) => {
      google.script.run
        .withSuccessHandler(j => j.ok ? res(j.d) : rej(new Error(j.e)))
        .withFailureHandler(e => rej(new Error(e.message)))
        .apiCall({ a, t: tok, d });
    });
  }
  const r = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ a, t: tok, d })
  });
  const j = await r.json();
  if (!j.ok) throw new Error(j.e);
  return j.d;
}

async function run(fn, loadingMsg = 'Memproses data...') {
  const txtEl = document.querySelector('#bz .sp-txt');
  if (txtEl) txtEl.textContent = loadingMsg;
  $('#bz').classList.add('on');
  try {
    return await fn();
  } catch (e) {
    const msg = String(e && e.message ? e.message : e || '');
    if (/sesi habis|akun tidak aktif/i.test(msg)) {
      tok = null;
      me = null;
      localStorage.removeItem('srv_tok');
      localStorage.removeItem('srv_me');
      hdr();
      nav();
      authModal('Sesi Anda telah berakhir. Silakan login kembali untuk melanjutkan.');
    } else {
      toast(msg);
    }
  } finally {
    $('#bz').classList.remove('on');
    if (txtEl) txtEl.textContent = 'Memproses data...';
  }
}



async function loadAll() {
  const prevSig = JSON.stringify((state.findings || []).map(x => [x.id, x.status, x.fbat]));
  state = await api('init_data');
  const nextSig = JSON.stringify((state.findings || []).map(x => [x.id, x.status, x.fbat]));
  return prevSig !== nextSig;
}



function doLogout() {
  tok = null;
  me = null;
  localStorage.removeItem('srv_tok');
  localStorage.removeItem('srv_me');
  hdr();
  go('dash');
  toast('Anda keluar ke mode View Only');
}

function hdr() {
  const roleTxt = me ? (ROLE_LABELS[me.r] || me.r.toUpperCase()) : 'PUBLIC VIEW ONLY';
  document.body.classList.add('has-shell');

  // Mobile Header
  $('#who').textContent = me
    ? `${me.n} (${me.nip}) • ${roleTxt} (${me.div || '-'})`
    : 'Mode View Only • Login untuk Input / Tindak Lanjut';

  if (!me) {
    $('#hb').innerHTML = `<button type="button" class="p" id="btnLoginTop" style="width:auto;padding:7px 12px">${ICO.login}<span>Login</span></button>`;
    $('#btnLoginTop').onclick = () => authModal();
  } else {
    $('#hb').innerHTML = `<button type="button" class="d" id="btnLogout">Keluar</button>`;
    $('#btnLogout').onclick = doLogout;
  }

  // Desktop Sidebar
  $('#sidebar').hidden = false;
  if (!me) {
    $('#sbUser').innerHTML = `
      <b>TAMU (VIEW ONLY)</b>
      <span>Akses baca Dashboard &amp; Findings</span>
      <span style="color:#FCD34D;font-weight:700;margin-top:3px">Login diperlukan untuk mengisi data</span>
    `;
    $('#sbFoot').innerHTML = `<button type="button" class="sb-login-btn" id="btnLoginSb">${ICO.login}<span>Login / Daftar Akun</span></button>`;
    $('#btnLoginSb').onclick = () => authModal();
  } else {
    $('#sbUser').innerHTML = `
      <b>${esc(me.n)}</b>
      <span>NIP: ${esc(me.nip)} &bull; DIV: ${esc(me.div || '-')}</span>
      <span style="color:#5EEAD4;font-weight:700;margin-top:3px">${esc(roleTxt)}</span>
    `;
    $('#sbFoot').innerHTML = `<button type="button" class="sb-logout-btn" id="btnLogoutSb">Keluar Aplikasi</button>`;
    $('#btnLogoutSb').onclick = doLogout;
  }
}

function nav() {
  if (me && me.mustChange) {
    $('#nav').innerHTML = '';
    $('#sbNav').innerHTML = '';
    return;
  }
  const canInput = !me || me.r === 'admin' || me.r === 'inspector' || me.r === 'both';
  const pCount = Number(state.pendingUsers || 0);
  const admLabel = pCount > 0 ? `Admin & Akun <span class="nav-badge">${pCount}</span>` : 'Admin & Akun';
  const items = [
    ['dash', ICO.chart, 'Dashboard'],
    ...(canInput ? [['in', ICO.plus, 'Input Finding']] : []),
    ['list', ICO.list, 'Findings & Feedback'],
    ['cat', ICO.tbl, 'Kategori Checklist'],
    ...(me && me.r === 'admin' ? [['adm', ICO.admin, admLabel], ['email', ICO.mail, 'Auto-Email']] : [])
  ];

  const html = items.map(([k, i, l]) =>
    `<button type="button" class="${view === k ? 'on' : ''}" data-v="${k}">${i}<span style="display:inline-flex;align-items:center;gap:6px;flex:1">${l}</span></button>`
  ).join('');

  $('#nav').innerHTML = html;
  $('#sbNav').innerHTML = html;
}


$('#nav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };
$('#sbNav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };

function go(v) {
  if (me && me.mustChange) {
    nav();
    forceChangePasswordView();
    return;
  }
  if (v === 'in') {
    if (!me) {
      authModal('Silakan login sebagai Surveillance Inspector untuk menginput finding.', () => go('in'));
      return;
    }
    if (me.r !== 'admin' && me.r !== 'inspector' && me.r !== 'both') {
      toast('Akses ditolak: Hanya Surveillance Inspector yang dapat menginput finding');
      return;
    }

  }

  if ((v === 'adm' || v === 'email') && (!me || me.r !== 'admin')) {
    toast('Khusus Administrator');
    return;
  }
  view = v;
  nav();
  ({ dash: dashView, in: inputView, list: listView, cat: catView, adm: adminView, email: autoEmailView })[v]();
}



// ----------------------------------------------------------------------------
// LOGIN, REGISTER & FORCE CHANGE PASSWORD (POP-UP MODAL)
// ----------------------------------------------------------------------------
function authModal(noticeMsg = '', onSuccess = null) {
  const prev = $('#authMd');
  if (prev) prev.remove();

  let mode = 'login';
  const ov = document.createElement('div');
  ov.id = 'authMd';
  document.body.append(ov);

  const renderAuth = () => {
    ov.innerHTML = `
      <div class="sheet" style="max-width:440px">
        <div class="row" style="margin-bottom:14px;background:var(--bg);padding:4px;border-radius:10px">
          <button type="button" id="tabLogin" style="flex:1;${mode === 'login' ? 'background:#fff;box-shadow:var(--shadow-sm);color:var(--navy)' : 'background:transparent;color:var(--muted)'}">Masuk</button>
          <button type="button" id="tabReg" style="flex:1;${mode === 'reg' ? 'background:#fff;box-shadow:var(--shadow-sm);color:var(--navy)' : 'background:transparent;color:var(--muted)'}">Daftar Akun</button>
        </div>

        ${noticeMsg ? `<div style="background:var(--amber-soft);color:#92400E;padding:9px 12px;border-radius:8px;font-size:12px;font-weight:600;margin-bottom:12px">${esc(noticeMsg)}</div>` : ''}

        ${mode === 'login' ? `
          <h3>Masuk e-Surveillance TB</h3>
          <form id="loginForm" method="post" action="#login" autocomplete="on">
            <label>NIP (Nopeg)
              <input id="nip" name="username" autocomplete="username" placeholder="MASUKKAN NIP" required>
            </label>
            <label>Password
              <input id="pw" name="password" type="password" autocomplete="current-password" placeholder="Masukkan Password" required>
            </label>
            <div class="row" style="margin-top:14px;margin-bottom:0">
              <button type="button" class="s" id="closeAuth" style="flex:1">Batal</button>
              <button type="submit" class="p" style="flex:1">Masuk</button>
            </div>
          </form>
        ` : `
          <h3>Registrasi Akun Baru</h3>
          <p style="font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:12px">
            Akun baru memerlukan persetujuan (ACC) Admin sebelum dapat digunakan untuk masuk.
          </p>
          <form id="regForm" autocomplete="off">
            <label>NIP (ID / Nopeg) <span style="color:var(--red)">*</span>
              <input id="rNip" placeholder="CONTOH: 583453" required>
              <small id="rNipStatus" style="display:block;margin-top:4px;font-size:11.5px;font-weight:600"></small>
            </label>
            <label>Nama Lengkap <span style="color:var(--red)">*</span>

              <input id="rName" placeholder="NAMA LENGKAP SESUAI ID" required>
            </label>
            <label>Unit (Division - 2 atau 3 Huruf) <span style="color:var(--red)">*</span>
              <input id="rDiv" maxlength="3" minlength="2" pattern="[A-Za-z]{2,3}" placeholder="CONTOH: TB / TBR / TBP" required>
            </label>
            <label>Role Akses <span style="color:var(--red)">*</span>
              <select id="rRole" required>
                <option value="">-- PILIH ROLE --</option>
                <option value="inspector">SURVEILLANCE INSPECTOR (INPUT FINDING)</option>
                <option value="responder">ACTION RESPONDER (JAWAB / FEEDBACK FINDING)</option>
                <option value="both">INSPECTOR &amp; RESPONDER (INPUT &amp; FEEDBACK)</option>
              </select>
            </label>

            <label>Password (Min. 8 karakter, huruf + simbol) <span style="color:var(--red)">*</span>
              <input id="rPw" type="password" autocomplete="new-password" required>
            </label>
            <label>Konfirmasi Password <span style="color:var(--red)">*</span>
              <input id="rPw2" type="password" autocomplete="new-password" required>
            </label>
            <div class="row" style="margin-top:14px;margin-bottom:0">
              <button type="button" class="s" id="closeAuth" style="flex:1">Batal</button>
              <button type="submit" class="p" id="btnRegSubmit" style="flex:1">Kirim Pendaftaran</button>
            </div>
          </form>

        `}
      </div>`;

    $('#tabLogin').onclick = () => { mode = 'login'; renderAuth(); };
    $('#tabReg').onclick = () => { mode = 'reg'; renderAuth(); };
    $('#closeAuth').onclick = () => ov.remove();

    if (mode === 'login') {
      $('#loginForm').onsubmit = e => {
        e.preventDefault();
        const nipVal = $('#nip').value.trim().toUpperCase();
        const pwVal = $('#pw').value;
        run(async () => {
          const res = await api('login', { nip: nipVal, pw: pwVal });
          try {
            if (window.PasswordCredential) {
              const cred = new PasswordCredential({
                id: nipVal,
                name: res.u.n,
                password: pwVal
              });
              await navigator.credentials.store(cred);
            }
          } catch (err) {}

          tok = res.t;
          me = res.u;
          localStorage.setItem('srv_tok', tok);
          localStorage.setItem('srv_me', JSON.stringify(me));
          ov.remove();
          hdr();
          nav();
          if (me.mustChange) {
            forceChangePasswordView();
            return;
          }

          await loadAll();
          toast(`Selamat datang, ${me.n}`);
          if (typeof onSuccess === 'function') onSuccess();
          else go(view);
        });
      };
    } else {
      let nipCheckTimer = null;
      let nipTaken = false;
      let lastCheckedNip = '';

      const setRegFieldsDisabled = disabled => {
        ['#rName', '#rDiv', '#rRole', '#rPw', '#rPw2', '#btnRegSubmit'].forEach(sel => {
          const el = $(sel);
          if (el) el.disabled = Boolean(disabled);
        });
      };

      const verifyNipLive = async () => {
        const val = $('#rNip').value.replace(/\s+/g, '').toUpperCase();
        const stEl = $('#rNipStatus');
        if (!val || val.length < 4) {
          nipTaken = false;
          lastCheckedNip = '';
          if (stEl) stEl.textContent = '';
          setRegFieldsDisabled(false);
          return;
        }
        if (val === lastCheckedNip) return;
        lastCheckedNip = val;
        if (stEl) {
          stEl.style.color = 'var(--muted)';
          stEl.textContent = 'Memeriksa ketersediaan NIP...';
        }
        try {
          const chk = await api('check_nip', { nip: val });
          if ($('#rNip').value.replace(/\s+/g, '').toUpperCase() !== val) return;
          if (chk && chk.exists) {
            nipTaken = true;
            if (stEl) {
              stEl.style.color = 'var(--red)';
              stEl.textContent = chk.st === 'pending'
                ? `NIP ${val} sudah terdaftar dan sedang menunggu ACC Admin.`
                : `NIP ${val} sudah terdaftar! Silakan langsung login di tab Masuk.`;
            }
            setRegFieldsDisabled(true);
          } else {
            nipTaken = false;
            if (stEl) {
              stEl.style.color = 'var(--green)';
              stEl.textContent = `NIP ${val} tersedia.`;
            }
            setRegFieldsDisabled(false);
          }
        } catch (err) {
          nipTaken = false;
          if (stEl) stEl.textContent = '';
          setRegFieldsDisabled(false);
        }
      };

      $('#rNip').oninput = e => {
        e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
        nipTaken = false;
        setRegFieldsDisabled(false);
        clearTimeout(nipCheckTimer);
        nipCheckTimer = setTimeout(verifyNipLive, 450);
      };

      $('#rNip').onblur = verifyNipLive;
      $('#rDiv').oninput = e => e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
      $('#regForm').onsubmit = e => {
        e.preventDefault();
        run(async () => {
          if (nipTaken) throw new Error('NIP sudah terdaftar, silakan langsung login di tab Masuk');
          if (!/^[A-Z]{2,3}$/.test($('#rDiv').value)) throw new Error('Unit (Division) harus 2 atau 3 huruf');

          if ($('#rPw').value !== $('#rPw2').value) throw new Error('Konfirmasi password tidak cocok');
          await api('register', {
            nip: $('#rNip').value.trim().toUpperCase(),
            n: $('#rName').value.trim().toUpperCase(),
            div: $('#rDiv').value.trim().toUpperCase(),
            r: $('#rRole').value,
            pw: $('#rPw').value
          });
          toast('Pendaftaran berhasil dikirim! Menunggu ACC Admin.');
          mode = 'login';
          renderAuth();
        });
      };
    }
  };

  renderAuth();
}

function forceChangePasswordView() {
  nav();
  app.innerHTML = `
    <div class="card" style="max-width:440px;margin:28px auto;border-top:4px solid var(--accent)">
      <h3>Wajib Ganti Password Sementara</h3>
      <p style="font-size:12.5px;color:var(--muted)">
        Halo <b>${esc(me.n)}</b>, demi keamanan akun silakan buat password baru Anda sebelum mengakses menu aplikasi.
      </p>
      <label>Password Baru (Min. 8 karakter, huruf + simbol)
        <input id="newPw1" type="password" autocomplete="new-password">
      </label>
      <label>Konfirmasi Password Baru
        <input id="newPw2" type="password" autocomplete="new-password">
      </label>
      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="btnCancelFirstPw" style="flex:1">Keluar</button>
        <button type="button" class="p" id="btnSaveFirstPw" style="flex:1">Simpan &amp; Lanjutkan</button>
      </div>
    </div>`;

  $('#btnCancelFirstPw').onclick = () => doLogout();
  $('#btnSaveFirstPw').onclick = () => run(async () => {
    const p1 = $('#newPw1').value;
    const p2 = $('#newPw2').value;
    if (p1 !== p2) throw new Error('Konfirmasi password tidak cocok');
    await api('chpw_first', { pw: p1 });
    me.mustChange = false;
    localStorage.setItem('srv_me', JSON.stringify(me));
    await loadAll();
    toast('Password berhasil diperbarui');
    go('dash');
  });
}


// ----------------------------------------------------------------------------
// INPUT SURVEILLANCE FINDING (ADAPTIVE 2-COLUMN ON DESKTOP, STACK ON MOBILE)
// ----------------------------------------------------------------------------
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const max = 1280;
        let w = img.width, h = img.height;
        if (w > max || h > max) {
          if (w > h) { h = Math.round(h * (max / w)); w = max; }
          else { w = Math.round(w * (max / h)); h = max; }
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function openPhotoMarkupModal(dataUrl) {
  return new Promise(resolve => {
    const prev = $('#markupMd');
    if (prev) prev.remove();

    const ov = document.createElement('div');
    ov.id = 'markupMd';
    ov.innerHTML = `
      <div class="markup-box">
        <div class="markup-head">
          <div>
            <h3>Tandai Foto (Opsional)</h3>
            <small style="color:var(--muted)">Pilih alat lalu seret di atas foto untuk memberi tanda merah</small>
          </div>
          <button type="button" class="s" id="mkCancel" style="padding:6px 12px">Tanpa Tanda</button>
        </div>
        <div class="markup-tools">
          <button type="button" class="mk-btn active" data-tool="circle">Lingkaran</button>
          <button type="button" class="mk-btn" data-tool="arrow">Panah</button>
          <button type="button" class="mk-btn" data-tool="pen">Coret</button>
          <span style="flex:1"></span>
          <button type="button" class="s" id="mkUndo" style="padding:6px 10px;font-size:12px">Undo</button>
          <button type="button" class="d" id="mkReset" style="padding:6px 10px;font-size:12px">Reset</button>
        </div>
        <div class="markup-canvas-wrap">
          <canvas id="mkCanvas"></canvas>
        </div>
        <div class="markup-foot">
          <button type="button" class="p" id="mkDone" style="width:auto;padding:9px 20px">Gunakan Foto</button>
        </div>
      </div>`;
    document.body.append(ov);

    const canvas = ov.querySelector('#mkCanvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    let tool = 'circle';
    let shapes = []; // { type, x1, y1, x2, y2, pts }
    let drawing = false;
    let cur = null;

    const strokeColor = '#EF4444';
    const getLineWidth = () => Math.max(4, Math.round(canvas.width / 160));

    const drawArrow = (x1, y1, x2, y2, lw) => {
      const headLen = Math.max(18, lw * 4.2);
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fillStyle = strokeColor;
      ctx.fill();
    };

    const drawShape = s => {
      const lw = getLineWidth();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (s.type === 'circle') {
        const cx = (s.x1 + s.x2) / 2;
        const cy = (s.y1 + s.y2) / 2;
        const rx = Math.abs(s.x2 - s.x1) / 2;
        const ry = Math.abs(s.y2 - s.y1) / 2;
        if (rx < 2 && ry < 2) return;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (s.type === 'arrow') {
        drawArrow(s.x1, s.y1, s.x2, s.y2, lw);
      } else if (s.type === 'pen' && s.pts && s.pts.length > 1) {
        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let i = 1; i < s.pts.length; i++) ctx.lineTo(s.pts[i].x, s.pts[i].y);
        ctx.stroke();
      }
    };

    const redraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      shapes.forEach(drawShape);
      if (cur) drawShape(cur);
    };

    const getPos = e => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    const startDraw = e => {
      e.preventDefault();
      drawing = true;
      const p = getPos(e);
      cur = tool === 'pen'
        ? { type: 'pen', pts: [p] }
        : { type: tool, x1: p.x, y1: p.y, x2: p.x, y2: p.y };
      redraw();
    };

    const moveDraw = e => {
      if (!drawing || !cur) return;
      e.preventDefault();
      const p = getPos(e);
      if (cur.type === 'pen') cur.pts.push(p);
      else { cur.x2 = p.x; cur.y2 = p.y; }
      redraw();
    };

    const endDraw = () => {
      if (!drawing || !cur) return;
      drawing = false;
      shapes.push(cur);
      cur = null;
      redraw();
    };

    img.onload = () => {
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      redraw();
    };
    img.src = dataUrl;

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    canvas.addEventListener('touchend', endDraw);

    ov.querySelectorAll('.mk-btn').forEach(btn => {
      btn.onclick = () => {
        tool = btn.dataset.tool;
        ov.querySelectorAll('.mk-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
    });

    const cleanup = () => {
      window.removeEventListener('mouseup', endDraw);
      ov.remove();
    };

    ov.querySelector('#mkUndo').onclick = () => { shapes.pop(); redraw(); };
    ov.querySelector('#mkReset').onclick = () => { shapes = []; redraw(); };
    ov.querySelector('#mkCancel').onclick = () => { cleanup(); resolve(dataUrl); };
    ov.querySelector('#mkDone').onclick = () => {
      const out = shapes.length ? canvas.toDataURL('image/jpeg', 0.82) : dataUrl;
      cleanup();
      resolve(out);
    };
  });
}

function inputView() {
  if (me && me.mustChange) {
    forceChangePasswordView();
    return;
  }
  if (!me) {
    authModal('Silakan login sebagai Surveillance Inspector untuk menginput finding.', () => inputView());
    return;
  }

  photoData = '';
  selectedSubItem = '';
  const now = new Date();
  const todayIso = now.toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const dueIso = new Date(now.getTime() + 86400000).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
  const todayDisp = fmtDateEn(todayIso);
  const dueDisp = fmtDateEn(dueIso);
  const katKeys = Object.keys(state.katMap);

  app.innerHTML = `
    <div class="input-grid-desktop">
      <div>
        <div class="card">
          <h4><span>1. Foto Temuan (Wajib di Awal)</span></h4>
          <input type="file" id="inpCam" accept="image/*" capture="environment" hidden>
          <input type="file" id="inpGal" accept="image/*" hidden>
          <div class="photo-box" id="photoBox"></div>
        </div>

        <div class="card">
          <h4><span>2. Lokasi, Pesawat &amp; Jadwal</span></h4>
          <div class="date-pair">
            <label>Tanggal Surveillance
              <input id="f_sdate" type="text" value="${todayDisp}" readonly>
            </label>
            <label>Due Date (H+1)
              <input id="f_ddate" type="text" value="${dueDisp}" readonly>
            </label>
          </div>

          <label style="margin-top:12px">Area <span style="color:var(--red)">*</span>
            <select id="f_area">
              ${AREA_DEFAULTS.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}
            </select>
          </label>
          <label>Detail Area (Ketik lokasi spesifik)
            <input id="f_darea" type="text" placeholder="CONTOH: ZONE 200 / STATION 1450 / CABIN FWD">
          </label>

          <label>A/C Reg (Maks. 9 Karakter) <span style="color:var(--red)">*</span>
            <input id="f_ac" type="text" maxlength="9" placeholder="CONTOH: PK-GIA / ER-JAI">
          </label>

          <label>Item Finding <span style="color:var(--red)">*</span>
            <select id="f_item">
              ${ITEM_FINDINGS.map(it => `<option value="${esc(it)}">${esc(it)}</option>`).join('')}
            </select>
          </label>
        </div>
      </div>

      <div>
        <div class="card">
          <h4><span>3. Kategori &amp; Checklist</span></h4>
          <label>Pilih Kategori <span style="color:var(--red)">*</span>
            <select id="f_kat">
              <option value="">-- PILIH KATEGORI --</option>
              ${katKeys.map((k, idx) => `<option value="${esc(k)}" data-idx="${idx}">${esc(k.toUpperCase())}</option>`).join('')}
            </select>
          </label>
          <div id="katTableContainer"></div>
        </div>

        <div class="card">
          <h4><span>4. Detail Temuan &amp; UIC</span></h4>
          <label>Deskripsi Temuan
            <textarea id="f_desc" rows="3" placeholder="JELASKAN KONDISI TEMUAN DI LAPANGAN..."></textarea>
          </label>

          <label>UIC (Unit yang Dituju) <span style="color:var(--red)">*</span>
            <div class="row" style="margin-bottom:0">
              <select id="f_uic">
                <option value="">-- PILIH UIC --</option>
                ${state.uics.map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}
              </select>
              <button type="button" class="s" id="addUicBtn" title="Tambah UIC Baru">${ICO.plus}</button>
            </div>
          </label>

          <button type="button" class="p" id="btnSaveFinding" style="margin-top:14px">Simpan Surveillance Finding</button>
        </div>
      </div>
    </div>`;

  const renderPhoto = () => {
    $('#photoBox').innerHTML = photoData
      ? `<div class="photo-preview"><img src="${photoData}"></div>
         <div class="photo-actions" style="margin-top:8px">
           <button type="button" class="s" id="btnCam">${ICO.cam}<span>Foto Ulang</span></button>
           <button type="button" class="d" id="btnDelP">Hapus</button>
         </div>`
      : `<div class="photo-actions">
           <button type="button" class="s" id="btnCam">${ICO.cam}<span>Ambil Foto</span></button>
           <button type="button" class="s" id="btnGal">${ICO.gal}<span>Upload Galeri</span></button>
         </div>
         <small style="display:block;margin-top:8px;color:var(--muted)">Ambil foto langsung dari kamera atau upload dari galeri sebelum mengisi data.</small>`;
    $('#btnCam').onclick = () => $('#inpCam').click();
    if ($('#btnGal')) $('#btnGal').onclick = () => $('#inpGal').click();
    if ($('#btnDelP')) $('#btnDelP').onclick = () => { photoData = ''; renderPhoto(); };
  };
  renderPhoto();

  const onFile = async e => {
    const f = e.target.files[0];
    if (!f) return;
    const raw = await compressImage(f);
    photoData = await openPhotoMarkupModal(raw);
    renderPhoto();
    e.target.value = '';
  };

  $('#inpCam').onchange = onFile;
  $('#inpGal').onchange = onFile;

  $('#f_ac').oninput = e => {
    e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase().slice(0, 9);
  };

  $('#f_kat').onchange = e => {
    const katVal = e.target.value;
    const idx = katKeys.indexOf(katVal);
    selectedSubItem = '';
    const box = $('#katTableContainer');
    if (!katVal || !state.katMap[katVal]) {
      box.innerHTML = '';
      return;
    }
    const themeCls = 'kat-theme-' + (Math.max(0, idx) % 5);
    const rows = state.katMap[katVal];
    box.innerHTML = `
      <div style="font-size:12px;font-weight:600;color:var(--muted);margin-bottom:4px">
        Klik item checklist untuk memilih (klik ulang untuk membatalkan):
      </div>
      <div class="kat-tbl-wrap ${themeCls}">
        <table class="kat-tbl">
          <thead><tr><th style="width:44px">No</th><th>Item Checklist (${esc(katVal.toUpperCase())})</th></tr></thead>
          <tbody>
            ${rows.map((itemText, i) => `
              <tr data-sub="${esc(itemText.toUpperCase())}">
                <td>${i + 1}</td>
                <td>${esc(itemText.toUpperCase())}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    box.querySelectorAll('tbody tr').forEach(tr => {
      tr.onclick = () => {
        const alreadySelected = tr.classList.contains('sel-sub');
        box.querySelectorAll('tbody tr').forEach(r => r.classList.remove('sel-sub'));
        if (alreadySelected) {
          selectedSubItem = '';
          toast('Pilihan checklist dibatalkan');
        } else {
          tr.classList.add('sel-sub');
          selectedSubItem = tr.dataset.sub;
          toast('Checklist terpilih');
        }
      };
    });
  };

  $('#addUicBtn').onclick = () => {
    const ov = document.createElement('div');
    ov.id = 'subMd';
    ov.innerHTML = `
      <div class="sub-box">
        <h3>Tambah UIC Baru</h3>
        <p style="font-size:12px;color:var(--muted)">Wajib 2 atau 3 huruf kapital (tanpa angka/spasi) dan dicegah dari duplikasi.</p>
        <input id="newMasterInp" maxlength="3" placeholder="CONTOH: TB / TBR / TBP" autocomplete="off">
        <div class="row" style="margin-top:12px">
          <button type="button" class="s" id="cancelM" style="flex:1">Batal</button>
          <button type="button" class="p" id="saveM" style="flex:1">Simpan</button>
        </div>
      </div>`;
    document.body.append(ov);
    $('#newMasterInp').oninput = e => { e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3); };
    $('#cancelM').onclick = () => ov.remove();
    $('#saveM').onclick = () => run(async () => {
      const clean = $('#newMasterInp').value.replace(/[^A-Za-z]/g, '').toUpperCase();
      if (!/^[A-Z]{2,3}$/.test(clean)) throw new Error('UIC harus 2 atau 3 huruf');
      const updatedList = await api('add_master', { type: 'uic', val: clean });
      state.uics = updatedList;
      $('#f_uic').innerHTML = `<option value="">-- PILIH UIC --</option>` +
        updatedList.map(x => `<option value="${esc(x)}" ${x === clean ? 'selected' : ''}>${esc(x)}</option>`).join('');
      ov.remove();
      toast(`UIC "${clean}" tersimpan`);
    });
  };

  $('#btnSaveFinding').onclick = () => run(async () => {
    if (!photoData) throw new Error('Foto finding wajib diambil/diupload di bagian awal');
    if (!$('#f_kat').value || !selectedSubItem) throw new Error('Pilih Kategori dan klik item checklist pada tabel');
    const res = await api('save_finding', {
      photo: photoData,
      area: $('#f_area').value.toUpperCase(),
      darea: $('#f_darea').value.trim().toUpperCase(),
      ac: $('#f_ac').value.trim().toUpperCase(),
      item: $('#f_item').value.toUpperCase(),
      kat: $('#f_kat').value.trim().toUpperCase(),
      sub: selectedSubItem.trim().toUpperCase(),
      desc: $('#f_desc').value.trim().toUpperCase(),
      uic: $('#f_uic').value.trim().toUpperCase()
    });
    await loadAll();
    toast(`Finding ${res.id} tersimpan (Due Date: ${fmtDateEn(res.ddate)})`);
    go('list');
  });
}

// ----------------------------------------------------------------------------
// SHARED HELPERS: FEEDBACK MODAL, FINDING CARD & EXPORT OPTIONS
// ----------------------------------------------------------------------------
function triggerDownloadExport(fmt, ids = null) {
  const msg = fmt === 'pdf'
    ? 'Menyiapkan laporan PDF...'
    : 'Menyiapkan laporan Excel...';
  return run(async () => {
    const payload = { fmt };
    if (Array.isArray(ids) && ids.length) payload.ids = ids;
    const res = await api('export', payload);
    const bin = atob(res.base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: res.mimeType }));
    a.download = res.fileName;
    a.click();
    toast('File ' + res.fileName + ' berhasil diunduh');
  }, msg);
}


function promptExportModal(fmt, filteredIds, totalAllCount) {
  const prev = $('#expOptMd');
  if (prev) prev.remove();

  const ov = document.createElement('div');
  ov.id = 'expOptMd';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(2px);z-index:65;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML = `
    <div class="sub-box" style="max-width:400px">
      <h3>Export Laporan ${fmt.toUpperCase()}</h3>
      <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px">
        Pilih cakupan data yang ingin diunduh:
      </p>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button type="button" class="p" id="expOptFiltered">Sesuai Filter Saat Ini (${filteredIds.length} Data)</button>
        <button type="button" class="s" id="expOptAll">Semua Data (${totalAllCount} Data)</button>
        <button type="button" class="s" id="expOptCancel" style="margin-top:4px;color:var(--muted)">Batal</button>
      </div>
    </div>`;
  document.body.append(ov);

  $('#expOptCancel').onclick = () => ov.remove();
  ov.onclick = e => { if (e.target === ov) ov.remove(); };
  $('#expOptFiltered').onclick = () => {
    ov.remove();
    if (!filteredIds.length) { toast('Tidak ada data pada filter saat ini'); return; }
    triggerDownloadExport(fmt, filteredIds);
  };
  $('#expOptAll').onclick = () => {
    ov.remove();
    triggerDownloadExport(fmt, null);
  };
}

function openFeedbackModal(ids, onDone = null) {
  if (!ids.length) return;
  const canRespond = Boolean(me && (me.r === 'admin' || me.r === 'responder' || me.r === 'both'));
  if (!me) {
    authModal('Silakan login sebagai Action Responder untuk mengisi tindak lanjut temuan.', () => openFeedbackModal(ids, onDone));
    return;
  }
  if (!canRespond) {
    toast('Akses ditolak: Hanya Action Responder yang dapat mengisi tindak lanjut');
    return;
  }

  const prev = $('#fbMd');
  if (prev) prev.remove();

  let fbPhoto = '';
  const lockedDiv = (me.div || '-').toUpperCase();
  const isSingle = ids.length === 1;
  const singleItem = isSingle ? state.findings.find(x => x.id === ids[0]) : null;

  const ov = document.createElement('div');
  ov.id = 'fbMd';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);backdrop-filter:blur(2px);z-index:65;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML = `
    <div class="sheet">
      <h3>${isSingle ? `Tindak Lanjut Temuan (${esc(ids[0])})` : `Tindak Lanjut Massal (${ids.length} Temuan)`}</h3>
      ${isSingle && singleItem ? `
        <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:9px;padding:10px;margin-bottom:12px;font-size:12px">
          <div><b>${esc(singleItem.ac || '-')}</b> &bull; ${esc(singleItem.area)} (${esc(singleItem.darea || '-')})</div>
          <div class="kat-title" style="margin-top:4px">${esc(singleItem.kat)}</div>
          <div class="sub-title">&rarr; ${esc(singleItem.sub)}</div>
          <div style="color:#334155;margin-top:4px">${esc(singleItem.desc || '-')}</div>
        </div>
      ` : `<p style="font-size:12px;color:var(--muted)">ID Terpilih: <b>${esc(ids.join(', '))}</b></p>`}

      <label>Unit Penindak Lanjut (Terkunci Sesuai Profil Akun)
        <input type="text" value="${esc(lockedDiv)}" readonly>
      </label>

      <label>Tindakan Perbaikan / Corrective Action <span style="color:var(--red)">*</span>
        <textarea id="fbText" rows="3" placeholder="TULISKAN TINDAKAN PERBAIKAN..."></textarea>
      </label>

      <label>Foto Bukti Perbaikan (Opsional)
        <input type="file" id="fbCam" accept="image/*" capture="environment" hidden>
        <input type="file" id="fbGal" accept="image/*" hidden>
        <div class="photo-box" id="fbPhotoBox" style="margin-top:6px"></div>
      </label>

      <div class="row" style="margin-top:14px">
        <button type="button" class="s" id="closeFb" style="flex:1">Batal</button>
        <button type="button" class="p" id="submitFb" style="flex:1">Simpan &amp; Close (${ids.length})</button>
      </div>
    </div>`;
  document.body.append(ov);

  const renderFbPhoto = () => {
    const box = ov.querySelector('#fbPhotoBox');
    if (!box) return;
    box.innerHTML = fbPhoto
      ? `<div class="photo-preview"><img src="${fbPhoto}" alt="Preview Bukti Perbaikan"></div>
         <div class="photo-actions" style="margin-top:8px">
           <button type="button" class="s" id="btnFbCam">${ICO.cam}<span>Foto Ulang</span></button>
           <button type="button" class="s" id="btnFbGal">${ICO.gal}<span>Ganti Galeri</span></button>
         </div>
         <button type="button" class="d" id="btnFbDel" style="width:100%;margin-top:6px">Hapus Foto</button>`
      : `<div class="photo-actions">
           <button type="button" class="s" id="btnFbCam">${ICO.cam}<span>Ambil Foto</span></button>
           <button type="button" class="s" id="btnFbGal">${ICO.gal}<span>Upload Galeri</span></button>
         </div>
         <small style="display:block;margin-top:8px;color:var(--muted)">Ambil foto langsung dari kamera atau pilih dari galeri.</small>`;

    ov.querySelector('#btnFbCam').onclick = () => ov.querySelector('#fbCam').click();
    ov.querySelector('#btnFbGal').onclick = () => ov.querySelector('#fbGal').click();
    const delBtn = ov.querySelector('#btnFbDel');
    if (delBtn) delBtn.onclick = () => { fbPhoto = ''; renderFbPhoto(); };
  };
  renderFbPhoto();

  const onFbFile = async e => {
    const f = e.target.files[0];
    if (!f) return;
    const raw = await compressImage(f);
    fbPhoto = await openPhotoMarkupModal(raw);
    renderFbPhoto();
    e.target.value = '';
  };

  ov.querySelector('#fbCam').onchange = onFbFile;
  ov.querySelector('#fbGal').onchange = onFbFile;

    ov.querySelector('#closeFb').onclick = () => ov.remove();

  const submitBtn = ov.querySelector('#submitFb');
  submitBtn.onclick = () => {
    const fbVal = (ov.querySelector('#fbText')?.value || '').trim().toUpperCase();
    if (!fbVal) {
      toast('Tindakan perbaikan / Corrective Action wajib diisi');
      return;
    }
    submitBtn.disabled = true;
    const origTxt = submitBtn.textContent;
    submitBtn.textContent = 'Menyimpan...';

    run(async () => {
      try {
        await api('submit_feedback', {
          ids,
          div: lockedDiv,
          fb: fbVal,
          fbphoto: fbPhoto
        });
        await loadAll();
        ov.remove();
        toast(`${ids.length} temuan berhasil di-CLOSE`);
        if (typeof onDone === 'function') onDone();
        else go(view);
      } finally {
        if (submitBtn && submitBtn.isConnected) {
          submitBtn.disabled = false;
          submitBtn.textContent = origTxt;
        }
      }
    });
  };
}


function canEditFinding(f) {
  if (!me || !f) return false;
  if (me.r === 'admin') return true;
  const cbyUpper = String(f.cby || '').trim().toUpperCase();
  const nipUpper = String(me.nip || '').trim().toUpperCase();
  return cbyUpper.startsWith(nipUpper + ' ') || cbyUpper.startsWith(nipUpper + '-');
}

function canEditFeedback(f) {
  if (!me || !f || String(f.status || '').toUpperCase() !== 'CLOSED') return false;
  if (me.r === 'admin') return true;
  if (me.r !== 'responder' && me.r !== 'both') return false;
  const fbbyUpper = String(f.fbby || '').trim().toUpperCase();
  const nipUpper = String(me.nip || '').trim().toUpperCase();
  return fbbyUpper.startsWith(nipUpper + ' ') || fbbyUpper.startsWith(nipUpper + '-');
}

function openEditFeedbackModal(f, onDone = null) {
  if (!canEditFeedback(f)) {
    toast('Akses ditolak: Hanya Responder pengisi tindak lanjut atau Administrator yang dapat mengedit');
    return;
  }
  const prev = $('#editFbMd');
  if (prev) prev.remove();

  let edFbPhoto = '';
  const ov = document.createElement('div');
  ov.id = 'editFbMd';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);backdrop-filter:blur(2px);z-index:66;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML = `
    <div class="sheet" style="max-width:520px">
      <h3>Edit Tindak Lanjut (${esc(f.id)})</h3>
      <p style="font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:12px">
        Dijawab oleh: <b>${esc(f.fbby || '-')}</b> (${esc(f.div || '-')})
      </p>

      <label>Tindakan Perbaikan / Corrective Action <span style="color:var(--red)">*</span>
        <textarea id="edFbText" rows="3">${esc(f.fb || '')}</textarea>
      </label>

      <label>Foto Bukti Perbaikan (Kosongkan jika tidak ingin mengganti foto)
        <input type="file" id="edFbCam" accept="image/*" capture="environment" hidden>
        <input type="file" id="edFbGal" accept="image/*" hidden>
        <div class="photo-box" id="edFbPhotoBox" style="margin-top:6px"></div>
      </label>

      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="btnCancelEditFb" style="flex:1">Batal</button>
        <button type="button" class="p" id="btnSaveEditFb" style="flex:1">Simpan Perubahan</button>
      </div>
    </div>`;
  document.body.append(ov);

  const renderEdFbPhoto = () => {
    const box = ov.querySelector('#edFbPhotoBox');
    const previewUrl = edFbPhoto || f.fbphoto || '';
    box.innerHTML = previewUrl
      ? `<div class="photo-preview"><img src="${previewUrl}" alt="Foto Perbaikan"></div>
         <div class="photo-actions" style="margin-top:8px">
           <button type="button" class="s" id="btnEdFbCam">${ICO.cam}<span>Foto Ulang</span></button>
           <button type="button" class="s" id="btnEdFbGal">${ICO.gal}<span>Ganti Galeri</span></button>
         </div>`
      : `<div class="photo-actions">
           <button type="button" class="s" id="btnEdFbCam">${ICO.cam}<span>Ambil Foto</span></button>
           <button type="button" class="s" id="btnEdFbGal">${ICO.gal}<span>Upload Galeri</span></button>
         </div>`;
    ov.querySelector('#btnEdFbCam').onclick = () => ov.querySelector('#edFbCam').click();
    ov.querySelector('#btnEdFbGal').onclick = () => ov.querySelector('#edFbGal').click();
  };
  renderEdFbPhoto();

  const onEdFbFile = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const raw = await compressImage(file);
    edFbPhoto = await openPhotoMarkupModal(raw);
    renderEdFbPhoto();
    e.target.value = '';
  };

  ov.querySelector('#edFbCam').onchange = onEdFbFile;
  ov.querySelector('#edFbGal').onchange = onEdFbFile;

  ov.querySelector('#btnCancelEditFb').onclick = () => ov.remove();
  ov.querySelector('#btnSaveEditFb').onclick = () => run(async () => {
    const fbVal = (ov.querySelector('#edFbText')?.value || '').trim().toUpperCase();
    if (!fbVal) throw new Error('Tindakan perbaikan / Corrective Action wajib diisi');
    await api('edit_feedback', {
      id: f.id,
      fb: fbVal,
      fbphoto: edFbPhoto
    });
    await loadAll();
    ov.remove();
    toast(`Tindak lanjut ${f.id} berhasil diperbarui`);
    if (typeof onDone === 'function') onDone();
    else go(view);
  });
}


function openEditFindingModal(f, onDone = null) {
  if (!canEditFinding(f)) {
    toast('Akses ditolak: Hanya pembuat finding atau Administrator yang dapat mengedit');
    return;
  }
  const prev = $('#editFMd');
  if (prev) prev.remove();

  let edPhoto = '';
  let edSub = String(f.sub || '').trim().toUpperCase();
  const katKeys = Object.keys(state.katMap || {});
  const curKat = String(f.kat || '').trim().toUpperCase();
  if (curKat && !katKeys.includes(curKat)) katKeys.unshift(curKat);

  const uicList = Array.from(new Set([...(state.uics || []), String(f.uic || '').trim().toUpperCase()].filter(Boolean))).sort();

  const ov = document.createElement('div');
  ov.id = 'editFMd';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.6);backdrop-filter:blur(2px);z-index:66;display:flex;align-items:center;justify-content:center;padding:16px';
  ov.innerHTML = `
    <div class="sheet" style="max-width:620px">
      <h3>Edit Finding (${esc(f.id)})</h3>
      <p style="font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:12px">
        Dibuat oleh: <b>${esc(f.cby || '-')}</b> &bull; Tanggal: <b>${esc(fmtDateEn(f.sdate))}</b>
      </p>

      <label>Foto Temuan (Kosongkan jika tidak ingin mengganti foto)
        <input type="file" id="edCam" accept="image/*" capture="environment" hidden>
        <input type="file" id="edGal" accept="image/*" hidden>
        <div class="photo-box" id="edPhotoBox" style="margin-top:6px"></div>
      </label>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <label>Area <span style="color:var(--red)">*</span>
          <select id="ed_area">
            ${AREA_DEFAULTS.map(a => `<option value="${esc(a)}" ${a === f.area ? 'selected' : ''}>${esc(a)}</option>`).join('')}
          </select>
        </label>
        <label>A/C Reg (Maks. 9 Karakter) <span style="color:var(--red)">*</span>
          <input id="ed_ac" type="text" maxlength="9" value="${esc(f.ac || '')}">
        </label>
      </div>

      <label>Detail Area
        <input id="ed_darea" type="text" value="${esc(f.darea || '')}">
      </label>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <label>Item Finding <span style="color:var(--red)">*</span>
          <select id="ed_item">
            ${ITEM_FINDINGS.map(it => `<option value="${esc(it)}" ${it === f.item ? 'selected' : ''}>${esc(it)}</option>`).join('')}
          </select>
        </label>
        <label>UIC (Unit yang Dituju) <span style="color:var(--red)">*</span>
          <select id="ed_uic">
            ${uicList.map(u => `<option value="${esc(u)}" ${u === f.uic ? 'selected' : ''}>${esc(u)}</option>`).join('')}
          </select>
        </label>
      </div>

      <label>Kategori <span style="color:var(--red)">*</span>
        <select id="ed_kat">
          ${katKeys.map(k => `<option value="${esc(k)}" ${k === curKat ? 'selected' : ''}>${esc(k)}</option>`).join('')}
        </select>
      </label>

      <div id="edKatTableBox" style="margin-bottom:12px"></div>

      <label>Deskripsi Temuan
        <textarea id="ed_desc" rows="3">${esc(f.desc || '')}</textarea>
      </label>

      <div class="row" style="margin-top:14px;margin-bottom:0">
        <button type="button" class="s" id="btnCancelEditF" style="flex:1">Batal</button>
        <button type="button" class="p" id="btnSaveEditF" style="flex:1">Simpan Perubahan</button>
      </div>
    </div>`;
  document.body.append(ov);

  const renderEdPhoto = () => {
    const box = ov.querySelector('#edPhotoBox');
    const previewUrl = edPhoto || f.photo || '';
    box.innerHTML = previewUrl
      ? `<div class="photo-preview"><img src="${previewUrl}" alt="Foto Temuan"></div>
         <div class="photo-actions" style="margin-top:8px">
           <button type="button" class="s" id="btnEdCam">${ICO.cam}<span>Foto Ulang</span></button>
           <button type="button" class="s" id="btnEdGal">${ICO.gal}<span>Ganti Galeri</span></button>
         </div>`
      : `<div class="photo-actions">
           <button type="button" class="s" id="btnEdCam">${ICO.cam}<span>Ambil Foto</span></button>
           <button type="button" class="s" id="btnEdGal">${ICO.gal}<span>Upload Galeri</span></button>
         </div>`;
    ov.querySelector('#btnEdCam').onclick = () => ov.querySelector('#edCam').click();
    ov.querySelector('#btnEdGal').onclick = () => ov.querySelector('#edGal').click();
  };
  renderEdPhoto();

  const onEdFile = async e => {
    const file = e.target.files[0];
    if (!file) return;
    const raw = await compressImage(file);
    edPhoto = await openPhotoMarkupModal(raw);
    renderEdPhoto();
    e.target.value = '';
  };

  ov.querySelector('#edCam').onchange = onEdFile;
  ov.querySelector('#edGal').onchange = onEdFile;

  const renderEdKatTable = katVal => {
    const rows = (state.katMap && state.katMap[katVal]) ? state.katMap[katVal] : (edSub ? [edSub] : []);
    const box = ov.querySelector('#edKatTableBox');
    if (!rows.length) { box.innerHTML = ''; return; }
    const idx = Math.max(0, katKeys.indexOf(katVal));
    box.innerHTML = `
      <div style="font-size:11.5px;font-weight:600;color:var(--muted);margin-bottom:4px">Sub-Item / Checklist:</div>
      <div class="kat-tbl-wrap kat-theme-${idx % 5}">
        <table class="kat-tbl">
          <thead><tr><th style="width:40px">No</th><th>Item Checklist (${esc(katVal)})</th></tr></thead>
          <tbody>
            ${rows.map((txt, i) => {
              const up = String(txt).toUpperCase();
              return `<tr data-sub="${esc(up)}" class="${up === edSub ? 'sel-sub' : ''}"><td>${i + 1}</td><td>${esc(up)}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;
    box.querySelectorAll('tbody tr').forEach(tr => {
      tr.onclick = () => {
        box.querySelectorAll('tbody tr').forEach(r => r.classList.remove('sel-sub'));
        tr.classList.add('sel-sub');
        edSub = tr.dataset.sub;
      };
    });
  };
  renderEdKatTable(curKat);
  ov.querySelector('#ed_kat').onchange = e => {
    edSub = '';
    renderEdKatTable(e.target.value);
  };
  ov.querySelector('#ed_ac').oninput = e => {
    e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase().slice(0, 9);
  };

  ov.querySelector('#btnCancelEditF').onclick = () => ov.remove();
  ov.querySelector('#btnSaveEditF').onclick = () => run(async () => {
    if (!ov.querySelector('#ed_kat').value || !edSub) throw new Error('Pilih Kategori dan Sub-Item checklist');
    await api('edit_finding', {
      id: f.id,
      photo: edPhoto,
      area: ov.querySelector('#ed_area').value.toUpperCase(),
      darea: ov.querySelector('#ed_darea').value.trim().toUpperCase(),
      ac: ov.querySelector('#ed_ac').value.trim().toUpperCase(),
      item: ov.querySelector('#ed_item').value.toUpperCase(),
      kat: ov.querySelector('#ed_kat').value.trim().toUpperCase(),
      sub: edSub.trim().toUpperCase(),
      desc: ov.querySelector('#ed_desc').value.trim().toUpperCase(),
      uic: ov.querySelector('#ed_uic').value.trim().toUpperCase()
    });
    await loadAll();
    ov.remove();
    toast(`Finding ${f.id} berhasil diperbarui`);
    if (typeof onDone === 'function') onDone();
    else go(view);
  });
}

function renderFindingCardHtml(f, { today, repInfo, canRespond, canInteractOpen, selectedIds = null, allowCheckbox = false }) {
  const sDisp = fmtDateEn(f.sdate);
  const dIso = parseIsoDate(f.ddate);
  const dDisp = fmtDateEn(f.ddate);
  const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
  const isDueToday = f.status === 'OPEN' && dIso === today;
  const repStat = repInfo.byId[f.id] || null;
  const clickable = canInteractOpen && f.status === 'OPEN';
  const editable = canEditFinding(f);
  const itemCls = getItemBadgeClass(f.item);

  return `
    <div class="item ${f.status === 'CLOSED' ? 'closed' : ''} ${clickable ? 'can-click' : ''}" data-open-id="${clickable ? esc(f.id) : ''}">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">
        <div style="display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${allowCheckbox && canRespond && f.status === 'OPEN' ? `<input type="checkbox" class="sel-f" data-id="${esc(f.id)}" ${selectedIds && selectedIds.has(f.id) ? 'checked' : ''}>` : ''}
          <b style="font-size:13.5px;color:var(--navy)">${esc(f.id)}</b>
          <span style="color:var(--muted)">&bull;</span>
          <b style="color:var(--blue)">${esc(f.ac || '-')}</b>
          <span class="pill ${itemCls}">${esc(f.item || '-')}</span>
        </div>
        <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
          ${repStat ? `<span class="pill ${repStat.unit ? 'pill-rep' : 'pill-rep-global'}">${repStat.unit ? 'REPETITIVE UNIT' : 'REPETITIVE GLOBAL'}</span>` : ''}
          ${isOverdue ? '<span class="pill pill-due">OVERDUE</span>' : ''}
          ${isDueToday ? '<span class="pill pill-pending">DUE TODAY</span>' : ''}
          <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
        </div>
      </div>

      <div style="font-size:12px;color:var(--muted);margin-bottom:8px;display:flex;flex-wrap:wrap;gap:6px 14px">
        <span>Area: <b style="color:var(--text)">${esc(f.area)}</b></span>
        <span>Detail Area: <b style="color:var(--text)">${esc(f.darea || '-')}</b></span>
        <span>Date: <b style="color:var(--text)">${esc(sDisp)}</b></span>
        <span>Due Date: <b style="color:${isOverdue ? 'var(--red)' : 'var(--text)'}">${esc(dDisp)}</b></span>
      </div>

      <div style="margin-bottom:6px">
        <div class="kat-title">${esc(f.kat)}</div>
        <div class="sub-title">&rarr; ${esc(f.sub)}</div>
      </div>

      <div style="font-size:13px;color:#1e293b;margin-bottom:10px;background:#F8FAFC;padding:8px 10px;border-radius:8px;border:1px solid var(--border)">
        ${esc(f.desc || '-')}
      </div>

      <div style="font-size:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <span>UIC: <b>${esc(f.uic)}</b> &bull; Inspector: <b>${esc(f.cby || '-')}</b>${f.div ? ` &bull; Unit Respon: <b>${esc(f.div)}</b>` : ''}</span>
        <span style="display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${editable ? `<button type="button" class="s btn-edit-finding" data-edit-id="${esc(f.id)}" style="padding:4px 10px;font-size:11.5px">${ICO.edit}<span>Edit Finding</span></button>` : ''}
          ${canEditFeedback(f) ? `<button type="button" class="ex btn-edit-fb" data-edit-fb-id="${esc(f.id)}" style="padding:4px 10px;font-size:11.5px">${ICO.edit}<span>Edit Respon</span></button>` : ''}
          ${clickable ? `<b style="color:var(--blue);font-size:12px">${me ? 'Ketuk kartu untuk tindak lanjut &rarr;' : 'Login untuk tindak lanjut &rarr;'}</b>` : ''}
          ${f.photo ? `<a href="${esc(f.photo)}" target="_blank" class="photo-pill-btn temuan">${ICO.cam}<span>Foto Temuan</span></a>` : ''}
          ${f.fbphoto ? `<a href="${esc(f.fbphoto)}" target="_blank" class="photo-pill-btn perbaikan">${ICO.gal}<span>Foto Perbaikan</span></a>` : ''}
        </span>
      </div>

      ${f.status === 'CLOSED' ? `
        <div style="margin-top:9px;padding:9px 11px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:8px;font-size:12px;color:#065F46">
          <b>Tindakan Perbaikan (${esc(f.fbby)} - ${esc(f.div || '-')}):</b> ${esc(f.fb)}
        </div>` : ''}
    </div>`;
}


// ----------------------------------------------------------------------------
// LIST FINDINGS, FILTERS, SORTABLE TABLE / CARD & FEEDBACK
// ----------------------------------------------------------------------------
function listView() {
  const selectedIds = new Set();
  const today = todayWibStr();
  let viewMode = isDesktop() ? 'table' : 'card';
  let sortKey = 'sdate';
  let sortDir = 'desc';
  let statusFilter = 'ALL';
  let uicFilter = 'ALL';
  let currentFilteredIds = [];

  const canRespond = Boolean(me && (me.r === 'admin' || me.r === 'responder' || me.r === 'both'));

  const canInteractOpen = !me || canRespond;

  const allUics = Array.from(new Set([
    ...(state.uics || []),
    ...(state.findings || []).map(x => String(x.uic || '').trim().toUpperCase()).filter(Boolean)
  ])).sort();

  app.innerHTML = `
    <div class="card" style="padding:14px">
      <div class="ff-toolbar">
        <div class="ff-search-row">
          <div class="ff-search-box">
            ${ICO.search}
            <input id="qSearch" placeholder="Cari ID, A/C Reg, area, item, UIC..." autocomplete="off">
          </div>
          <button type="button" class="s ff-reset-btn" id="btnResetList" title="Reset semua filter">Reset</button>
        </div>

        <div class="ff-filter-row">
          <select id="fStatusList" aria-label="Filter Status">
            <option value="ALL">Status: Semua</option>
            <option value="OPEN">Status: Open</option>
            <option value="CLOSED">Status: Closed</option>
          </select>
          <select id="fUicList" aria-label="Filter UIC">
            <option value="ALL">UIC: Semua Unit</option>
            ${allUics.map(u => `<option value="${esc(u)}">UIC: ${esc(u)}</option>`).join('')}
          </select>
        </div>

        <div class="ff-action-bar">
          <div class="ff-action-left">
            ${canRespond ? `
              <button type="button" class="p" id="btnBatchFb" disabled style="width:auto;padding:7px 12px;font-size:12.5px">
                ${ICO.check}<span id="lblBatchFb">Jawab Massal (0)</span>
              </button>` : ''}
            <span id="lblCountList" class="ff-count-badge"></span>
          </div>
          <div class="ff-action-right">
            <div class="view-switch" role="group" aria-label="Mode Tampilan">
              <button type="button" id="swTable" class="${viewMode === 'table' ? 'active' : ''}">${ICO.tbl}<span>Tabel</span></button>
              <button type="button" id="swCard" class="${viewMode === 'card' ? 'active' : ''}">${ICO.card}<span>Card</span></button>
            </div>
            <button type="button" class="btn-sq xlsx" id="expXlsx" title="Export Excel">${ICO.excel}</button>
            <button type="button" class="btn-sq pdf" id="expPdf" title="Export PDF">${ICO.pdf}</button>
          </div>
        </div>
      </div>
    </div>
    <div id="findingList"></div>`;


  const syncBatchBtn = () => {
    if ($('#btnBatchFb')) {
      $('#btnBatchFb').disabled = selectedIds.size === 0;
      $('#lblBatchFb').textContent = `Jawab Massal (${selectedIds.size})`;
    }
  };

  const sortArrow = key => sortKey === key ? `<span class="sort-ind">${sortDir === 'asc' ? '▲' : '▼'}</span>` : '';

  const renderList = () => {
    const q = $('#qSearch').value.trim().toUpperCase();
    const repInfo = computeRepetitiveAnalysis(state.findings);

    const filtered = state.findings
      .filter(f => {
        if (statusFilter !== 'ALL' && String(f.status || '').toUpperCase() !== statusFilter) return false;
        if (uicFilter !== 'ALL' && String(f.uic || '').toUpperCase() !== uicFilter) return false;
        if (!q) return true;
        const sIso = parseIsoDate(f.sdate);
        const dIso = parseIsoDate(f.ddate);
        const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
        const isRep = Boolean(repInfo.byId[f.id]);
        const searchable = [
          f.id, sIso, fmtDateEn(sIso), dIso, fmtDateEn(dIso), f.ac, f.area, f.darea, f.item,
          f.kat, f.sub, f.uic, f.div, f.status, f.desc, f.cby, f.fbby,
          isOverdue ? 'OVERDUE' : '',
          isRep ? 'REPETITIVE' : ''
        ].join(' ').toUpperCase();
        return q.split(/\s+/).every(term => searchable.includes(term));
      })
      .sort((a, b) => {
        const va = (sortKey === 'sdate' || sortKey === 'ddate')
          ? parseIsoDate(a[sortKey])
          : String(a[sortKey] || '').toUpperCase();
        const vb = (sortKey === 'sdate' || sortKey === 'ddate')
          ? parseIsoDate(b[sortKey])
          : String(b[sortKey] || '').toUpperCase();
        const cmp = va.localeCompare(vb, undefined, { numeric: true });
        return sortDir === 'asc' ? cmp : -cmp;
      });

    currentFilteredIds = filtered.map(x => x.id);
    if ($('#lblCountList')) $('#lblCountList').textContent = `${filtered.length} dari ${state.findings.length} temuan`;

    if (!filtered.length) {
      $('#findingList').innerHTML = '<div class="card">Tidak ada data temuan sesuai filter yang dipilih.</div>';
      return;
    }

    if (viewMode === 'table') {
      $('#findingList').innerHTML = `
        <div class="tbl-wrap">
          <table class="data-tbl">
            <colgroup>
              ${canRespond ? '<col style="width:44px">' : ''}
              <col style="width:138px">
              <col style="width:105px">
              <col style="width:155px">
              <col style="width:270px">
              <col style="width:125px">
              <col style="width:185px">
              <col style="width:125px">
            </colgroup>
            <thead>
              <tr>
                ${canRespond ? '<th style="text-align:center">Pilih</th>' : ''}
                <th class="sortable" data-sort="sdate">ID &amp; Date ${sortArrow('sdate')}</th>
                <th class="sortable" data-sort="ddate">Due Date ${sortArrow('ddate')}</th>
                <th class="sortable" data-sort="ac">A/C &amp; Area ${sortArrow('ac')}</th>
                <th class="sortable" data-sort="kat">Kategori &amp; Temuan ${sortArrow('kat')}</th>
                <th class="sortable" data-sort="uic">UIC &amp; Inspector ${sortArrow('uic')}</th>
                <th class="sortable" data-sort="status">Status &amp; Tindak Lanjut ${sortArrow('status')}</th>
                <th>Foto</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(f => {
                const sDisp = fmtDateEn(f.sdate);
                const dIso = parseIsoDate(f.ddate);
                const dDisp = fmtDateEn(f.ddate);
                const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
                const isDueToday = f.status === 'OPEN' && dIso === today;
                const repStat = repInfo.byId[f.id] || null;
                const clickable = canInteractOpen && f.status === 'OPEN';
                const itemCls = getItemBadgeClass(f.item);
                return `
                  <tr class="${f.status === 'CLOSED' ? 'row-closed' : ''} ${clickable ? 'can-click' : ''}" data-open-id="${clickable ? esc(f.id) : ''}">
                    ${canRespond ? `<td style="text-align:center">${f.status === 'OPEN' ? `<input type="checkbox" class="sel-f" data-id="${esc(f.id)}" ${selectedIds.has(f.id) ? 'checked' : ''}>` : ''}</td>` : ''}
                    <td>
                      <b style="color:var(--navy)">${esc(f.id)}</b><br>
                      <small style="color:var(--muted)">${esc(sDisp)}</small>
                    </td>
                    <td>
                      <b style="color:${isOverdue ? 'var(--red)' : 'var(--text)'}">${esc(dDisp)}</b>
                      ${isOverdue ? '<div style="margin-top:4px"><span class="pill pill-due">OVERDUE</span></div>' : ''}
                      ${isDueToday ? '<div style="margin-top:4px"><span class="pill pill-pending">DUE TODAY</span></div>' : ''}
                    </td>
                    <td>
                      <b style="color:var(--blue)">${esc(f.ac || '-')}</b><br>
                      <span style="font-size:12px;font-weight:600">${esc(f.area)}</span><br>
                      <small style="color:var(--muted)">Detail: ${esc(f.darea || '-')}</small>
                    </td>
                    <td>
                      <span class="pill ${itemCls}" style="margin-bottom:4px">${esc(f.item)}</span>
                      <div class="kat-title">${esc(f.kat)}</div>
                      <div class="sub-title">&rarr; ${esc(f.sub)}</div>
                      <div style="font-size:12px;color:#334155;margin-top:4px">${esc(f.desc || '-')}</div>
                    </td>
                    <td>
                      <b>UIC: ${esc(f.uic)}</b><br>
                      <small style="color:var(--muted)">${esc(f.cby || '-')}</small>
                    </td>
                    <td>
                      <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
                      ${repStat ? `<div style="margin-top:4px"><span class="pill ${repStat.unit ? 'pill-rep' : 'pill-rep-global'}">${repStat.unit ? 'REPETITIVE UNIT' : 'REPETITIVE GLOBAL'}</span></div>` : ''}
                      ${clickable ? `<div style="font-size:11px;color:var(--blue);font-weight:700;margin-top:4px">${me ? 'Klik baris untuk respon' : 'Login untuk respon'}</div>` : ''}
                      ${f.status === 'CLOSED' ? `<div style="font-size:11px;color:#065f46;margin-top:4px"><b>${esc(f.fbby)} (${esc(f.div || '-')}):</b> ${esc(f.fb)}</div>` : ''}
                    </td>
                    <td>
                      <div style="display:flex;flex-direction:column;gap:5px;align-items:flex-start">
                        ${canEditFinding(f) ? `<button type="button" class="s btn-edit-finding" data-edit-id="${esc(f.id)}" style="padding:4px 9px;font-size:11px">${ICO.edit}<span>Edit Finding</span></button>` : ''}
                        ${canEditFeedback(f) ? `<button type="button" class="ex btn-edit-fb" data-edit-fb-id="${esc(f.id)}" style="padding:4px 9px;font-size:11px">${ICO.edit}<span>Edit Respon</span></button>` : ''}
                        ${f.photo ? `<a href="${esc(f.photo)}" target="_blank" class="photo-pill-btn temuan">${ICO.cam}<span>Temuan</span></a>` : '<span style="color:var(--muted)">-</span>'}
                        ${f.fbphoto ? `<a href="${esc(f.fbphoto)}" target="_blank" class="photo-pill-btn perbaikan">${ICO.gal}<span>Perbaikan</span></a>` : ''}
                      </div>
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;

      $('#findingList').querySelectorAll('th.sortable').forEach(th => {
        th.onclick = () => {
          const k = th.dataset.sort;
          if (sortKey === k) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
          else { sortKey = k; sortDir = 'asc'; }
          renderList();
        };
      });
    } else {
      $('#findingList').innerHTML = filtered.map(f =>
        renderFindingCardHtml(f, { today, repInfo, canRespond, canInteractOpen, selectedIds, allowCheckbox: true })
      ).join('');
    }

    $('#findingList').querySelectorAll('.btn-edit-finding').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const target = state.findings.find(x => x.id === btn.dataset.editId);
        if (target) openEditFindingModal(target, () => listView());
      };
    });

    $('#findingList').querySelectorAll('.btn-edit-fb').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const target = state.findings.find(x => x.id === btn.dataset.editFbId);
        if (target) openEditFeedbackModal(target, () => listView());
      };
    });


    $('#findingList').querySelectorAll('.sel-f').forEach(chk => {
      chk.onclick = e => e.stopPropagation();
      chk.onchange = e => {
        if (e.target.checked) selectedIds.add(chk.dataset.id);
        else selectedIds.delete(chk.dataset.id);
        syncBatchBtn();
      };
    });

    $('#findingList').querySelectorAll('[data-open-id]').forEach(el => {

      const id = el.dataset.openId;
      if (!id) return;
      el.onclick = e => {
        if (e.target.closest('a, input, button')) return;
        openFeedbackModal([id], () => listView());
      };
    });
  };

  renderList();
  $('#qSearch').oninput = renderList;
  $('#fStatusList').onchange = e => { statusFilter = e.target.value; renderList(); };
  $('#fUicList').onchange = e => { uicFilter = e.target.value; renderList(); };

  $('#swTable').onclick = () => {
    viewMode = 'table';
    $('#swTable').classList.add('active');
    $('#swCard').classList.remove('active');
    renderList();
  };
  $('#swCard').onclick = () => {
    viewMode = 'card';
    $('#swCard').classList.add('active');
    $('#swTable').classList.remove('active');
    renderList();
  };

  $('#btnResetList').onclick = () => {
    $('#qSearch').value = '';
    statusFilter = 'ALL';
    uicFilter = 'ALL';
    $('#fStatusList').value = 'ALL';
    $('#fUicList').value = 'ALL';
    renderList();
  };

  if ($('#btnBatchFb')) {
    $('#btnBatchFb').onclick = () => openFeedbackModal(Array.from(selectedIds), () => listView());
  }

  $('#expXlsx').onclick = () => promptExportModal('xlsx', currentFilteredIds, state.findings.length);
  $('#expPdf').onclick = () => promptExportModal('pdf', currentFilteredIds, state.findings.length);
}


// ----------------------------------------------------------------------------
// HELPER REPETITIVE: > 3 KALI DALAM <= 9 HARI AKTIF (AUTO-RESET SETELAH 9 HARI)
// MENCakup PENGELOMPOKAN PER UIC DAN GLOBAL LINTAS UIC
// ----------------------------------------------------------------------------
function computeRepetitiveAnalysis(findings) {
  const todayIso = todayWibStr();
  const todayMs = Date.parse(todayIso + 'T00:00:00Z');
  const WINDOW_MS = 9 * 86400000; // 7 hari + 2 hari = 9 hari

  const evaluateGroups = keyFn => {
    const groups = {};
    (findings || []).forEach(f => {
      const iso = parseIsoDate(f.sdate);
      if (!iso) return;
      const ms = Date.parse(iso + 'T00:00:00Z');
      if (isNaN(ms)) return;
      const key = keyFn(f);
      if (!groups[key]) groups[key] = [];
      groups[key].push({ id: f.id, ms });
    });

    const activeIds = new Set();
    Object.values(groups).forEach(arr => {
      if (arr.length <= 3) return; // Wajib muncul > 3 kali (minimal 4 kali)
      arr.sort((a, b) => a.ms - b.ms);
      for (let i = 0; i < arr.length; i++) {
        const winEnd = arr[i].ms + WINDOW_MS;
        const inWin = arr.filter(x => x.ms >= arr[i].ms && x.ms <= winEnd);
        if (inWin.length > 3) {
          const latestMs = inWin[inWin.length - 1].ms;
          // Auto-reset: hanya aktif jika 9 hari dari kejadian terakhir di window belum lewat hari ini
          if (todayMs <= latestMs + WINDOW_MS) {
            inWin.forEach(x => activeIds.add(x.id));
          }
        }
      }
    });
    return activeIds;
  };

  const unitRepIds = evaluateGroups(f =>
    [f.uic || '', f.sub || ''].map(x => String(x).trim().toUpperCase()).join('||')
  );
  const globalRepIds = evaluateGroups(f =>
    String(f.sub || '').trim().toUpperCase()
  );


  const byId = {};
  (findings || []).forEach(f => {
    const u = unitRepIds.has(f.id);
    const g = globalRepIds.has(f.id);
    if (u || g) byId[f.id] = { unit: u, global: g };
  });

  return { unitRepIds, globalRepIds, byId };
}

// ----------------------------------------------------------------------------
// DASHBOARD ANALITIK: STACKED OPEN/CLOSED, DRILL-DOWN CARD & REPETITIVE
// ----------------------------------------------------------------------------
function dashView() {
  const today = todayWibStr();
  const charts = {};
  const drawChart = (key, sel, cfg) => {
    if (!window.Chart) return;
    if (charts[key]) charts[key].destroy();
    const cv = $(sel);
    if (cv) charts[key] = new Chart(cv, cfg);
  };

  let periodMode = dashFilters.periodMode || 'all';
  let customStart = dashFilters.customStart || today;
  let customEnd = dashFilters.customEnd || today;
  let selectedScope = dashFilters.selectedScope || 'TB';
  let selectedUnit = dashFilters.selectedUnit || 'ALL';
  let selectedKatDetail = dashFilters.selectedKatDetail || 'ALL';



  let showAllInspector = false;
  let showAllResponder = false;
  let lastFilteredRows = [];

  const canRespond = Boolean(me && (me.r === 'admin' || me.r === 'responder' || me.r === 'both'));

  const canInteractOpen = !me || canRespond;

  const getWeekBounds = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const day = dt.getUTCDay() || 7;
    const mon = new Date(dt); mon.setUTCDate(dt.getUTCDate() - (day - 1));
    const sun = new Date(mon); sun.setUTCDate(mon.getUTCDate() + 6);
    return [mon.toISOString().slice(0, 10), sun.toISOString().slice(0, 10)];
  };

  const getIsoWeekLabel = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const dayNum = dt.getUTCDay() || 7;
    dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
    const wk = Math.ceil((((dt - yearStart) / 86400000) + 1) / 7);
    return 'W' + String(wk).padStart(2, '0');
  };

  const curYear = today.slice(0, 4);
  const curMonth = today.slice(0, 7);
  const [wkStart, wkEnd] = getWeekBounds(today);

  const openDrillModal = (title, items, subtitle = '', opts = {}) => {
    const prev = $('#md');
    if (prev) prev.remove();
    const repInfo = computeRepetitiveAnalysis(state.findings);
    const enableSubFilter = Boolean(opts.enableSubFilter);
    const sortByDominant = Boolean(opts.sortByDominant);

    // Hitung frekuensi Sub-Item (Col B) untuk dropdown & sorting dominan
    const subCounts = {};
    (items || []).forEach(f => {
      const s = String(f.sub || 'LAINNYA').trim().toUpperCase();
      subCounts[s] = (subCounts[s] || 0) + 1;
    });
    const sortedSubs = Object.entries(subCounts).sort((a, b) => b[1] - a[1]);

    let selectedSubFilter = 'ALL';

    const ov = document.createElement('div');
    ov.id = 'md';
    document.body.style.overflow = 'hidden';
    const closeDrill = () => {
      document.body.style.overflow = '';
      ov.remove();
    };

    ov.innerHTML = `
      <div class="sheet drill-sheet" style="max-width:780px;display:flex;flex-direction:column;overflow:hidden;padding:0">
        <div class="drill-head" style="flex-direction:column;align-items:stretch;gap:8px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
            <div style="min-width:0">
              <h3 style="margin:0">${esc(title)}</h3>
              <small id="drillSubTxt" style="color:var(--muted)">${esc(subtitle || `Menampilkan ${items.length} temuan (ketuk item OPEN untuk tindak lanjut)`)}</small>
            </div>
            <button type="button" class="s" id="closeDrillTop" style="padding:6px 12px;flex-shrink:0">Tutup</button>
          </div>
          ${enableSubFilter && sortedSubs.length > 0 ? `
            <select id="drillSubSelect" style="margin:0;height:36px;font-size:12px;font-weight:600">
              <option value="ALL">SEMUA SUB-ITEM (${items.length})</option>
              ${sortedSubs.map(([s, cnt]) => `<option value="${esc(s)}">${esc(s)} (${cnt})</option>`).join('')}
            </select>
          ` : ''}
        </div>

        <div class="drill-body" id="drillBodyList" style="overflow-y:auto;background:var(--bg)"></div>
      </div>`;
    document.body.append(ov);

    const renderDrillItems = () => {
      let displayItems = [...items];
      if (enableSubFilter && selectedSubFilter !== 'ALL') {
        displayItems = displayItems.filter(f => String(f.sub || 'LAINNYA').trim().toUpperCase() === selectedSubFilter);
      }
      if (sortByDominant) {
        displayItems.sort((a, b) => {
          const sa = String(a.sub || 'LAINNYA').trim().toUpperCase();
          const sb = String(b.sub || 'LAINNYA').trim().toUpperCase();
          const diff = (subCounts[sb] || 0) - (subCounts[sa] || 0);
          if (diff !== 0) return diff;
          return sa.localeCompare(sb);
        });
      }

      $('#drillSubTxt').textContent = subtitle || `Menampilkan ${displayItems.length} temuan${sortByDominant ? ' (diurutkan dari Sub-Item paling dominan)' : ''} (ketuk item OPEN untuk tindak lanjut)`;
      const bodyEl = $('#drillBodyList');
      bodyEl.innerHTML = !displayItems.length
        ? '<div class="card">Tidak ada data temuan pada pilihan ini.</div>'
        : displayItems.map(f => renderFindingCardHtml(f, {
            today,
            repInfo,
            canRespond,
            canInteractOpen,
            allowCheckbox: false
          })).join('');

      bodyEl.querySelectorAll('.btn-edit-finding').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const target = state.findings.find(x => x.id === btn.dataset.editId);
          if (target) openEditFindingModal(target, () => {
            closeDrill();
            renderDash();
          });
        };
      });

      bodyEl.querySelectorAll('[data-open-id]').forEach(el => {
        const id = el.dataset.openId;
        if (!id) return;
        el.onclick = e => {
          if (e.target.closest('a, input, button')) return;
          openFeedbackModal([id], () => {
            closeDrill();
            renderDash();
          });
        };
      });
    };

    renderDrillItems();
    const selEl = ov.querySelector('#drillSubSelect');
    if (selEl) {
      selEl.onchange = e => {
        selectedSubFilter = e.target.value;
        renderDrillItems();
      };
    }
    $('#closeDrillTop').onclick = closeDrill;
    ov.onclick = e => { if (e.target === ov) closeDrill(); };
  };


  const allUnits = Array.from(new Set([
    ...(state.uics || []),
    ...(state.findings || []).map(x => String(x.uic || '').trim().toUpperCase()).filter(Boolean)
  ])).sort();

  const allKats = Array.from(new Set([
    ...Object.keys(state.katMap || {}),
    ...(state.findings || []).map(x => String(x.kat || '').trim().toUpperCase()).filter(Boolean)
  ])).sort();

  app.innerHTML = `
    <div class="card">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
        <div>
          <h3 style="margin:0">Executive Dashboard e-Surveillance TB</h3>
          <small style="color:var(--muted)">Klik KPI, Bar Open/Closed, Top 3, atau sel tabel Unit untuk melihat detail temuan</small>
        </div>
        <div class="row" style="margin:0;align-items:center">
          <button type="button" class="btn-sq xlsx" id="dashXlsx" title="Export Excel">${ICO.excel}</button>
          <button type="button" class="btn-sq pdf" id="dashPdf" title="Export PDF">${ICO.pdf}</button>
          ${me && me.r === 'admin' ? `<button type="button" class="btn-ai-summary" id="dashPpt" title="Generate Executive Summary (AI)">${ICO.gemini}<span>Generate Summary</span></button>` : ''}
        </div>
      </div>

      <div class="dash-scope-bar" id="dScopeBar">
        <span class="scope-label">Cakupan Data:</span>
        <button type="button" class="scope-btn ${selectedScope === 'TB' ? 'active' : ''}" data-scope="TB">UNIT TB</button>
        <button type="button" class="scope-btn ${selectedScope === 'NON-TB' ? 'active' : ''}" data-scope="NON-TB">NON-TB</button>
        <button type="button" class="scope-btn ${selectedScope === 'ALL' ? 'active' : ''}" data-scope="ALL">ALL DATA</button>
      </div>

      <div class="dash-filter-bar">
        <select id="dPeriod" aria-label="Filter Periode">

          <option value="all" selected>PERIODE: SEMUA DATA</option>
          <option value="today">HARI INI (${fmtDateEn(today)})</option>
          <option value="week">WEEK (MINGGU INI)</option>
          <option value="month">MONTH (BULAN INI)</option>
          <option value="weekly">WEEKLY (TREN MINGGUAN ${curYear})</option>
          <option value="monthly">MONTHLY (TREN BULANAN ${curYear})</option>
          <option value="custom">PILIH PERIODE (RENTANG TANGGAL)</option>
        </select>

        <select id="dUnitFilter" aria-label="Filter Unit UIC">
          <option value="ALL" selected>UNIT (UIC): SEMUA UNIT</option>
          ${allUnits.map(u => `<option value="${esc(u)}">UNIT: ${esc(u)}</option>`).join('')}
        </select>
      </div>

      <div id="customDateBar" class="dash-custom-date" hidden>
        <label>Dari Tanggal
          <input type="date" id="dDateStart" value="${customStart}">
        </label>
        <label>Sampai Tanggal
          <input type="date" id="dDateEnd" value="${customEnd}">
        </label>
        <button type="button" class="p" id="btnApplyDateRange" style="height:40px">Terapkan</button>
      </div>

      <div id="activeFilterBanner" class="active-filter-banner" hidden>
        <span id="activeFilterTxt"></span>
        <button type="button" id="btnClearUnitFilter">Reset Filter Unit</button>
      </div>

    </div>


    <div class="kpi-grid" id="dashKpis"></div>

    <div class="card">
      <h4><span id="lblTrendTitle">Tren Temuan Baru vs Penyelesaian</span><small id="lblDailySummary" style="color:var(--muted)"></small></h4>
      <div style="height:240px"><canvas id="chDaily"></canvas></div>
    </div>

    <div class="card">
      <h4><span>Temuan per Kategori (Open vs Closed)</span><small style="color:var(--muted)">Klik bar untuk filter detail &amp; lihat data</small></h4>
      <div id="katChartWrap" style="height:220px"><canvas id="chKat"></canvas></div>
    </div>

    <div class="chart-grid">
      <div class="card"><h4>Status Temuan</h4><div style="height:230px"><canvas id="chStatus"></canvas></div></div>
      <div class="card"><h4>Temuan per Area (Open vs Closed)</h4><div style="height:230px"><canvas id="chArea"></canvas></div></div>
      <div class="card"><h4>Item Finding (Open vs Closed)</h4><div style="height:230px"><canvas id="chItem"></canvas></div></div>
      <div class="card"><h4>Distribusi per UIC / Unit (Open vs Closed)</h4><div style="height:240px"><canvas id="chUic"></canvas></div></div>
    </div>

    <div class="card">
      <h4>
        <span>Matriks Performa &amp; Repetitive per Unit (UIC)</span>
        <small style="color:var(--muted)">Repetitive = &gt;3x dalam 9 hari aktif (auto-reset setelah 9 hari) &bull; Klik angka untuk detail</small>
      </h4>
      <div id="unitMatrixWrap"></div>
    </div>

    <div class="card">
      <h4>
        <span id="lblSubDoughnutTitle">Proporsi Detail Checklist per Kategori</span>
        <small style="color:var(--muted)">Klik potongan grafik untuk melihat detail</small>
      </h4>
      <div style="height:260px"><canvas id="chSubDoughnut"></canvas></div>
    </div>

    <div id="katSubDoughnutGrid" class="chart-grid"></div>


    <div class="card">
      <h4>
        <span id="lblSubChartTitle">Detail Checklist (Open vs Closed)</span>
        <select id="dKatDetail" style="width:auto;min-width:190px;max-width:280px;margin:0;padding:4px 26px 4px 10px;font-size:11.5px;height:30px">
          <option value="ALL">SEMUA KATEGORI</option>
          ${allKats.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join('')}
        </select>
      </h4>
      <div id="subChartWrap" style="height:320px"><canvas id="chSub"></canvas></div>
    </div>


    <div class="chart-grid">

      <div class="card">
        <h4>
          <span>Surveillance Inspector</span>
          <button type="button" class="s" id="btnToggleInsp" style="padding:3px 10px;font-size:11px">Lihat Semua</button>
        </h4>
        <div id="rankInspector" class="rank-list"></div>
      </div>
      <div class="card">
        <h4>
          <span>Action Responder</span>
          <button type="button" class="s" id="btnToggleResp" style="padding:3px 10px;font-size:11px">Lihat Semua</button>
        </h4>
        <div id="rankResponder" class="rank-list"></div>
      </div>
    </div>`;

  const renderDash = () => {
    const repInfo = computeRepetitiveAnalysis(state.findings);
    const isTbUnit = u => String(u || '').trim().toUpperCase().startsWith('TB');

    // Sync tombol aktif scope
    document.querySelectorAll('#dScopeBar .scope-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.scope === selectedScope);
    });

    // Update isi dropdown UNIT (UIC) mengikuti scope yang dipilih
    const scopedUnits = allUnits.filter(u => {
      if (selectedScope === 'TB') return isTbUnit(u);
      if (selectedScope === 'NON-TB') return !isTbUnit(u);
      return true;
    });
    const uSelEl = $('#dUnitFilter');
    if (uSelEl) {
      const allLabel = selectedScope === 'TB'
        ? 'UNIT (UIC): SEMUA TB'
        : selectedScope === 'NON-TB'
          ? 'UNIT (UIC): SEMUA NON-TB'
          : 'UNIT (UIC): SEMUA UNIT';
      uSelEl.innerHTML = `<option value="ALL">${allLabel}</option>` +
        scopedUnits.map(u => `<option value="${esc(u)}" ${selectedUnit === u ? 'selected' : ''}>UNIT: ${esc(u)}</option>`).join('');
      uSelEl.value = selectedUnit;
    }

    const rows = state.findings.filter(f => {
      const sIso = parseIsoDate(f.sdate);
      const uicUp = String(f.uic || '').trim().toUpperCase();
      if (selectedScope === 'TB' && !isTbUnit(uicUp)) return false;
      if (selectedScope === 'NON-TB' && isTbUnit(uicUp)) return false;
      if (selectedUnit !== 'ALL' && uicUp !== selectedUnit) return false;
      if (periodMode === 'today' && sIso !== today) return false;
      if (periodMode === 'week' && !(sIso >= wkStart && sIso <= wkEnd)) return false;
      if (periodMode === 'month' && !sIso.startsWith(curMonth)) return false;
      if ((periodMode === 'weekly' || periodMode === 'monthly') && !sIso.startsWith(curYear)) return false;
      if (periodMode === 'custom') {
        if (customStart && sIso < customStart) return false;
        if (customEnd && sIso > customEnd) return false;
      }
      return true;
    });

    lastFilteredRows = rows;


    const unitSelEl = $('#dUnitFilter');
    if (unitSelEl) {
      unitSelEl.classList.toggle('is-filtered', selectedUnit !== 'ALL');
    }
    const afBanner = $('#activeFilterBanner');
    if (afBanner) {
      if (selectedUnit !== 'ALL') {
        afBanner.hidden = false;
        $('#activeFilterTxt').textContent = `FILTER UNIT AKTIF: ${selectedUnit} — Dashboard & Executive Summary menampilkan data unit ${selectedUnit} saja.`;
      } else {
        afBanner.hidden = true;
      }
    }

    const total = rows.length;

    const closedList = rows.filter(x => x.status === 'CLOSED');
    const openList = rows.filter(x => x.status !== 'CLOSED');
    const overdueList = rows.filter(x => {
      const dIso = parseIsoDate(x.ddate);
      return x.status === 'OPEN' && dIso && dIso < today;
    });
    const repList = rows.filter(x => Boolean(repInfo.byId[x.id]));
    const rate = total ? Math.round((closedList.length / total) * 100) : 0;

    $('#dashKpis').innerHTML = `
      <div class="kpi-card kpi-click" data-kpi="all"><small>Total Findings</small><div class="kpi-val">${total}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="open" style="border-top-color:var(--red)"><small>Status Open</small><div class="kpi-val" style="color:var(--red)">${openList.length}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="closed" style="border-top-color:var(--green)"><small>Status Closed</small><div class="kpi-val" style="color:var(--green)">${closedList.length}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="overdue" style="border-top-color:#b91c1c"><small>Overdue (Lewat Due)</small><div class="kpi-val" style="color:#b91c1c">${overdueList.length}</div><div class="kpi-sub">Melewati batas H+1</div></div>
      <div class="kpi-card kpi-click" data-kpi="rep" style="border-top-color:#7c3aed"><small>Repetitive (&gt;3x / 9 Hr)</small><div class="kpi-val" style="color:#7c3aed">${repList.length}</div><div class="kpi-sub">Aktif 9 hari berjalan</div></div>
      <div class="kpi-card kpi-click" data-kpi="closed" style="border-top-color:var(--blue)"><small>Closure Rate</small><div class="kpi-val" style="color:var(--blue)">${rate}%</div><div class="kpi-sub">${closedList.length} dari ${total} selesai</div></div>
    `;

    $('#dashKpis').querySelectorAll('.kpi-click').forEach(card => {
      card.onclick = () => {
        const k = card.dataset.kpi;
        if (k === 'open') openDrillModal('Detail Findings - STATUS OPEN', openList);
        else if (k === 'closed') openDrillModal('Detail Findings - STATUS CLOSED', closedList);
        else if (k === 'overdue') openDrillModal('Detail Findings - OVERDUE', overdueList);
        else if (k === 'rep') openDrillModal('Detail Findings - REPETITIVE (>3x dalam 9 Hari Aktif)', repList);
        else openDrillModal('Detail Semua Findings Terfilter', rows);
      };
    });

    // Trend Chart Buckets
    const bucketMap = {};
    let orderedKeys = [];
    let chartLabels = [];
    let unitName = 'hari';

    if (periodMode === 'monthly') {
      $('#lblTrendTitle').textContent = `Tren Bulanan Tahun ${curYear} (Month-to-Month)`;
      unitName = 'bulan';
      orderedKeys = [...EN_MONTHS];
      orderedKeys.forEach(k => bucketMap[k] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] });
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        if (sIso.startsWith(curYear)) {
          const mKey = EN_MONTHS[Number(sIso.slice(5, 7)) - 1];
          if (bucketMap[mKey]) { bucketMap[mKey].inCnt += 1; bucketMap[mKey].inRows.push(x); }
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          if (cIso.startsWith(curYear)) {
            const mKey = EN_MONTHS[Number(cIso.slice(5, 7)) - 1];
            if (bucketMap[mKey]) { bucketMap[mKey].outCnt += 1; bucketMap[mKey].outRows.push(x); }
          }
        }
      });
      chartLabels = orderedKeys;
    } else if (periodMode === 'weekly') {
      $('#lblTrendTitle').textContent = `Tren Mingguan Tahun ${curYear} (Week-to-Week)`;
      unitName = 'minggu';
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        if (sIso.startsWith(curYear)) {
          const wk = getIsoWeekLabel(sIso);
          if (!bucketMap[wk]) bucketMap[wk] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
          bucketMap[wk].inCnt += 1; bucketMap[wk].inRows.push(x);
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          if (cIso.startsWith(curYear)) {
            const wk = getIsoWeekLabel(cIso);
            if (!bucketMap[wk]) bucketMap[wk] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
            bucketMap[wk].outCnt += 1; bucketMap[wk].outRows.push(x);
          }
        }
      });
      orderedKeys = Object.keys(bucketMap).sort();
      chartLabels = orderedKeys;
    } else if (periodMode === 'week') {
      $('#lblTrendTitle').textContent = `Tren Minggu Ini (${fmtDateEn(wkStart)} - ${fmtDateEn(wkEnd)})`;
      unitName = 'hari';
      const [y, m, d] = wkStart.split('-').map(Number);
      for (let i = 0; i < 7; i++) {
        const dt = new Date(Date.UTC(y, m - 1, d + i));
        const iso = dt.toISOString().slice(0, 10);
        const lbl = `${DAY_NAMES[dt.getUTCDay()]} (${fmtDateEn(iso).slice(0, 6)})`;
        orderedKeys.push(lbl);
        bucketMap[lbl] = { iso, inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
      }
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        const foundIn = orderedKeys.find(k => bucketMap[k].iso === sIso);
        if (foundIn) { bucketMap[foundIn].inCnt += 1; bucketMap[foundIn].inRows.push(x); }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          const foundOut = orderedKeys.find(k => bucketMap[k].iso === cIso);
          if (foundOut) { bucketMap[foundOut].outCnt += 1; bucketMap[foundOut].outRows.push(x); }
        }
      });
      chartLabels = orderedKeys;
    } else if (periodMode === 'today') {
      $('#lblTrendTitle').textContent = `Ringkasan Hari Ini (${fmtDateEn(today)})`;
      unitName = 'hari';
      orderedKeys = [today];
      bucketMap[today] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        if (sIso === today) {
          bucketMap[today].inCnt += 1; bucketMap[today].inRows.push(x);
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          if (cIso === today) {
            bucketMap[today].outCnt += 1; bucketMap[today].outRows.push(x);
          }
        }
      });
      chartLabels = [fmtDateEn(today)];
    } else if (periodMode === 'custom') {
      $('#lblTrendTitle').textContent = `Tren Periode (${fmtDateEn(customStart)} - ${fmtDateEn(customEnd)})`;
      unitName = 'hari';
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        if (sIso && (!customStart || sIso >= customStart) && (!customEnd || sIso <= customEnd)) {
          if (!bucketMap[sIso]) bucketMap[sIso] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
          bucketMap[sIso].inCnt += 1; bucketMap[sIso].inRows.push(x);
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          if (cIso && (!customStart || cIso >= customStart) && (!customEnd || cIso <= customEnd)) {
            if (!bucketMap[cIso]) bucketMap[cIso] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
            bucketMap[cIso].outCnt += 1; bucketMap[cIso].outRows.push(x);
          }
        }
      });
      orderedKeys = Object.keys(bucketMap).sort();
      chartLabels = orderedKeys.map(k => fmtDateEn(k));
    } else if (periodMode === 'month') {
      const mTitle = EN_MONTHS[Number(curMonth.slice(5, 7)) - 1] + ' ' + curYear;
      $('#lblTrendTitle').textContent = `Tren Bulan Ini (${mTitle})`;
      unitName = 'hari';
      rows.forEach(x => {
        const sIso = parseIsoDate(x.sdate);
        if (sIso.startsWith(curMonth)) {
          if (!bucketMap[sIso]) bucketMap[sIso] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
          bucketMap[sIso].inCnt += 1; bucketMap[sIso].inRows.push(x);
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const cIso = parseIsoDate(x.fbat);
          if (cIso.startsWith(curMonth)) {
            if (!bucketMap[cIso]) bucketMap[cIso] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
            bucketMap[cIso].outCnt += 1; bucketMap[cIso].outRows.push(x);
          }
        }
      });
      orderedKeys = Object.keys(bucketMap).sort();
      chartLabels = orderedKeys.map(k => fmtDateEn(k));
    } else {

      $('#lblTrendTitle').textContent = 'Tren Temuan Baru vs Penyelesaian (Semua Data)';
      unitName = 'hari';
      rows.forEach(x => {
        const inDay = parseIsoDate(x.sdate);
        if (inDay) {
          if (!bucketMap[inDay]) bucketMap[inDay] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
          bucketMap[inDay].inCnt += 1; bucketMap[inDay].inRows.push(x);
        }
        if (x.status === 'CLOSED' && x.fbat) {
          const outDay = parseIsoDate(x.fbat);
          if (outDay) {
            if (!bucketMap[outDay]) bucketMap[outDay] = { inCnt: 0, outCnt: 0, inRows: [], outRows: [] };
            bucketMap[outDay].outCnt += 1; bucketMap[outDay].outRows.push(x);
          }
        }
      });
      orderedKeys = Object.keys(bucketMap).sort();
      chartLabels = orderedKeys.map(k => fmtDateEn(k));
    }

    const activeBuckets = orderedKeys.filter(k => bucketMap[k].inCnt > 0 || bucketMap[k].outCnt > 0).length || 1;
    const avgIn = total ? (total / activeBuckets).toFixed(1) : '0';
    const avgOut = closedList.length ? (closedList.length / activeBuckets).toFixed(1) : '0';
    $('#lblDailySummary').textContent = `Rata-rata: ${avgIn} temuan/${unitName} | ${avgOut} selesai/${unitName}`;

        // Trend Bar Options (Proporsional, Tidak Ceking & Selaras Tema Navy-Teal)
    drawChart('daily', '#chDaily', {
      type: 'bar',
      data: {
        labels: chartLabels,
        datasets: [
          {
            label: 'Temuan Masuk',
            data: orderedKeys.map(k => bucketMap[k].inCnt),
            backgroundColor: '#00529B',
            borderRadius: 5,
            categoryPercentage: 0.72,
            barPercentage: 0.85,
            maxBarThickness: 44
          },
          {
            label: 'Temuan Closed',
            data: orderedKeys.map(k => bucketMap[k].outCnt),
            backgroundColor: '#0D9488',
            borderRadius: 5,
            categoryPercentage: 0.72,
            barPercentage: 0.85,
            maxBarThickness: 44
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onHover: (evt, els) => {
          if (evt.native && evt.native.target) evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
        },
        onClick: (evt, els) => {
          if (!els.length) return;
          const idx = els[0].index;
          const dsIdx = els[0].datasetIndex;
          const b = bucketMap[orderedKeys[idx]];
          if (!b) return;
          openDrillModal(`${dsIdx === 0 ? 'Temuan Masuk' : 'Temuan Closed'} - ${chartLabels[idx]}`, dsIdx === 0 ? b.inRows : b.outRows);
        },
        layout: { padding: { top: 24 } },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { font: { size: 11, weight: '600' }, color: '#334155' } },
          y: { display: false }
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, font: { size: 11.5, weight: '600' } }
          },
          datalabels: {
            display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
            anchor: 'end',
            align: 'top',
            offset: 2,
            color: '#0F172A',
            font: { weight: '800', size: 11 }
          }
        }
      }
    });


    // Helper Stacked Bar Chart: Open vs Closed + Total Label
    const groupOpenClosed = (list, key) => {
      const m = {};
      list.forEach(x => {
        const k = String(x[key] || 'LAINNYA').trim().toUpperCase();
        if (!m[k]) m[k] = { open: 0, closed: 0, total: 0, rows: [], openRows: [], closedRows: [] };
        m[k].total++;
        m[k].rows.push(x);
        if (x.status === 'CLOSED') { m[k].closed++; m[k].closedRows.push(x); }
        else { m[k].open++; m[k].openRows.push(x); }
      });
      return Object.fromEntries(Object.entries(m).sort((a, b) => b[1].total - a[1].total));
    };

    const buildStackedOpts = (horizontal, rawKeys, groupedObj, titlePrefix, extraClick = null) => ({
      indexAxis: horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      onHover: (evt, els) => {
        if (evt.native && evt.native.target) evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
      },
      onClick: (evt, els) => {
        if (!els.length) return;
        const idx = els[0].index;
        const dsIdx = els[0].datasetIndex;
        const rawKey = rawKeys[idx];
        const grp = groupedObj[rawKey];
        if (!grp) return;
        if (typeof extraClick === 'function') extraClick(rawKey);
        if (dsIdx === 0) openDrillModal(`${titlePrefix}: ${rawKey} (OPEN)`, grp.openRows);
        else if (dsIdx === 1) openDrillModal(`${titlePrefix}: ${rawKey} (CLOSED)`, grp.closedRows);
        else openDrillModal(`${titlePrefix}: ${rawKey} (SEMUA)`, grp.rows);
      },
      layout: { padding: horizontal ? { right: 56, left: 4 } : { top: 28 } },
      scales: {
        x: {
          stacked: true,
          display: !horizontal,
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 11, weight: '600', family: "'Inter', sans-serif" }, color: '#475569' }
        },
        y: {
          stacked: true,
          display: horizontal,
          grid: { display: false },
          border: { display: false },
          ticks: {
            autoSkip: false,
            padding: 8,
            font: { size: 11, weight: '600', family: "'Inter', sans-serif" },
            color: '#334155'
          }
        }
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: {
            usePointStyle: true,
            pointStyle: 'circle',
            boxWidth: 8,
            boxHeight: 8,
            padding: 14,
            font: { size: 11.5, weight: '600', family: "'Inter', sans-serif" },
            color: '#334155',
            filter: item => item.text !== 'Total'
          }
        },
        tooltip: {
          backgroundColor: '#0F172A',
          titleFont: { size: 12, weight: '700', family: "'Inter', sans-serif" },
          bodyFont: { size: 11.5, family: "'Inter', sans-serif" },
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            title: items => rawKeys[items[0].dataIndex] || '',
            footer: items => {
              const idx = items[0].dataIndex;
              const grp = groupedObj[rawKeys[idx]];
              return grp ? `Total Findings: ${grp.total}` : '';
            }
          }
        },
        datalabels: {
          clip: false,
          display: ctx => {
            if (ctx.datasetIndex === 2) return (groupedObj[rawKeys[ctx.dataIndex]]?.total || 0) > 0;
            return Number(ctx.dataset.data[ctx.dataIndex]) > 0;
          },
          anchor: ctx => ctx.datasetIndex === 2 ? 'end' : 'center',
          align: ctx => ctx.datasetIndex === 2 ? (horizontal ? 'right' : 'top') : 'center',
          offset: ctx => ctx.datasetIndex === 2 ? 6 : 0,
          color: ctx => ctx.datasetIndex === 2 ? '#0F172A' : '#FFFFFF',
          font: ctx => ({
            weight: '700',
            size: ctx.datasetIndex === 2 ? 11.5 : 11,
            family: "'Inter', sans-serif"
          }),
          formatter: (val, ctx) => {
            if (ctx.datasetIndex === 2) {
              const tot = groupedObj[rawKeys[ctx.dataIndex]]?.total || 0;
              return `${tot}`;
            }
            return val;
          }
        }
      }
    });

    // Palet Selaras Tema GMF AeroAsia (Warm Amber-Gold untuk Open, Deep Teal-Blue untuk Closed)
    const makeStackedDatasets = (rawKeys, groupedObj, isHorizontal = true) => [
      {
        label: 'Open',
        data: rawKeys.map(k => groupedObj[k].open),
        backgroundColor: '#D97706',
        hoverBackgroundColor: '#B45309',
        borderRadius: 4,
        ...(isHorizontal
          ? { barThickness: 22, maxBarThickness: 26 }
          : { categoryPercentage: 0.68, barPercentage: 0.85, maxBarThickness: 56 })
      },
      {
        label: 'Closed',
        data: rawKeys.map(k => groupedObj[k].closed),
        backgroundColor: '#0D9488',
        hoverBackgroundColor: '#0F766E',
        borderRadius: 4,
        ...(isHorizontal
          ? { barThickness: 22, maxBarThickness: 26 }
          : { categoryPercentage: 0.68, barPercentage: 0.85, maxBarThickness: 56 })
      },
      {
        label: 'Total',
        data: rawKeys.map(() => 0),
        backgroundColor: 'transparent',
        borderWidth: 0
      }
    ];


    // 1. Kategori
    const katGrp = groupOpenClosed(rows, 'kat');
    const katKeys = Object.keys(katGrp);
    const katWrap = $('#katChartWrap');
    if (katWrap) katWrap.style.height = Math.max(200, katKeys.length * 44 + 48) + 'px';

    drawChart('kat', '#chKat', {
      type: 'bar',
      data: {
        labels: katKeys.map(k => formatCompactAxisLabel(k, 38, 2)),
        datasets: makeStackedDatasets(katKeys, katGrp)
      },
      options: buildStackedOpts(true, katKeys, katGrp, 'Kategori', chosenKat => {
        selectedKatDetail = chosenKat;
        if ($('#dKatDetail')) $('#dKatDetail').value = chosenKat;
      })
    });

    // 2. Detail Checklist (Doughnut + Bar Full-Width)
    const subSource = selectedKatDetail === 'ALL'
      ? rows
      : rows.filter(x => String(x.kat || '').toUpperCase() === selectedKatDetail);
    const subGrp = groupOpenClosed(subSource, 'sub');
    const subKeys = Object.keys(subGrp);

    // 2a. Doughnut Proporsi Detail Checklist per Kategori
    const dnIsAll = selectedKatDetail === 'ALL';
    const dnGrp = dnIsAll ? katGrp : subGrp;
    const dnKeys = Object.keys(dnGrp);
    const dnPalette = [
      '#00529B', '#0D9488', '#D97706', '#7C3AED', '#DC2626',
      '#0284C7', '#16A34A', '#9A3412', '#BE123C', '#475569'
    ];
    if ($('#lblSubDoughnutTitle')) {
      $('#lblSubDoughnutTitle').textContent = dnIsAll
        ? 'Proporsi Detail Checklist per Kategori'
        : `Proporsi Checklist: ${selectedKatDetail}`;
    }

    drawChart('subDoughnut', '#chSubDoughnut', {
      type: 'doughnut',
      data: {
        labels: dnKeys.map(k => formatCompactAxisLabel(k, 32, 1)),
        datasets: [{
          data: dnKeys.map(k => dnGrp[k].total),
          backgroundColor: dnKeys.map((_, i) => dnPalette[i % dnPalette.length]),
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onHover: (evt, els) => {
          if (evt.native && evt.native.target) evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
        },
        onClick: (evt, els) => {
          if (!els.length) return;
          const rawKey = dnKeys[els[0].index];
          const grp = dnGrp[rawKey];
          if (!grp) return;
          openDrillModal(`${dnIsAll ? 'Kategori' : 'Checklist'}: ${rawKey}`, grp.rows);
        },
        plugins: {
          legend: {
            position: isDesktop() ? 'right' : 'bottom',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 9,
              padding: 10,
              font: { size: 11, weight: '600' }
            }
          },
          tooltip: {
            callbacks: {
              title: items => dnKeys[items[0].dataIndex] || '',
              label: ctx => {
                const val = Number(ctx.raw || 0);
                const tot = subSource.length || 1;
                const pct = Math.round((val / tot) * 100);
                return ` ${val} temuan (${pct}%)`;
              }
            }
          },
          datalabels: {
            display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
            color: '#FFFFFF',
            font: { weight: '800', size: 11 },
            formatter: (val, ctx) => {
              const tot = subSource.length || 1;
              const pct = Math.round((val / tot) * 100);
              return pct >= 6 ? `${val} (${pct}%)` : val;
            }
          }
        }
      }
    });

    // 2a-bis. Grid Dinamis Doughnut Sub-Item per Masing-Masing Kategori
    const dnGridEl = $('#katSubDoughnutGrid');
    if (dnGridEl) {
      // Hapus instance chart doughnut per kategori lama agar tidak bentrok saat filter berubah
      Object.keys(charts).forEach(k => {
        if (k.startsWith('katSubDn_')) {
          charts[k].destroy();
          delete charts[k];
        }
      });

      const activeKatList = Array.from(new Set([
        ...Object.keys(state.katMap || {}),
        ...rows.map(x => String(x.kat || '').trim().toUpperCase()).filter(Boolean)
      ])).sort();

      if (!activeKatList.length) {
        dnGridEl.innerHTML = '';
      } else {
        dnGridEl.innerHTML = activeKatList.map((katName, idx) => {
          const katRows = rows.filter(x => String(x.kat || '').trim().toUpperCase() === katName);
          return `
            <div class="card" style="margin-bottom:0">
              <h4>
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(katName)}</span>
                <small style="color:var(--muted);flex-shrink:0">${katRows.length} temuan</small>
              </h4>
              ${katRows.length
                ? `<div style="height:250px"><canvas id="chKatSubDn_${idx}"></canvas></div>`
                : `<div style="height:120px;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:12px">Belum ada temuan pada filter ini</div>`}

            </div>`;
        }).join('');

        activeKatList.forEach((katName, idx) => {
          const katRows = rows.filter(x => String(x.kat || '').trim().toUpperCase() === katName);
          if (!katRows.length) return;

          const sGrp = groupOpenClosed(katRows, 'sub');
          const sKeys = Object.keys(sGrp);
          const katTotal = katRows.length || 1;

          drawChart(`katSubDn_${idx}`, `#chKatSubDn_${idx}`, {
            type: 'doughnut',
            data: {
              labels: sKeys.map(k => formatCompactAxisLabel(k, 28, 1)),
              datasets: [{
                data: sKeys.map(k => sGrp[k].total),
                backgroundColor: sKeys.map((_, i) => dnPalette[(i + idx) % dnPalette.length]),
                borderWidth: 2,
                borderColor: '#FFFFFF'
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              onHover: (evt, els) => {
                if (evt.native && evt.native.target) evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
              },
              onClick: (evt, els) => {
                if (!els.length) return;
                const rawSub = sKeys[els[0].index];
                const grp = sGrp[rawSub];
                if (!grp) return;
                openDrillModal(`${katName} — ${rawSub}`, grp.rows);
              },
              plugins: {
                legend: {
                  position: isDesktop() ? 'right' : 'bottom',
                  align: 'center',
                  labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    boxWidth: 8,
                    padding: 8,
                    font: { size: 10.5, weight: '600' }
                  }
                },

                tooltip: {
                  callbacks: {
                    title: items => sKeys[items[0].dataIndex] || '',
                    label: ctx => {
                      const val = Number(ctx.raw || 0);
                      const pct = Math.round((val / katTotal) * 100);
                      return ` ${val} temuan (${pct}%)`;
                    }
                  }
                },
                datalabels: {
                  display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
                  color: '#FFFFFF',
                  font: { weight: '800', size: 10.5 },
                  formatter: val => {
                    const pct = Math.round((Number(val) / katTotal) * 100);
                    return pct >= 8 ? `${val} (${pct}%)` : val;
                  }
                }
              }
            }
          });
        });
      }
    }

    // 2b. Bar Chart Detail Checklist (Open vs Closed)
    $('#lblSubChartTitle').textContent = dnIsAll

      ? 'Detail Checklist (Semua Kategori)'
      : `Detail Checklist: ${selectedKatDetail}`;

    const subWrap = $('#subChartWrap');
    if (subWrap) {
      subWrap.style.height = Math.max(260, subKeys.length * 46 + 52) + 'px';
    }

    drawChart('sub', '#chSub', {
      type: 'bar',
      data: {
        labels: subKeys.map(s => formatCompactAxisLabel(s, 46, 2)),
        datasets: makeStackedDatasets(subKeys, subGrp)
      },
      options: buildStackedOpts(true, subKeys, subGrp, 'Checklist')
    });



    // 3. Status Doughnut
    const onTimeOpenList = rows.filter(x => {
      const dIso = parseIsoDate(x.ddate);
      return x.status === 'OPEN' && (!dIso || dIso >= today);
    });

        drawChart('status', '#chStatus', {
      type: 'doughnut',
      data: {
        labels: ['OPEN', 'OVERDUE', 'CLOSED'],
        datasets: [{
          data: [onTimeOpenList.length, overdueList.length, closedList.length],
          backgroundColor: ['#D97706', '#002240', '#0D9488'],
          borderWidth: 2,
          borderColor: '#FFFFFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onHover: (evt, els) => {
          if (evt.native && evt.native.target) evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
        },
        onClick: (evt, els) => {
          if (!els.length) return;
          const i = els[0].index;
          if (i === 0) openDrillModal('Status: OPEN', onTimeOpenList);
          else if (i === 1) openDrillModal('Status: OVERDUE', overdueList);
          else openDrillModal('Status: CLOSED', closedList);
        },
        plugins: {
          legend: {
            position: 'right',
            labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 9, font: { size: 11.5, weight: '600' } }
          },
          datalabels: {
            display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
            color: '#FFFFFF',
            font: { weight: '800', size: 12 },
            formatter: val => val
          }
        }
      }
    });

    // 4. Area (Open vs Closed - Bar Lebar & Proporsional)
    const areaGrp = groupOpenClosed(rows, 'area');
    const areaKeys = Object.keys(areaGrp);
    drawChart('area', '#chArea', {
      type: 'bar',
      data: { labels: areaKeys, datasets: makeStackedDatasets(areaKeys, areaGrp, false) },
      options: buildStackedOpts(false, areaKeys, areaGrp, 'Area')
    });

    // 5. Item Finding (Open vs Closed - Bar Lebar & Proporsional)
    const itemGrp = groupOpenClosed(rows, 'item');
    const itemKeys = Object.keys(itemGrp);
    drawChart('item', '#chItem', {
      type: 'bar',
      data: { labels: itemKeys, datasets: makeStackedDatasets(itemKeys, itemGrp, false) },
      options: buildStackedOpts(false, itemKeys, itemGrp, 'Item Finding')
    });

    // 6. Distribusi per UIC (Open vs Closed)
    const uicGrp = groupOpenClosed(rows, 'uic');
    const uicKeys = Object.keys(uicGrp);
    drawChart('uic', '#chUic', {
      type: 'bar',
      data: { labels: uicKeys, datasets: makeStackedDatasets(uicKeys, uicGrp, true) },
      options: buildStackedOpts(true, uicKeys, uicGrp, 'Unit (UIC)')
    });


    // Matriks Breakdown per Unit (Total, Open, Closed, Overdue, Repetitive Unit & Global)
    const unitStats = {};
    rows.forEach(x => {
      const u = String(x.uic || 'LAINNYA').trim().toUpperCase();
      if (!unitStats[u]) {
        unitStats[u] = { unit: u, all: [], open: [], closed: [], overdue: [], repUnit: [], repAny: [], kats: {} };
      }
      const st = unitStats[u];
      st.all.push(x);
      if (x.status === 'CLOSED') st.closed.push(x);
      else st.open.push(x);

      const dIso = parseIsoDate(x.ddate);
      if (x.status === 'OPEN' && dIso && dIso < today) st.overdue.push(x);
      if (repInfo.unitRepIds.has(x.id)) st.repUnit.push(x);
      if (repInfo.byId[x.id]) st.repAny.push(x);

      const k = String(x.sub || 'LAINNYA').trim().toUpperCase();
      st.kats[k] = (st.kats[k] || 0) + 1;
    });

    const unitRows = Object.values(unitStats).sort((a, b) => b.all.length - a.all.length);
    const tbUnitRows = unitRows.filter(st => st.unit.startsWith('TB'));
    const otherUnitRows = unitRows.filter(st => !st.unit.startsWith('TB'));

    const renderMatrixRow = st => {
      const topKat = Object.entries(st.kats).sort((a, b) => b[1] - a[1])[0];
      const rateU = st.all.length ? Math.round((st.closed.length / st.all.length) * 100) : 0;
      const scaleColor = rateU === 100 ? '#0D9488' : rateU >= 70 ? '#0284C7' : rateU >= 40 ? '#D97706' : '#64748B';
      return `
        <tr>
          <td><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="all" style="padding:4px 10px;font-weight:800;color:var(--navy)">${esc(st.unit)}</button></td>
          <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="all" style="padding:3px 10px;font-weight:800">${st.all.length}</button></td>
          <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="open" style="padding:3px 10px;background:#FEF3C7;color:#92400E;border-color:#FDE68A;font-weight:700">${st.open.length}</button></td>
          <td style="text-align:center">
            <div class="unit-drill scale-bar-wrap" data-u="${esc(st.unit)}" data-m="closed" title="Klik untuk melihat detail Closed">
              <span style="font-size:11.5px;font-weight:800;color:${scaleColor}">${st.closed.length}/${st.all.length} (${rateU}%)</span>
              <div class="scale-bar-track">
                <div class="scale-bar-fill" style="width:${rateU}%;background:${scaleColor}"></div>
              </div>
            </div>
          </td>
          <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="overdue" style="padding:3px 10px;color:#002240;font-weight:700">${st.overdue.length}</button></td>
          <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="repUnit" style="padding:3px 10px;color:#7c3aed;font-weight:700">${st.repUnit.length}</button></td>
          <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="repAny" style="padding:3px 10px;color:#9d174d;font-weight:700">${st.repAny.length}</button></td>
          <td style="font-size:12px">${topKat ? `<b>${esc(topKat[0])}</b> (${topKat[1]})` : '-'}</td>
        </tr>`;
    };

    if (!unitRows.length) {
      $('#unitMatrixWrap').innerHTML = '<div style="font-size:12.5px;color:var(--muted);padding:8px 0">Belum ada data temuan per unit pada filter ini.</div>';
    } else {
      $('#unitMatrixWrap').innerHTML = `
        <div class="tbl-wrap">
          <table class="data-tbl matrix-tbl" style="min-width:760px">
            <colgroup>
              <col style="width:105px">
              <col style="width:72px">
              <col style="width:78px">
              <col style="width:128px">
              <col style="width:86px">
              <col style="width:115px">
              <col style="width:115px">
              <col style="width:180px">
            </colgroup>
            <thead>
              <tr>
                <th>Unit (UIC)</th>
                <th style="text-align:center">Total</th>
                <th style="text-align:center">Open</th>
                <th style="text-align:center">Closed</th>
                <th style="text-align:center">Overdue</th>
                <th style="text-align:center">Repetitive Unit (&gt;3x/9Hr)</th>
                <th style="text-align:center">Repetitive Global (&gt;3x/9Hr)</th>
                <th>Sub-Item Dominan</th>
              </tr>
            </thead>
            <tbody>
              ${tbUnitRows.map(renderMatrixRow).join('')}
              ${otherUnitRows.length ? `
                <tr class="matrix-divider-row">
                  <td colspan="8">DINAS LAIN / NON-TB (${otherUnitRows.length} UNIT)</td>
                </tr>
                ${otherUnitRows.map(renderMatrixRow).join('')}
              ` : ''}
            </tbody>
          </table>
        </div>`;


      $('#unitMatrixWrap').querySelectorAll('.unit-drill').forEach(btn => {
        btn.onclick = () => {
          const st = unitStats[btn.dataset.u];
          if (!st) return;
          const m = btn.dataset.m;
          const mapTitle = {
            all: 'Semua Temuan',
            open: 'Status Open',
            closed: 'Status Closed',
            overdue: 'Overdue',
            repUnit: 'Repetitive per Unit (>3x dalam 9 Hari)',
            repAny: 'Repetitive Global Lintas Unit (>3x dalam 9 Hari)'
          };
          openDrillModal(
            `Unit ${st.unit} - ${mapTitle[m]}`,
            st[m] || [],
            '',
            m === 'repUnit' ? { enableSubFilter: true, sortByDominant: true } : {}
          );
        };
      });
    }


    // Top 3 Surveillance Inspector & Action Responder
    const buildRank = (items, extractor, denom, emptyMsg, showAll, roleKey) => {
      const counts = {};
      const byPerson = {};
      items.forEach(x => {
        const person = String(extractor(x) || '').trim();
        if (!person) return;
        counts[person] = (counts[person] || 0) + 1;
        if (!byPerson[person]) byPerson[person] = [];
        byPerson[person].push(x);
      });
      const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1]);
      if (!ranked.length) return { html: `<div style="font-size:12.5px;color:var(--muted);padding:8px 0">${emptyMsg}</div>`, totalPeople: 0, byPerson };

      const visible = showAll ? ranked : ranked.slice(0, 3);
      const html = visible.map(([name, cnt], idx) => {
        const pct = denom ? Math.round((cnt / denom) * 100) : 0;
        const topCls = idx === 0 ? 'top-1' : idx === 1 ? 'top-2' : idx === 2 ? 'top-3' : '';
        return `
          <div class="rank-item rank-click" data-role="${roleKey}" data-person="${esc(name)}" title="Klik untuk melihat detail temuan">
            <div style="display:flex;align-items:center;gap:10px;min-width:0">
              <span class="rank-pos ${topCls}">#${idx + 1}</span>
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(name)}</div>
                <div style="font-size:11px;color:var(--muted)">Kontribusi ${pct}% &bull; Klik untuk detail</div>
              </div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              <span style="font-size:16px;font-weight:800;color:var(--navy)">${cnt}</span>
              <small style="display:block;font-size:10px;color:var(--muted)">ITEM</small>
            </div>
          </div>`;
      }).join('');
      return { html, totalPeople: ranked.length, byPerson };
    };

    const inspRes = buildRank(rows, x => x.cby, total, 'Belum ada data Surveillance Inspector pada periode ini.', showAllInspector, 'insp');
    $('#rankInspector').innerHTML = inspRes.html;
    $('#btnToggleInsp').style.display = inspRes.totalPeople > 3 ? 'inline-flex' : 'none';
    $('#btnToggleInsp').textContent = showAllInspector ? 'Tampilkan Top 3' : `Lihat Semua (${inspRes.totalPeople})`;

    const respRes = buildRank(closedList, x => x.fbby, closedList.length, 'Belum ada data Action Responder pada periode ini.', showAllResponder, 'resp');
    $('#rankResponder').innerHTML = respRes.html;
    $('#btnToggleResp').style.display = respRes.totalPeople > 3 ? 'inline-flex' : 'none';
    $('#btnToggleResp').textContent = showAllResponder ? 'Tampilkan Top 3' : `Lihat Semua (${respRes.totalPeople})`;

    app.querySelectorAll('.rank-click').forEach(el => {
      el.onclick = () => {
        const person = el.dataset.person;
        const list = el.dataset.role === 'insp' ? (inspRes.byPerson[person] || []) : (respRes.byPerson[person] || []);
        const roleTitle = el.dataset.role === 'insp' ? 'Inspector' : 'Responder';
        openDrillModal(`${roleTitle}: ${person}`, list);
      };
    });
  };

  // Sinkronkan UI filter dengan state terakhir (agar auto-refresh tidak meng-unfilter)
  if ($('#dPeriod')) $('#dPeriod').value = periodMode;
  if ($('#customDateBar')) $('#customDateBar').hidden = periodMode !== 'custom';
  if ($('#dDateStart')) $('#dDateStart').value = customStart;
  if ($('#dDateEnd')) $('#dDateEnd').value = customEnd;
  if ($('#dUnitFilter')) $('#dUnitFilter').value = selectedUnit;
  if ($('#dKatDetail')) $('#dKatDetail').value = selectedKatDetail;

  renderDash();
  $('#dPeriod').onchange = e => {
    periodMode = e.target.value;
    dashFilters.periodMode = periodMode;
    const bar = $('#customDateBar');
    if (bar) bar.hidden = periodMode !== 'custom';
    renderDash();
  };
  if ($('#btnApplyDateRange')) {
    $('#btnApplyDateRange').onclick = () => {
      const s = $('#dDateStart').value;
      const e = $('#dDateEnd').value;
      if (!s || !e) { toast('Pilih tanggal awal dan tanggal akhir'); return; }
      if (s > e) { toast('Tanggal awal tidak boleh melebihi tanggal akhir'); return; }
      customStart = s;
      customEnd = e;
      periodMode = 'custom';
      dashFilters.customStart = customStart;
      dashFilters.customEnd = customEnd;
      dashFilters.periodMode = 'custom';
      renderDash();
    };
  }
  document.querySelectorAll('#dScopeBar .scope-btn').forEach(btn => {
    btn.onclick = () => {
      const next = btn.dataset.scope;
      if (next === selectedScope) return;
      selectedScope = next;
      selectedUnit = 'ALL'; // reset pilihan unit saat ganti cakupan data
      dashFilters.selectedScope = selectedScope;
      dashFilters.selectedUnit = 'ALL';
      renderDash();
    };
  });

  $('#dUnitFilter').onchange = e => {
    selectedUnit = e.target.value;
    dashFilters.selectedUnit = selectedUnit;
    renderDash();
  };

  if ($('#btnClearUnitFilter')) {
    $('#btnClearUnitFilter').onclick = () => {
      selectedUnit = 'ALL';
      dashFilters.selectedUnit = 'ALL';
      if ($('#dUnitFilter')) $('#dUnitFilter').value = 'ALL';
      renderDash();
    };
  }


  $('#dKatDetail').onchange = e => {
    selectedKatDetail = e.target.value;
    dashFilters.selectedKatDetail = selectedKatDetail;
    renderDash();
  };

  $('#btnToggleInsp').onclick = () => { showAllInspector = !showAllInspector; renderDash(); };
  $('#btnToggleResp').onclick = () => { showAllResponder = !showAllResponder; renderDash(); };

      if ($('#dashPpt')) {
    $('#dashPpt').onclick = () => run(async () => {
      try {
        const pSel = $('#dPeriod');
        const pText = pSel && pSel.options[pSel.selectedIndex] ? pSel.options[pSel.selectedIndex].text : 'SEMUA DATA';
        const scopeLabel = selectedScope === 'TB'
          ? 'UNIT TB'
          : selectedScope === 'NON-TB'
            ? 'NON-TB'
            : 'ALL DATA';
        const unitLabel = selectedUnit && selectedUnit !== 'ALL'
          ? `UNIT: ${selectedUnit}`
          : scopeLabel;
        const periodLabel = `${pText} | ${unitLabel}`;

        toast('Menyusun Executive Summary PDF...');
        const res = await api('generate_ppt', {
          ids: lastFilteredRows.map(x => x.id),
          periodLabel
        });

        const bin = atob(res.base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

        // Pakai application/octet-stream agar Safari iOS & desktop langsung memunculkan opsi download (tidak menimpa halaman)
        const dlUrl = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }));
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = res.fileName || 'eSurveillance_TB_Summary.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(dlUrl), 60000);
        toast('File PDF siap diunduh');
      } catch (err) {
        const rawMsg = String(err && err.message ? err.message : err || '');
        const isBusy = /sibuk|429|503|500|quota|rate|spike|overload|gangguan/i.test(rawMsg);
        const friendlyTitle = isBusy ? 'Layanan AI Sedang Sibuk' : 'Gagal Membuat Laporan PDF';
        const friendlyMsg = isBusy
          ? 'Saat ini permintaan ke server analisa AI sedang tinggi. Silakan tunggu 1–2 menit, lalu klik tombol Summary kembali.'
          : (rawMsg || 'Terjadi kendala saat menyusun laporan. Silakan coba beberapa saat lagi.');

        const oldMd = document.getElementById('aiNoticeMd');
        if (oldMd) oldMd.remove();
        const md = document.createElement('div');
        md.id = 'aiNoticeMd';
        md.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(2px);z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;';
        md.innerHTML =
          `<div style="background:#fff;width:100%;max-width:380px;border-radius:14px;padding:20px;box-shadow:0 20px 25px -5px rgba(0,34,64,.18);text-align:center;font-family:Inter,system-ui,sans-serif;">` +
            `<div style="font-size:16px;font-weight:800;color:#002240;margin-bottom:8px;">${friendlyTitle}</div>` +
            `<div style="font-size:13px;color:#475569;line-height:1.5;margin-bottom:18px;">${friendlyMsg}</div>` +
            `<button type="button" id="aiNoticeClose" style="width:100%;padding:10px 16px;border:0;border-radius:9px;background:#00529B;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">Mengerti</button>` +
          `</div>`;
        document.body.appendChild(md);
        md.querySelector('#aiNoticeClose').onclick = () => md.remove();
        md.onclick = (e) => { if (e.target === md) md.remove(); };
      }
    }, 'Menyusun Executive Summary AI... Mohon tunggu sebentar');
  }




  $('#dashXlsx').onclick = () => promptExportModal('xlsx', lastFilteredRows.map(x => x.id), state.findings.length);
  $('#dashPdf').onclick = () => promptExportModal('pdf', lastFilteredRows.map(x => x.id), state.findings.length);
}



// ----------------------------------------------------------------------------
// MENU KATEGORI & CHECKLIST (SHEET "Cat" - WARNA SAMA SEPERTI INPUT FINDING)
// ----------------------------------------------------------------------------
function catView() {
  const isAdmin = Boolean(me && me.r === 'admin');
  const katKeys = Object.keys(state.katMap || {});

  app.innerHTML = `
    <div class="card">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
        <div>
          <h3 style="margin:0">Daftar Kategori &amp; Checklist</h3>
          <small style="color:var(--muted)">Sumber data master langsung dari sheet <b>Cat</b> (otomatis terhubung ke dropdown Input Finding)</small>
        </div>
        ${isAdmin ? `
          <button type="button" class="p" id="btnAddCatItem" style="width:auto">
            ${ICO.plus}<span>Tambah Kategori / Sub-Item</span>
          </button>` : ''}
      </div>
    </div>

    <div id="catListWrap">
      ${!katKeys.length
        ? '<div class="card">Belum ada data kategori pada sheet Cat.</div>'
        : katKeys.map((kat, idx) => {
            const themeCls = 'kat-theme-' + (Math.max(0, idx) % 5);
            const items = state.katMap[kat] || [];
            return `
              <div class="card" style="padding:14px 16px">
                <div class="kat-tbl-wrap ${themeCls}" style="margin-top:0">
                  <table class="kat-tbl">
                    <thead>
                      <tr>
                        <th style="width:52px">No</th>
                        <th>${esc(kat.toUpperCase())} (${items.length} Item)</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${items.map((sub, i) => `
                        <tr>
                          <td style="text-align:center;font-weight:700">${i + 1}</td>
                          <td>${esc(String(sub).toUpperCase())}</td>
                        </tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>`;
          }).join('')}
    </div>`;

  if (isAdmin && $('#btnAddCatItem')) {
    $('#btnAddCatItem').onclick = () => {
      const prev = $('#catMd');
      if (prev) prev.remove();

      const ov = document.createElement('div');
      ov.id = 'catMd';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(2px);z-index:66;display:flex;align-items:center;justify-content:center;padding:16px';
      ov.innerHTML = `
        <div class="sheet" style="max-width:460px">
          <h3>Tambah Kategori / Sub-Item Baru</h3>
          <p style="font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:12px">
            Pilih kategori yang sudah ada untuk menambah <b>Sub-Item</b>, atau pilih <b>+ Buat Kategori Baru</b>.
          </p>

          <label>Kategori <span style="color:var(--red)">*</span>
            <select id="catSelMode">
              ${katKeys.map(k => `<option value="${esc(k)}">${esc(k.toUpperCase())}</option>`).join('')}
              <option value="__NEW__">+ BUAT KATEGORI BARU...</option>
            </select>
          </label>

          <label id="catNewWrap" hidden>Nama Kategori Baru <span style="color:var(--red)">*</span>
            <input id="catNewName" placeholder="CONTOH: F. TOOL & EQUIPMENT CONTROL">
          </label>

          <label>Sub-Item / Checklist Baru <span style="color:var(--red)">*</span>
            <textarea id="catNewSub" rows="2" placeholder="CONTOH: CALIBRATION TAG EXPIRED ON TORQUE WRENCH"></textarea>
          </label>

          <div class="row" style="margin-top:14px;margin-bottom:0">
            <button type="button" class="s" id="btnCancelCat" style="flex:1">Batal</button>
            <button type="button" class="p" id="btnSaveCat" style="flex:1">Simpan ke Sheet Cat</button>
          </div>
        </div>`;
      document.body.append(ov);

      const syncMode = () => {
        const isNew = ov.querySelector('#catSelMode').value === '__NEW__';
        ov.querySelector('#catNewWrap').hidden = !isNew;
      };
      syncMode();
      ov.querySelector('#catSelMode').onchange = syncMode;
      ov.querySelector('#btnCancelCat').onclick = () => ov.remove();

      ov.querySelector('#btnSaveCat').onclick = () => run(async () => {
        const modeVal = ov.querySelector('#catSelMode').value;
        const katVal = modeVal === '__NEW__'
          ? ov.querySelector('#catNewName').value.trim().toUpperCase()
          : modeVal.trim().toUpperCase();
        const subVal = ov.querySelector('#catNewSub').value.trim().toUpperCase();

        if (!katVal) throw new Error('Nama Kategori wajib diisi');
        if (!subVal) throw new Error('Sub-Item / Checklist wajib diisi');

        await api('add_cat', { kat: katVal, sub: subVal });
        await loadAll();
        ov.remove();
        toast(`Item berhasil ditambahkan ke kategori "${katVal}"`);
        catView();
      });
    };
  }
}

// ----------------------------------------------------------------------------
// ADMIN PANEL: MANAJEMEN & APPROVAL AKUN BARU (POP-UP MODAL)
// ----------------------------------------------------------------------------

function adminView() {
  if (!me || me.r !== 'admin') {
    toast('Khusus Administrator');
    go('dash');
    return;
  }
  run(async () => {
    const users = await api('users');
    const pendingCount = users.filter(u => u.st === 'pending').length;

    app.innerHTML = `
      <div class="card">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px">
          <div>
            <h3 style="margin:0">Manajemen &amp; Persetujuan Akun</h3>
            <small style="color:var(--muted)">Kelola akses pengguna, persetujuan pendaftaran, dan akun baru</small>
          </div>
          <div class="row" style="margin:0;align-items:center">
            ${pendingCount ? `<span class="pill pill-pending">${pendingCount} MENUNGGU ACC</span>` : ''}
            <button type="button" class="p" id="btnOpenAddUser" style="width:auto">
              ${ICO.plus}<span>Tambah Akun Baru</span>
            </button>
          </div>
        </div>

        <div class="search-bar" style="margin-bottom:0">
          <input id="uSearch" placeholder="CARI NAMA, NIP, UNIT, ROLE, ATAU STATUS (AKTIF / PENDING)...">
          <button type="button" class="s" id="uReset">Reset</button>
        </div>
      </div>

      <div class="card">
        <div id="adminUserList"></div>
      </div>`;

    const renderUsers = () => {
      const q = $('#uSearch').value.trim().toUpperCase();

      const filtered = users
        .filter(u => {
          if (!q) return true;
          const searchable = [u.n, u.nip, u.div, u.r, ROLE_LABELS[u.r] || '', u.st].join(' ').toUpperCase();
          return q.split(/\s+/).every(term => searchable.includes(term));
        })
        .sort((a, b) => {
          const pA = a.st === 'pending' ? 0 : 1;
          const pB = b.st === 'pending' ? 0 : 1;
          if (pA !== pB) return pA - pB;
          return String(a.n || '').localeCompare(String(b.n || ''), 'id', { sensitivity: 'base' });
        });


      if (!filtered.length) {
        $('#adminUserList').innerHTML = '<div style="font-size:13px;color:var(--muted);padding:12px 0">Tidak ada pengguna sesuai filter.</div>';
        return;
      }

      if (isDesktop()) {
        $('#adminUserList').innerHTML = `
          <div class="tbl-wrap" style="overflow-x:hidden">
            <table class="data-tbl compact-tbl">
              <colgroup>
                <col style="width:92px">
                <col style="width:28%">
                <col style="width:86px">
                <col style="width:24%">
                <col style="width:130px">
                <col style="width:124px">
              </colgroup>
              <thead>
                <tr>
                  <th>NIP</th>
                  <th>Nama Lengkap</th>
                  <th>Unit</th>
                  <th>Role Akses</th>
                  <th>Status</th>
                  <th style="text-align:right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(u => {
                  const roleCls = u.r === 'admin' ? 'pill-admin' : u.r === 'responder' ? 'pill-responder' : u.r === 'both' ? 'pill-both' : 'pill-inspector';
                  return `
                    <tr class="${u.st === 'pending' ? 'row-pending' : ''}">
                      <td style="white-space:nowrap"><b>${esc(u.nip)}</b></td>
                      <td style="white-space:normal;word-break:break-word"><b>${esc(u.n)}</b></td>
                      <td><span class="pill pill-admin">${esc(u.div || '-')}</span></td>
                      <td><span class="pill ${roleCls}">${esc(ROLE_LABELS[u.r] || u.r)}</span></td>
                      <td>
                        ${u.st === 'pending'
                          ? '<span class="pill pill-pending">PENDING ACC</span>'
                          : '<span class="pill pill-active">AKTIF</span>'}
                        ${u.mustChange ? '<div style="font-size:10px;color:#00529B;font-weight:700;margin-top:2px">GANTI PW</div>' : ''}
                      </td>
                      <td style="text-align:right;white-space:nowrap">
                        <div style="display:inline-flex;gap:5px;align-items:center;justify-content:flex-end">
                          ${u.st === 'pending' ? `
                            <button type="button" class="act-icon-btn acc" data-acc="${esc(u.nip)}" title="Setujui (ACC) Akun">${ICO.check}</button>` : `
                            <button type="button" class="act-icon-btn" data-edit="${esc(u.nip)}" title="Edit Role & Unit">${ICO.edit}</button>
                            <button type="button" class="act-icon-btn rst" data-rst="${esc(u.nip)}" title="Reset Password">${ICO.key}</button>`}
                          <button type="button" class="act-icon-btn del" data-del="${esc(u.nip)}" title="Hapus Pengguna">${ICO.trash}</button>
                        </div>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`;
      } else {

        $('#adminUserList').innerHTML = filtered.map(u => {
          const roleCls = u.r === 'admin' ? 'pill-admin' : u.r === 'responder' ? 'pill-responder' : u.r === 'both' ? 'pill-both' : 'pill-inspector';

          return `
            <div class="user-card ${u.st === 'pending' ? 'is-pending' : ''}">
              <div style="min-width:200px;flex:1">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <b style="font-size:14px">${esc(u.n)}</b>
                  <span style="font-size:12px;color:var(--muted)">(${esc(u.nip)})</span>
                  <span class="pill ${roleCls}">${esc(ROLE_LABELS[u.r] || u.r)}</span>
                  ${u.st === 'pending'
                    ? '<span class="pill pill-pending">MENUNGGU ACC</span>'
                    : '<span class="pill pill-active">AKTIF</span>'}
                </div>
                <div style="font-size:12px;color:var(--muted);margin-top:4px">
                  Unit / Division: <b>${esc(u.div || '-')}</b>
                  ${u.mustChange ? ' &bull; <span style="color:#00529B;font-weight:700">WAJIB GANTI PASSWORD</span>' : ''}
                </div>
              </div>
              <div class="row" style="margin:0;gap:6px">
                ${u.st === 'pending' ? `
                  <button type="button" class="ex" data-acc="${esc(u.nip)}" style="background:var(--green-soft);color:var(--green-text);border-color:#86efac">
                    ${ICO.check}<span>ACC Akun</span>
                  </button>` : `
                  <button type="button" class="s" data-edit="${esc(u.nip)}">Edit Role</button>
                  <button type="button" class="ex" data-rst="${esc(u.nip)}">Reset PW</button>`}
                <button type="button" class="d" data-del="${esc(u.nip)}">Hapus</button>
              </div>
            </div>`;
        }).join('');
      }

      app.querySelectorAll('button[data-acc]').forEach(btn => {
        btn.onclick = () => run(async () => {
          await api('approve_user', { nip: btn.dataset.acc });
          toast('Akun disetujui (ACC) dan siap digunakan');
          adminView();
        });
      });

      app.querySelectorAll('button[data-edit]').forEach(btn => {
        btn.onclick = () => {
          const target = users.find(x => x.nip === btn.dataset.edit);
          if (!target) return;
          const ov = document.createElement('div');
          ov.id = 'md';
          ov.innerHTML = `
            <div class="sheet">
              <h3>Edit Role &amp; Unit Pengguna</h3>
              <p style="font-size:12px;color:var(--muted)">
                Pengguna: <b>${esc(target.n)}</b> (${esc(target.nip)})
              </p>

              <label>Unit / Division (2 atau 3 Huruf)
                <input id="edDiv" maxlength="3" value="${esc(target.div || '')}" placeholder="CONTOH: TB / TBR / TBP">
              </label>

              <label>Role Akses
                <select id="edRole">
                  <option value="inspector" ${target.r === 'inspector' ? 'selected' : ''}>SURVEILLANCE INSPECTOR (INPUT FINDING)</option>
                  <option value="responder" ${target.r === 'responder' ? 'selected' : ''}>ACTION RESPONDER (JAWAB / FEEDBACK)</option>
                  <option value="both" ${target.r === 'both' ? 'selected' : ''}>INSPECTOR &amp; RESPONDER (INPUT &amp; FEEDBACK)</option>
                  <option value="admin" ${target.r === 'admin' ? 'selected' : ''}>ADMINISTRATOR</option>
                </select>
              </label>


              <div class="row" style="margin-top:14px">
                <button type="button" class="s" id="cancelEd" style="flex:1">Batal</button>
                <button type="button" class="p" id="saveEd" style="flex:1">Simpan Perubahan</button>
              </div>
            </div>`;
          document.body.append(ov);

          $('#edDiv').oninput = e => { e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3); };
          $('#cancelEd').onclick = () => ov.remove();
          $('#saveEd').onclick = () => run(async () => {
            const cleanDiv = $('#edDiv').value.trim().toUpperCase();
            if (!/^[A-Z]{2,3}$/.test(cleanDiv)) throw new Error('Unit (Division) harus 2 atau 3 huruf');
            await api('edit_user_role', {
              nip: target.nip,
              div: cleanDiv,
              r: $('#edRole').value
            });
            ov.remove();
            toast(`Data ${target.n} berhasil diperbarui`);
            adminView();
          });
        };
      });

      app.querySelectorAll('button[data-rst]').forEach(btn => {
        btn.onclick = () => {
          const target = users.find(x => x.nip === btn.dataset.rst);
          if (!target) return;
          const ov = document.createElement('div');
          ov.id = 'md';
          ov.innerHTML = `
            <div class="sheet">
              <h3>Reset Password Sementara</h3>
              <p style="font-size:12px;color:var(--muted)">
                Pengguna: <b>${esc(target.n)}</b> (${esc(target.nip)}). Setelah login dengan password baru ini, pengguna akan diminta membuat password permanen.
              </p>

              <label>Password Sementara Baru (Min. 6 Karakter)
                <input id="rstPwInp" class="no-upper" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Masukkan password sementara" autocomplete="off">
              </label>

              <div class="row" style="margin-top:14px">
                <button type="button" class="s" id="cancelRst" style="flex:1">Batal</button>
                <button type="button" class="p" id="saveRst" style="flex:1">Reset Password</button>
              </div>
            </div>`;
          document.body.append(ov);

          $('#cancelRst').onclick = () => ov.remove();
          $('#saveRst').onclick = () => run(async () => {
            const pwVal = $('#rstPwInp').value.trim();
            if (pwVal.length < 6) throw new Error('Password sementara minimal 6 karakter');
            await api('reset_user_pw', { nip: target.nip, pw: pwVal });
            ov.remove();
            toast(`Password sementara untuk ${target.n} berhasil direset`);
            adminView();
          });
        };
      });

      app.querySelectorAll('button[data-del]').forEach(btn => {
        btn.onclick = () => {
          const target = users.find(x => x.nip === btn.dataset.del);
          if (!target) return;

          const prev = $('#delUserMd');
          if (prev) prev.remove();

          const ov = document.createElement('div');
          ov.id = 'delUserMd';
          ov.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);backdrop-filter:blur(2px);z-index:70;display:flex;align-items:center;justify-content:center;padding:16px';
          ov.innerHTML = `
            <div class="sub-box" style="max-width:420px;text-align:center">
              <div style="width:48px;height:48px;border-radius:12px;background:#FEE2E2;color:var(--red);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px">
                ${ICO.trash}
              </div>
              <h3 style="margin-bottom:6px;color:var(--navy)">Konfirmasi Hapus Pengguna</h3>
              <p style="font-size:13px;color:var(--muted);line-height:1.5;margin:0 0 12px">
                Apakah Anda yakin ingin menghapus akun pengguna berikut?
              </p>
              <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:14px;text-align:left;font-size:12.5px">
                <div style="font-weight:800;color:var(--navy);font-size:14px">${esc(target.n)}</div>
                <div style="color:var(--muted);margin-top:2px">NIP: <b>${esc(target.nip)}</b> &bull; Unit: <b>${esc(target.div || '-')}</b></div>
                <div style="color:var(--muted);margin-top:2px">Role: <b>${esc(ROLE_LABELS[target.r] || target.r)}</b></div>
              </div>
              <p style="font-size:11.5px;color:#B91C1C;margin:0 0 14px;font-weight:600">
                Tindakan ini tidak dapat dibatalkan.
              </p>
              <div class="row" style="margin:0;gap:8px">
                <button type="button" class="s" id="cancelDelUser" style="flex:1">Batal</button>
                <button type="button" class="d" id="confirmDelUser" style="flex:1;background:var(--red);color:#fff;border-color:var(--red)">Ya, Hapus</button>
              </div>
            </div>`;
          document.body.append(ov);

          ov.onclick = e => { if (e.target === ov) ov.remove(); };
          ov.querySelector('#cancelDelUser').onclick = () => ov.remove();
          ov.querySelector('#confirmDelUser').onclick = () => run(async () => {
            await api('del_user', { nip: target.nip });
            ov.remove();
            toast(`Pengguna ${target.n} berhasil dihapus`);
            adminView();
          });
        };
      });

    };

    renderUsers();
    $('#uSearch').oninput = renderUsers;
    $('#uReset').onclick = () => {
      $('#uSearch').value = '';
      renderUsers();
    };

    $('#btnOpenAddUser').onclick = () => {
      const ov = document.createElement('div');
      ov.id = 'md';
      ov.innerHTML = `
        <div class="sheet" style="max-width:680px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px">
            <div>
              <h3 style="margin:0">Tambah Akun Pengguna Baru</h3>
              <p style="font-size:12px;color:var(--muted);margin:4px 0 0">
                Input 1 atau banyak pengguna sekaligus. <b>Role Akses</b> dan <b>Password Sementara</b> di bawah berlaku untuk semua pengguna yang ditambahkan.
              </p>
            </div>
            <button type="button" class="s" id="btnAddUserRow" style="flex-shrink:0;padding:7px 12px">
              ${ICO.plus}<span>Tambah Baris</span>
            </button>
          </div>

          <div class="bu-shared-grid">
            <label style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between">
              <span>Role Akses <small style="font-weight:500;color:var(--muted)">(Semua User)</small> <span style="color:var(--red)">*</span></span>
              <select id="admRole" style="height:40px;margin-top:6px">
                <option value="inspector">SURVEILLANCE INSPECTOR</option>
                <option value="responder">ACTION RESPONDER</option>
                <option value="both">INSPECTOR &amp; RESPONDER</option>
                <option value="admin">ADMINISTRATOR</option>
              </select>

            </label>

            <label style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between">
              <span>Password Sementara <small style="font-weight:500;color:var(--muted)">(Semua User)</small> <span style="color:var(--red)">*</span></span>
              <input id="admTempPw" class="no-upper" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Min. 6 karakter" autocomplete="off" style="height:40px;margin-top:6px">
            </label>
          </div>


          <div style="display:grid;grid-template-columns:115px 1fr 82px 34px;gap:8px;padding:0 4px 6px;font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase">
            <div>NIP <span style="color:var(--red)">*</span></div>
            <div>Nama Lengkap <span style="color:var(--red)">*</span></div>
            <div>Unit <span style="color:var(--red)">*</span></div>
            <div></div>
          </div>

          <div id="batchUserRows" style="display:flex;flex-direction:column;gap:8px;max-height:38vh;overflow-y:auto;padding-right:2px"></div>

          <div class="row" style="margin-top:14px;margin-bottom:0">
            <button type="button" class="s" id="cancelAddUser" style="flex:1">Batal</button>
            <button type="button" class="p" id="btnAddUser" style="flex:1">Simpan Semua Akun (<span id="lblBatchUserCnt">1</span>)</button>
          </div>
        </div>`;
      document.body.append(ov);

      const rowsWrap = $('#batchUserRows');
      const syncRowCount = () => {
        const rows = rowsWrap.querySelectorAll('.b-user-row');
        $('#lblBatchUserCnt').textContent = rows.length;
        rows.forEach((r, idx) => {
          const delBtn = r.querySelector('.btn-del-urow');
          if (delBtn) delBtn.style.visibility = rows.length > 1 ? 'visible' : 'hidden';
          r.dataset.idx = idx;
        });
      };

      const appendUserRow = () => {
        const row = document.createElement('div');
        row.className = 'b-user-row';
        row.style.cssText = 'display:grid;grid-template-columns:115px 1fr 82px 34px;gap:8px;align-items:center';
        row.innerHTML = `
          <input class="bu-nip" placeholder="583453" autocomplete="off" style="margin-top:0;padding:8px 10px">
          <input class="bu-name" placeholder="NAMA LENGKAP" autocomplete="off" style="margin-top:0;padding:8px 10px">
          <input class="bu-div" maxlength="3" placeholder="TBR" autocomplete="off" style="margin-top:0;padding:8px 10px;text-align:center">
          <button type="button" class="act-icon-btn del btn-del-urow" title="Hapus Baris">${ICO.trash}</button>
        `;
        row.querySelector('.bu-nip').oninput = e => {
          e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
        };
        row.querySelector('.bu-div').oninput = e => {
          e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
        };
        row.querySelector('.btn-del-urow').onclick = () => {
          row.remove();
          syncRowCount();
        };
        rowsWrap.append(row);
        syncRowCount();
      };

      appendUserRow();
      $('#btnAddUserRow').onclick = () => {
        appendUserRow();
        rowsWrap.scrollTop = rowsWrap.scrollHeight;
      };
      $('#cancelAddUser').onclick = () => ov.remove();

      $('#btnAddUser').onclick = () => run(async () => {
        const tempPw = $('#admTempPw').value.trim();
        const role = $('#admRole').value;
        if (tempPw.length < 6) throw new Error('Password sementara minimal 6 karakter');

        const rowEls = Array.from(rowsWrap.querySelectorAll('.b-user-row'));
        const seenNips = new Set();
        const list = rowEls.map((r, i) => {
          const nip = r.querySelector('.bu-nip').value.trim().toUpperCase();
          const n = r.querySelector('.bu-name').value.trim().toUpperCase();
          const div = r.querySelector('.bu-div').value.trim().toUpperCase();
          const rowNo = i + 1;
          if (!nip || !n || !div) throw new Error(`Baris ${rowNo}: NIP, Nama Lengkap, dan Unit wajib diisi`);
          if (!/^[A-Z]{2,3}$/.test(div)) throw new Error(`Baris ${rowNo} (${nip}): Unit harus 2 atau 3 huruf`);
          if (seenNips.has(nip)) throw new Error(`Baris ${rowNo}: NIP "${nip}" duplikat di dalam daftar input`);
          seenNips.add(nip);
          return { nip, n, div };
        });

        const res = await api('admin_create_users_batch', {
          users: list,
          pw: tempPw,
          r: role
        });
        ov.remove();
        toast(`${res.count} akun pengguna berhasil dibuat`);
        adminView();
      });
    };

  });
}

// ----------------------------------------------------------------------------
// MENU AUTO-EMAIL REPORT (KHUSUS ADMIN - ITEM NON-TB & RELAY POWER AUTOMATE)
// ----------------------------------------------------------------------------
function autoEmailView() {
  if (!me || me.r !== 'admin') {
    toast('Khusus Administrator');
    go('dash');
    return;
  }

  run(async () => {
    const cfg = await api('get_auto_email_cfg');
    let recipients = Array.isArray(cfg.recipients) ? cfg.recipients.map(r => ({ ...r })) : [];
    const isSuperUser = String(me.nip || '').toUpperCase() === '583453';

    // Hitung unit NON-TB yang masih OPEN (belum CLOSED)
    const openNonTbMap = {};
    (state.findings || []).forEach(f => {
      const uic = String(f.uic || '').trim().toUpperCase();
      if (!uic || uic.startsWith('TB') || f.status === 'CLOSED') return;
      openNonTbMap[uic] = (openNonTbMap[uic] || 0) + 1;
    });
    const openNonTbUics = Object.keys(openNonTbMap).sort();

    const dayOpts = [
      [1, 'Sen'], [2, 'Sel'], [3, 'Rab'], [4, 'Kam'], [5, 'Jum'], [6, 'Sab'], [0, 'Min']
    ];
    const hourOpts = Array.from({ length: 24 }, (_, h) => {
      const hh = String(h).padStart(2, '0');
      return `<option value="${h}" ${Number(cfg.hour) === h ? 'selected' : ''}>${hh}:00 WIB</option>`;
    }).join('');

    app.innerHTML = `
      <div class="card">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
          <div>
            <h3 style="margin:0">Auto-Email Report NON-TB</h3>
            <small style="color:var(--muted)">Relay otomatis melalui akun Google <b>planning.gates@gmail.com</b> ke Power Automate Outlook</small>
          </div>
          <label style="display:inline-flex;align-items:center;gap:8px;margin:0;background:#F8FAFC;padding:7px 12px;border-radius:9px;border:1px solid var(--border-strong);cursor:pointer">
            <input type="checkbox" id="aeEnabled" ${cfg.enabled ? 'checked' : ''} style="width:16px;height:16px;margin:0;accent-color:var(--blue)">
            <span style="font-size:12.5px;font-weight:800;color:var(--navy)">Aktifkan Jadwal</span>
          </label>
        </div>

        <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:10px;padding:12px;margin-bottom:14px">
          <div style="font-size:12px;font-weight:800;color:#1E40AF;margin-bottom:6px">
            Info Unit NON-TB yang Belum Close Saat Ini (${openNonTbUics.length} Unit):
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${openNonTbUics.length
              ? openNonTbUics.map(u => `<span class="pill pill-due">${esc(u)}: ${openNonTbMap[u]} OPEN</span>`).join('')
              : '<span class="pill pill-active">NIHIL — Semua item NON-TB sudah Closed</span>'}
          </div>
          <small style="display:block;color:#475569;margin-top:6px">
            Penerima dengan UIC <b>NON-TB</b> yang tidak memiliki finding OPEN akan otomatis <b>NONAKTIF (disabled)</b> saat pengiriman. UIC <b>TB</b> selalu dikirim (internal).
          </small>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:12px">
          <label>Email Relay Power Automate (@gmf-aeroasia.co.id)
            <input id="aeRelayTo" class="no-upper" value="${esc(cfg.relayTo || '583453@gmf-aeroasia.co.id')}" readonly title="Email relay default tidak dapat diubah">
          </label>
          <label>Jam Pengiriman (WIB)
            <select id="aeHour">${hourOpts}</select>
          </label>
        </div>

        <label style="margin-bottom:14px">Hari Pengulangan (Repeat Days)
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px" id="aeDaysWrap">
            ${dayOpts.map(([val, lbl]) => `
              <label style="display:inline-flex;align-items:center;gap:6px;margin:0;padding:7px 12px;border-radius:8px;border:1px solid var(--border-strong);background:#fff;cursor:pointer">
                <input type="checkbox" class="ae-day" value="${val}" ${(cfg.days || []).includes(val) ? 'checked' : ''}>
                <span style="font-size:12px;font-weight:700">${lbl}</span>
              </label>`).join('')}
          </div>
        </label>

        <div class="row" style="margin:0;justify-content:flex-end">
          <button type="button" class="s" id="btnAeSave">Simpan Pengaturan</button>
          <button type="button" class="p" id="btnAeSendNow" style="width:auto">Kirim Sekarang</button>
          ${isSuperUser ? `<button type="button" class="ex" id="btnAeTest">TEST KIRIM (583453)</button>` : ''}
        </div>
      </div>

      <div class="card">
        <h4><span>Daftar Penerima Email (TO &amp; CC)</span></h4>
        <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:10px;padding:12px;margin-bottom:12px">
          <label style="max-width:220px;margin-bottom:10px">UIC Penerima (2–3 Huruf)
            <input id="aeNewUic" maxlength="3" placeholder="MISAL: TU / TB">
          </label>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px">
            <div style="display:flex;flex-direction:column;gap:5px">
              <span style="font-size:12px;font-weight:700;color:var(--ink)">Input Email TO <small style="color:var(--muted);font-weight:500">(Ketik <b>@</b> otomatis @gmf-aeroasia.co.id, tekan <b>Spasi</b> untuk lock)</small></span>
              <div class="row" style="margin:0;align-items:flex-start;gap:6px">
                <div class="ae-chip-box" id="aeToChipBox" style="flex:1">
                  <input id="aeNewToEmail" class="no-upper ae-chip-input" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="nama@">
                </div>
                <button type="button" class="p" id="btnAeAddTo" style="width:auto;height:42px;padding:0 14px;flex-shrink:0">${ICO.plus}<span>TO</span></button>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:5px">
              <span style="font-size:12px;font-weight:700;color:var(--ink)">Input Email CC <small style="color:var(--muted);font-weight:500">(Ketik <b>@</b> otomatis @gmf-aeroasia.co.id, tekan <b>Spasi</b> untuk lock)</small></span>
              <div class="row" style="margin:0;align-items:flex-start;gap:6px">
                <div class="ae-chip-box" id="aeCcChipBox" style="flex:1">
                  <input id="aeNewCcEmail" class="no-upper ae-chip-input" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="nama@">
                </div>
                <button type="button" class="s" id="btnAeAddCc" style="width:auto;height:42px;padding:0 14px;flex-shrink:0">${ICO.plus}<span>CC</span></button>
              </div>
            </div>
          </div>
          <small style="display:block;color:var(--muted);margin-top:8px">
            Ketik username lalu <b>@</b> untuk mengisi domain otomatis. Tekan <b>Spasi</b> untuk mengunci email menjadi tag, lalu ulangi untuk email lain. Klik tombol <b>+ TO</b> / <b>+ CC</b> untuk memasukkan semuanya ke UIC di atas.
          </small>

        </div>


        <div class="tbl-wrap">
          <table class="data-tbl compact-tbl" style="min-width:560px">
            <thead>
              <tr>
                <th style="width:70px;text-align:center">Tipe</th>
                <th style="width:90px;text-align:center">UIC</th>
                <th>Alamat Email Korporat</th>
                <th style="width:165px;text-align:center">Status Kirim</th>
                <th style="width:70px;text-align:center">Hapus</th>
              </tr>
            </thead>
            <tbody id="aeRecBody"></tbody>
          </table>
        </div>
      </div>`;

    const renderRecs = () => {
      const tb = $('#aeRecBody');
      if (!recipients.length) {
        tb.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:16px">Belum ada daftar email penerima.</td></tr>';
        return;
      }
      tb.innerHTML = recipients.map((r, i) => {
        const u = String(r.uic || '').toUpperCase();
        const isTb = u.startsWith('TB');
        const hasOpen = Boolean(openNonTbMap[u]);
        const active = isTb || hasOpen;
        return `
          <tr style="${active ? '' : 'opacity:0.55;background:#F8FAFC'}">
            <td style="text-align:center"><span class="pill ${r.type === 'TO' ? 'pill-admin' : 'pill-item-nonac'}">${esc(r.type)}</span></td>
            <td style="text-align:center"><b>${esc(u)}</b></td>
            <td>${esc(r.email)}</td>
            <td style="text-align:center">
              ${isTb
                ? '<span class="pill pill-active">SELALU KIRIM (TB)</span>'
                : (hasOpen
                    ? `<span class="pill pill-active">AKTIF (${openNonTbMap[u]} OPEN)</span>`
                    : '<span class="pill pill-pending">AUTO-DISABLE</span>')}
            </td>
            <td style="text-align:center">
              <button type="button" class="act-icon-btn del ae-del-rec" data-i="${i}" title="Hapus">${ICO.trash}</button>
            </td>
          </tr>`;
      }).join('');

      tb.querySelectorAll('.ae-del-rec').forEach(btn => {
        btn.onclick = () => {
          recipients.splice(Number(btn.dataset.i), 1);
          renderRecs();
        };
      });
    };
    renderRecs();

    $('#aeNewUic').oninput = e => {
      e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
    };

    const DOMAIN_GMF = '@gmf-aeroasia.co.id';
    const pendingChips = { TO: [], CC: [] };

    const renderChips = (type, boxEl, inpEl) => {
      boxEl.querySelectorAll('.ae-chip').forEach(el => el.remove());
      pendingChips[type].forEach((email, idx) => {
        const chip = document.createElement('span');
        chip.className = 'ae-chip' + (type === 'CC' ? ' cc' : '');
        chip.innerHTML = `${esc(email)} <button type="button" class="ae-chip-x" title="Hapus">&times;</button>`;
        chip.querySelector('.ae-chip-x').onclick = e => {
          e.stopPropagation();
          pendingChips[type].splice(idx, 1);
          renderChips(type, boxEl, inpEl);
          inpEl.focus();
        };
        boxEl.insertBefore(chip, inpEl);
      });
    };

    const normalizeGmfEmail = raw => {
      let s = String(raw || '').trim().toLowerCase();
      if (!s) return '';
      if (s.endsWith('@')) s += 'gmf-aeroasia.co.id';
      return s;
    };

    const lockToChips = (type, boxEl, inpEl) => {
      const tokens = inpEl.value.split(/[\s,;]+/).map(normalizeGmfEmail).filter(Boolean);
      if (!tokens.length) {
        inpEl.value = '';
        return;
      }
      const invalid = [];
      tokens.forEach(email => {
        if (!/^[^\s@]+@gmf-aeroasia\.co\.id$/i.test(email)) {
          invalid.push(email);
          return;
        }
        if (!pendingChips[type].includes(email)) {
          pendingChips[type].push(email);
        }
      });
      renderChips(type, boxEl, inpEl);
      if (invalid.length) {
        toast(`Email wajib @gmf-aeroasia.co.id: ${invalid.join(', ')}`);
        inpEl.value = invalid.join(' ');
      } else {
        inpEl.value = '';
      }
    };

    const commitChipsToRecipients = (type, boxEl, inpEl) => {
      if (inpEl.value.trim()) lockToChips(type, boxEl, inpEl);
      const uic = $('#aeNewUic').value.trim().toUpperCase();
      if (!pendingChips[type].length) {
        toast(`Ketik email ${type} lalu tekan Spasi terlebih dahulu`);
        inpEl.focus();
        return;
      }
      if (!/^[A-Z]{2,3}$/.test(uic)) {
        toast('Isi UIC terlebih dahulu (2 atau 3 huruf)');
        $('#aeNewUic').focus();
        return;
      }
      let added = 0;
      pendingChips[type].forEach(email => {
        const exists = recipients.some(r => r.type === type && r.uic === uic && r.email === email);
        if (!exists) {
          recipients.push({ type, uic, email });
          added++;
        }
      });
      pendingChips[type] = [];
      renderChips(type, boxEl, inpEl);
      renderRecs();
      toast(`${added} email ${type} ditambahkan ke ${uic} — klik "Simpan Pengaturan"`);
    };

    const bindChipInput = (boxSel, inpSel, btnSel, type) => {
      const box = $(boxSel);
      const inp = $(inpSel);
      const btn = $(btnSel);
      if (!box || !inp) return;

      box.onclick = () => inp.focus();

      inp.addEventListener('keydown', e => {
        if (e.key === ' ' || e.key === 'Enter' || e.key === ',' || e.key === ';') {
          e.preventDefault();
          lockToChips(type, box, inp);
        } else if (e.key === 'Backspace' && !inp.value && pendingChips[type].length) {
          pendingChips[type].pop();
          renderChips(type, box, inp);
        }
      });

      inp.addEventListener('input', () => {
        // Auto-complete ketika user mengetik '@' di akhir username
        if (inp.value.endsWith('@') && !inp.value.slice(0, -1).includes('@')) {
          const val = inp.value;
          inp.value = val + 'gmf-aeroasia.co.id';
          inp.setSelectionRange(val.length, inp.value.length);
          return;
        }
        if (/[\s,;]+/.test(inp.value)) {
          lockToChips(type, box, inp);
        }
      });

      if (btn) btn.onclick = () => commitChipsToRecipients(type, box, inp);
    };

    bindChipInput('#aeToChipBox', '#aeNewToEmail', '#btnAeAddTo', 'TO');
    bindChipInput('#aeCcChipBox', '#aeNewCcEmail', '#btnAeAddCc', 'CC');


    const collectCfg = () => ({
      enabled: $('#aeEnabled').checked,
      relayTo: '583453@gmf-aeroasia.co.id',
      hour: Number($('#aeHour').value),
      days: Array.from(document.querySelectorAll('.ae-day:checked')).map(c => Number(c.value)),
      recipients
    });


    $('#btnAeSave').onclick = () => run(async () => {
      await api('save_auto_email_cfg', collectCfg());
      toast('Pengaturan Auto-Email berhasil disimpan');
    }, 'Menyimpan pengaturan Auto-Email...');

    $('#btnAeSendNow').onclick = () => run(async () => {
      await api('save_auto_email_cfg', collectCfg());
      const res = await api('send_auto_email_now');
      toast(`Report dikirim ke relay (${res.sentTo.length} TO, ${res.sentCc.length} CC)`);
    }, 'Membuat PDF & mengirim ke relay Power Automate...');

    if ($('#btnAeTest')) {
      $('#btnAeTest').onclick = () => run(async () => {
        const res = await api('test_auto_email');
        toast(`TEST KIRIM berhasil ke ${res.sentTo.join(', ')}`);
      }, 'Menjalankan TEST KIRIM...');
    }
  });
}


// Auto-Sync Background setiap 30 detik (tanpa mengganggu user yang sedang membuka modal/form)
setInterval(async () => {
  if (document.hidden) return;
  if (me && me.mustChange) return;
  if ($('#md') || $('#fbMd') || $('#authMd') || $('#subMd') || $('#expOptMd')) return;
  if (view === 'in') return;

  try {
    const changed = await loadAll();
    if (changed && (view === 'dash' || view === 'list')) {
      ({ dash: dashView, list: listView })[view]();
    }
  } catch (e) {}
}, 30000);

// ----------------------------------------------------------------------------
// CEK & MINTA IZIN AKSES KAMERA SAAT WEB DIBUKA
// ----------------------------------------------------------------------------
async function checkAndPromptCameraPermission() {
  // Jangan tampilkan ulang jika user sudah memilih "Nanti Saja" di sesi ini
  if (sessionStorage.getItem('srv_cam_prompt_dismissed') === '1') return;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;

  let permState = 'prompt';
  if (navigator.permissions && navigator.permissions.query) {
    try {
      const res = await navigator.permissions.query({ name: 'camera' });
      permState = res.state; // 'granted' | 'prompt' | 'denied'
    } catch (e) {
      // Safari versi lama tidak mendukung query('camera'), biarkan 'prompt'
      permState = 'prompt';
    }
  }

  // Jika sudah diizinkan, tidak perlu tanya lagi
  if (permState === 'granted') return;

  // Jika belum ada modal lain yang terbuka, tampilkan banner izin kamera
  if ($('#permBanner')) return;
  const banner = document.createElement('div');
  banner.id = 'permBanner';
  banner.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.5);backdrop-filter:blur(2px);z-index:68;display:flex;align-items:center;justify-content:center;padding:16px';
  banner.innerHTML = `
    <div class="sub-box" style="max-width:400px;text-align:center">
      <div style="width:48px;height:48px;border-radius:12px;background:var(--blue-soft);color:var(--blue);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px">
        ${ICO.cam}
      </div>
      <h3 style="margin-bottom:6px">Izin Akses Kamera &amp; Galeri</h3>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.45;margin:0 0 14px">
        ${permState === 'denied'
          ? 'Akses kamera saat ini <b>diblokir</b> di pengaturan browser Anda. Silakan aktifkan kembali melalui ikon gembok/setelan situs di browser agar bisa mengambil foto temuan &amp; perbaikan.'
          : 'Agar dapat mengambil foto temuan dan bukti perbaikan dengan lancar, izinkan aplikasi mengakses <b>kamera</b> perangkat Anda. Untuk <b>galeri</b>, browser akan otomatis membuka pilihan foto saat Anda menekan tombol Upload Galeri.'}
      </p>
      <div class="row" style="margin:0;gap:8px">
        <button type="button" class="s" id="btnPermLater" style="flex:1">Nanti Saja</button>
        ${permState !== 'denied'
          ? `<button type="button" class="p" id="btnPermAllow" style="flex:1">Izinkan Kamera</button>`
          : `<button type="button" class="p" id="btnPermClose" style="flex:1">Mengerti</button>`}
      </div>
    </div>`;
  document.body.append(banner);

  const dismiss = () => {
    sessionStorage.setItem('srv_cam_prompt_dismissed', '1');
    banner.remove();
  };

  $('#btnPermLater').onclick = dismiss;
  if ($('#btnPermClose')) $('#btnPermClose').onclick = dismiss;
  if ($('#btnPermAllow')) {
    $('#btnPermAllow').onclick = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        // Langsung matikan stream kamera setelah izin berhasil didapat
        stream.getTracks().forEach(t => t.stop());
        toast('Izin kamera berhasil diaktifkan');
        banner.remove();
      } catch (err) {
        toast('Izin kamera ditolak atau diblokir browser');
        dismiss();
      }
    };
  }
}

// Init App (Langsung buka Dashboard View Only tanpa wajib login)
(async () => {
  hdr();
  nav();
  if (me && me.mustChange) {
    forceChangePasswordView();
    return;
  }
  await run(async () => {
    await loadAll();
    go('dash');
  });
  checkAndPromptCameraPermission();
})();
