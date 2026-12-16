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
  responder: 'ACTION RESPONDER'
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
  login: `<svg class="ico" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`
};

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

async function run(fn) {
  $('#bz').classList.add('on');
  try { return await fn(); } catch (e) { toast(e.message); } finally { $('#bz').classList.remove('on'); }
}

async function loadAll() {
  state = await api('init_data');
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
  const canInput = !me || me.r === 'admin' || me.r === 'inspector';
  const items = [
    ['dash', ICO.chart, 'Dashboard'],
    ...(canInput ? [['in', ICO.plus, 'Input Finding']] : []),
    ['list', ICO.list, 'Findings & Feedback'],
    ...(me && me.r === 'admin' ? [['adm', ICO.admin, 'Admin & Akun']] : [])
  ];
  const html = items.map(([k, i, l]) =>
    `<button type="button" class="${view === k ? 'on' : ''}" data-v="${k}">${i}<span>${l}</span></button>`
  ).join('');

  $('#nav').innerHTML = html;
  $('#sbNav').innerHTML = html;
}

$('#nav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };
$('#sbNav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };

function go(v) {
  if (v === 'in') {
    if (!me) {
      authModal('Silakan login sebagai Surveillance Inspector untuk menginput finding.', () => go('in'));
      return;
    }
    if (me.r !== 'admin' && me.r !== 'inspector') {
      toast('Akses ditolak: Hanya Surveillance Inspector yang dapat menginput finding');
      return;
    }
  }
  if (v === 'adm' && (!me || me.r !== 'admin')) {
    toast('Khusus Administrator');
    return;
  }
  view = v;
  nav();
  ({ dash: dashView, in: inputView, list: listView, adm: adminView })[v]();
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
              <button type="submit" class="p" style="flex:1">Kirim Pendaftaran</button>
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
      $('#rNip').oninput = e => e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
      $('#rDiv').oninput = e => e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
      $('#regForm').onsubmit = e => {
        e.preventDefault();
        run(async () => {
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
  app.innerHTML = `
    <div class="card" style="max-width:440px;margin:28px auto;border-top:4px solid var(--accent)">
      <h3>Wajib Ganti Password Sementara</h3>
      <p style="font-size:12.5px;color:var(--muted)">
        Halo <b>${esc(me.n)}</b>, demi keamanan akun silakan buat password baru Anda sebelum melanjutkan.
      </p>
      <label>Password Baru (Min. 8 karakter, huruf + simbol)
        <input id="newPw1" type="password" autocomplete="new-password">
      </label>
      <label>Konfirmasi Password Baru
        <input id="newPw2" type="password" autocomplete="new-password">
      </label>
      <button type="button" class="p" id="btnSaveFirstPw">Simpan &amp; Lanjutkan</button>
    </div>`;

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

function inputView() {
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
    photoData = await compressImage(f);
    renderPhoto();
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
// LIST FINDINGS, SINGLE SMART SEARCH, SORTABLE TABLE / CARD & FEEDBACK
// ----------------------------------------------------------------------------
function listView() {
  const selectedIds = new Set();
  const today = todayWibStr();
  let viewMode = isDesktop() ? 'table' : 'card';
  let sortKey = 'sdate';
  let sortDir = 'desc';

  const canRespond = Boolean(me && (me.r === 'admin' || me.r === 'responder'));
  const canInteractOpen = !me || canRespond;

  const openFeedbackModal = ids => {
    if (!ids.length) return;
    if (!me) {
      authModal('Silakan login sebagai Action Responder untuk mengisi tindak lanjut temuan.', () => listView());
      return;
    }
    if (!canRespond) {
      toast('Akses ditolak: Hanya Action Responder yang dapat mengisi tindak lanjut');
      return;
    }

    let fbPhoto = '';
    const lockedDiv = (me.div || '-').toUpperCase();
    const isSingle = ids.length === 1;
    const singleItem = isSingle ? state.findings.find(x => x.id === ids[0]) : null;

    const ov = document.createElement('div');
    ov.id = 'md';
    ov.innerHTML = `
      <div class="sheet">
        <h3>${isSingle ? `Tindak Lanjut Temuan (${esc(ids[0])})` : `Tindak Lanjut Massal (${ids.length} Temuan)`}</h3>
        ${isSingle && singleItem ? `
          <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:9px;padding:10px;margin-bottom:12px;font-size:12px">
            <div><b>${esc(singleItem.ac || '-')}</b> &bull; ${esc(singleItem.area)} (${esc(singleItem.darea || '-')})</div>
            <div style="font-weight:700;margin-top:3px">${esc(singleItem.kat)} &rarr; ${esc(singleItem.sub)}</div>
            <div style="color:#334155;margin-top:2px">${esc(singleItem.desc || '-')}</div>
          </div>
        ` : `<p style="font-size:12px;color:var(--muted)">ID Terpilih: <b>${esc(ids.join(', '))}</b></p>`}

        <label>Unit Penindak Lanjut (Terkunci Sesuai Profil Akun)
          <input type="text" value="${esc(lockedDiv)}" readonly>
        </label>

        <label>Tindakan Perbaikan / Corrective Action <span style="color:var(--red)">*</span>
          <textarea id="fbText" rows="3" placeholder="TULISKAN TINDAKAN PERBAIKAN..."></textarea>
        </label>

        <label>Foto Bukti Perbaikan (Opsional)
          <input type="file" id="fbFile" accept="image/*" capture="environment">
        </label>

        <div class="row" style="margin-top:14px">
          <button type="button" class="s" id="closeFb" style="flex:1">Batal</button>
          <button type="button" class="p" id="submitFb" style="flex:1">Simpan &amp; Close (${ids.length})</button>
        </div>
      </div>`;
    document.body.append(ov);

    $('#fbFile').onchange = async e => {
      if (e.target.files[0]) fbPhoto = await compressImage(e.target.files[0]);
    };
    $('#closeFb').onclick = () => ov.remove();
    $('#submitFb').onclick = () => run(async () => {
      await api('submit_feedback', {
        ids,
        div: lockedDiv,
        fb: $('#fbText').value.trim().toUpperCase(),
        fbphoto: fbPhoto
      });
      await loadAll();
      ov.remove();
      toast(`${ids.length} temuan berhasil di-CLOSE`);
      listView();
    });
  };

  app.innerHTML = `
    <div class="card">
      <div class="search-bar">
        <input id="qSearch" placeholder="CARI ID, TANGGAL (DD MMM YYYY), A/C REG, AREA, UIC, STATUS, KATEGORI, ATAU NAMA...">
        <button type="button" class="s" id="btnResetList">Reset</button>
      </div>

      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:0">
        <div class="row" style="margin:0;align-items:center">
          ${canRespond ? `
            <button type="button" class="p" id="btnBatchFb" disabled style="width:auto">
              ${ICO.check}<span id="lblBatchFb">Jawab Massal (0)</span>
            </button>` : ''}
          <span id="lblCountList" style="font-size:12px;font-weight:700;color:var(--muted)"></span>
        </div>
        <div class="row" style="margin:0">
          <button type="button" class="s" id="btnToggleView">${viewMode === 'table' ? 'Tampilan Card' : 'Tampilan Tabel'}</button>
          <button type="button" class="ex" id="expXlsx">${ICO.dl}<span>Excel</span></button>
          <button type="button" class="s" id="expPdf">${ICO.dl}<span>PDF</span></button>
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
    const repSet = computeRepetitiveSet(state.findings);

    const filtered = state.findings
      .filter(f => {
        if (!q) return true;
        const sIso = parseIsoDate(f.sdate);
        const dIso = parseIsoDate(f.ddate);
        const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
        const isRep = repSet.has(f.id);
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

    if ($('#lblCountList')) $('#lblCountList').textContent = `${filtered.length} dari ${state.findings.length} temuan`;

    if (!filtered.length) {
      $('#findingList').innerHTML = '<div class="card">Tidak ada data temuan sesuai kata kunci pencarian.</div>';
      return;
    }

    if (viewMode === 'table') {
      $('#findingList').innerHTML = `
        <div class="tbl-wrap">
          <table class="data-tbl">
            <thead>
              <tr>
                ${canRespond ? '<th style="width:36px">Pilih</th>' : ''}
                <th class="sortable" data-sort="sdate">ID &amp; Tanggal ${sortArrow('sdate')}</th>
                <th class="sortable" data-sort="ac">A/C &amp; Lokasi ${sortArrow('ac')}</th>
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
                const isRep = repSet.has(f.id);
                const clickable = canInteractOpen && f.status === 'OPEN';
                return `
                  <tr class="${clickable ? 'can-click' : ''}" data-open-id="${clickable ? esc(f.id) : ''}">
                    ${canRespond ? `<td>${f.status === 'OPEN' ? `<input type="checkbox" class="sel-f" data-id="${esc(f.id)}" ${selectedIds.has(f.id) ? 'checked' : ''} style="width:17px;height:17px;margin:0">` : ''}</td>` : ''}
                    <td>
                      <b>${esc(f.id)}</b><br>
                      <small style="color:var(--muted)">Date: ${esc(sDisp)}<br>Due: <b>${esc(dDisp)}</b></small>
                    </td>
                    <td>
                      <b style="color:var(--blue)">${esc(f.ac || '-')}</b><br>
                      <span style="font-size:12px">${esc(f.area)}</span><br>
                      <small style="color:var(--muted)">${esc(f.darea || '-')}</small>
                    </td>
                    <td style="max-width:300px">
                      <span class="pill pill-inspector" style="margin-bottom:3px">${esc(f.item)}</span>
                      <div style="font-weight:700;font-size:12px">${esc(f.kat)} &rarr; ${esc(f.sub)}</div>
                      <div style="font-size:12px;color:#334155;margin-top:2px">${esc(f.desc || '-')}</div>
                    </td>
                    <td>
                      <b>UIC: ${esc(f.uic)}</b><br>
                      <small style="color:var(--muted)">Inspector: ${esc(f.cby || '-')}</small>
                    </td>
                    <td>
                      <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
                      ${clickable ? `<div style="font-size:10.5px;color:var(--blue);font-weight:700;margin-top:3px">${me ? 'Klik baris untuk tindak lanjut' : 'Login untuk tindak lanjut'}</div>` : ''}
                      ${isOverdue ? '<div style="margin-top:4px"><span class="pill pill-due">OVERDUE</span></div>' : ''}
                      ${isDueToday ? '<div style="margin-top:4px"><span class="pill pill-pending">DUE TODAY</span></div>' : ''}
                      ${isRep ? '<div style="margin-top:4px"><span class="pill pill-rep">REPETITIVE</span></div>' : ''}
                      ${f.status === 'CLOSED' ? `<div style="font-size:11px;color:#065f46;margin-top:4px"><b>${esc(f.fbby)} (${esc(f.div || '-')}):</b> ${esc(f.fb)}</div>` : ''}
                    </td>
                    <td style="white-space:nowrap">
                      ${f.photo ? `<a href="${esc(f.photo)}" target="_blank">Temuan</a>` : '-'}
                      ${f.fbphoto ? `<br><a href="${esc(f.fbphoto)}" target="_blank">Perbaikan</a>` : ''}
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
      $('#findingList').innerHTML = filtered.map(f => {
        const sDisp = fmtDateEn(f.sdate);
        const dIso = parseIsoDate(f.ddate);
        const dDisp = fmtDateEn(f.ddate);
        const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
        const isDueToday = f.status === 'OPEN' && dIso === today;
        const isRep = repSet.has(f.id);
        const clickable = canInteractOpen && f.status === 'OPEN';
        return `
        <div class="item ${f.status === 'CLOSED' ? 'closed' : ''} ${clickable ? 'can-click' : ''}" data-open-id="${clickable ? esc(f.id) : ''}">
          <div class="row" style="justify-content:space-between;align-items:center">
            <div style="display:inline-flex;align-items:center;gap:8px">
              ${canRespond && f.status === 'OPEN' ? `<input type="checkbox" class="sel-f" data-id="${esc(f.id)}" ${selectedIds.has(f.id) ? 'checked' : ''} style="width:18px;height:18px;margin:0">` : ''}
              <b>${esc(f.id)}</b> &bull; <span style="color:var(--blue)">${esc(f.ac || '-')}</span>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              ${isRep ? '<span class="pill pill-rep">REPETITIVE</span>' : ''}
              ${isOverdue ? '<span class="pill pill-due">OVERDUE</span>' : ''}
              ${isDueToday ? '<span class="pill pill-pending">DUE TODAY</span>' : ''}
              <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
            </div>
          </div>
          <div style="font-size:12px;color:var(--muted);margin-bottom:6px">
            <b>${esc(f.area)}</b> (${esc(f.darea || '-')}) | Item: <b>${esc(f.item)}</b> | Date: <b>${esc(sDisp)}</b> | Due: <b>${esc(dDisp)}</b>
          </div>
          <div style="font-weight:600;margin-bottom:4px">${esc(f.kat)} &rarr; ${esc(f.sub)}</div>
          <div style="font-size:13px;margin-bottom:8px">${esc(f.desc || '-')}</div>
          <div style="font-size:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
            <span>UIC: <b>${esc(f.uic)}</b> | Inspector: <b>${esc(f.cby || '-')}</b>${f.div ? ` | Unit Penindak Lanjut: <b>${esc(f.div)}</b>` : ''}</span>
            <span style="display:inline-flex;gap:10px;align-items:center">
              ${clickable ? `<b style="color:var(--blue)">${me ? 'Ketuk kartu untuk tindak lanjut &rarr;' : 'Login untuk tindak lanjut &rarr;'}</b>` : ''}
              ${f.photo ? `<a href="${esc(f.photo)}" target="_blank">Foto Temuan</a>` : ''}
            </span>
          </div>
          ${f.status === 'CLOSED' ? `
            <div style="margin-top:8px;padding:8px;background:#ecfdf5;border-radius:8px;font-size:12px">
              <b>Tindakan Perbaikan (${esc(f.fbby)} - ${esc(f.div || '-')}):</b> ${esc(f.fb)}
              ${f.fbphoto ? ` &bull; <a href="${esc(f.fbphoto)}" target="_blank">Foto Perbaikan</a>` : ''}
            </div>` : ''}
        </div>`;
      }).join('');
    }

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
        openFeedbackModal([id]);
      };
    });
  };

  renderList();
  $('#qSearch').oninput = renderList;
  $('#btnToggleView').onclick = () => {
    viewMode = viewMode === 'table' ? 'card' : 'table';
    $('#btnToggleView').textContent = viewMode === 'table' ? 'Tampilan Card' : 'Tampilan Tabel';
    renderList();
  };
  $('#btnResetList').onclick = () => {
    $('#qSearch').value = '';
    renderList();
  };

  if ($('#btnBatchFb')) {
    $('#btnBatchFb').onclick = () => openFeedbackModal(Array.from(selectedIds));
  }

  const doExport = fmt => run(async () => {
    const res = await api('export', { fmt });
    const bin = atob(res.base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: res.mimeType }));
    a.download = res.fileName;
    a.click();
    toast('Export ' + fmt.toUpperCase() + ' berhasil diunduh');
  });
  $('#expXlsx').onclick = () => doExport('xlsx');
  $('#expPdf').onclick = () => doExport('pdf');
}

// ----------------------------------------------------------------------------
// HELPER REPETITIVE (KEJADIAN BERULANG DALAM 1 MINGGU + 2 HARI = <= 9 HARI)
// ----------------------------------------------------------------------------
function computeRepetitiveSet(findings) {
  const repIds = new Set();
  const groups = {};
  (findings || []).forEach(f => {
    const iso = parseIsoDate(f.sdate);
    if (!iso) return;
    const ms = Date.parse(iso + 'T00:00:00Z');
    if (isNaN(ms)) return;
    const key = [f.uic || '', f.kat || '', f.sub || ''].map(x => String(x).trim().toUpperCase()).join('||');
    if (!groups[key]) groups[key] = [];
    groups[key].push({ id: f.id, ms });
  });

  const WINDOW_MS = 9 * 86400000; // 1 minggu (7 hari) + 2 hari = 9 hari
  Object.values(groups).forEach(arr => {
    if (arr.length < 2) return;
    arr.sort((a, b) => a.ms - b.ms);
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j].ms - arr[i].ms <= WINDOW_MS) {
          repIds.add(arr[i].id);
          repIds.add(arr[j].id);
        } else {
          break;
        }
      }
    }
  });
  return repIds;
}

// ----------------------------------------------------------------------------
// DASHBOARD ANALITIK: DYNAMIC DRILL-DOWN, KATEGORI, REPETITIVE & PER UNIT
// ----------------------------------------------------------------------------
function dashView() {
  const today = todayWibStr();
  const todayDisp = fmtDateEn(today);
  const charts = {};
  const drawChart = (key, sel, cfg) => {
    if (!window.Chart) return;
    if (charts[key]) charts[key].destroy();
    const cv = $(sel);
    if (cv) charts[key] = new Chart(cv, cfg);
  };

  let periodMode = 'all';
  let selectedUnit = 'ALL';
  let selectedKatDetail = 'ALL';
  let showAllInspector = false;
  let showAllResponder = false;
  let lastFilteredRows = [];
  let lastRepSet = new Set();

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

  const openDrillModal = (title, items, subtitle = '') => {
    const prev = $('#md');
    if (prev) prev.remove();
    const repSet = computeRepetitiveSet(state.findings);

    const ov = document.createElement('div');
    ov.id = 'md';
    document.body.style.overflow = 'hidden';
    const closeDrill = () => {
      document.body.style.overflow = '';
      ov.remove();
    };

    ov.innerHTML = `
      <div class="sheet drill-sheet" style="max-width:920px;display:flex;flex-direction:column;overflow:hidden;padding:0">
        <div class="drill-head">
          <div style="min-width:0">
            <h3 style="margin:0">${esc(title)}</h3>
            <small style="color:var(--muted)">${esc(subtitle || `Menampilkan ${items.length} temuan`)}</small>
          </div>
          <button type="button" class="s" id="closeDrillTop" style="padding:6px 12px;flex-shrink:0">Tutup</button>
        </div>

        <div class="drill-body">
          ${!items.length ? '<div style="padding:16px 0;color:var(--muted)">Tidak ada data temuan pada pilihan ini.</div>' : `
            <div class="tbl-wrap drill-tbl-wrap">
              <table class="data-tbl" style="min-width:680px">
              <thead>
                <tr>
                  <th>ID &amp; Tanggal</th>
                  <th>A/C &amp; Area</th>
                  <th>Kategori &amp; Checklist</th>
                  <th>UIC</th>
                  <th>Status</th>
                  <th>Foto</th>
                </tr>
              </thead>
              <tbody>
                ${items.map(f => {
                  const dIso = parseIsoDate(f.ddate);
                  const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
                  const isRep = repSet.has(f.id);
                  return `
                    <tr>
                      <td>
                        <b>${esc(f.id)}</b><br>
                        <small style="color:var(--muted)">Date: ${esc(fmtDateEn(f.sdate))}<br>Due: <b>${esc(fmtDateEn(f.ddate))}</b></small>
                      </td>
                      <td>
                        <b style="color:var(--blue)">${esc(f.ac || '-')}</b><br>
                        <span style="font-size:12px">${esc(f.area)}</span><br>
                        <small style="color:var(--muted)">${esc(f.darea || '-')}</small>
                      </td>
                      <td style="max-width:260px;overflow-wrap:anywhere;word-break:break-word">
                        <div style="font-weight:700;font-size:12px;line-height:1.35">${esc(f.kat)} &rarr; ${esc(f.sub)}</div>
                        <div style="font-size:11.5px;color:#334155;margin-top:3px;line-height:1.35">${esc(f.desc || '-')}</div>
                        <small style="display:block;margin-top:2px;color:var(--muted)">Inspector: ${esc(f.cby || '-')}</small>
                      </td>
                      <td><b>${esc(f.uic)}</b></td>
                      <td>
                        <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
                        ${isOverdue ? '<div style="margin-top:3px"><span class="pill pill-due">OVERDUE</span></div>' : ''}
                        ${isRep ? '<div style="margin-top:3px"><span class="pill pill-rep">REPETITIVE</span></div>' : ''}
                        ${f.status === 'CLOSED' ? `<div style="font-size:11px;color:#065f46;margin-top:3px"><b>${esc(f.fbby)}:</b> ${esc(f.fb)}</div>` : ''}
                      </td>
                      <td style="white-space:nowrap">
                        ${f.photo ? `<a href="${esc(f.photo)}" target="_blank">Temuan</a>` : '-'}
                        ${f.fbphoto ? `<br><a href="${esc(f.fbphoto)}" target="_blank">Perbaikan</a>` : ''}
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
        </div>
      </div>`;
    document.body.append(ov);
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
          <small style="color:var(--muted)">Klik KPI, Bar/Chart, Top 3, atau sel tabel Unit untuk melihat detail temuan</small>
        </div>
        <div class="row" style="margin:0">
          <button type="button" class="ex" id="dashXlsx">${ICO.dl}<span>Export Excel</span></button>
          <button type="button" class="p" id="dashPdf" style="width:auto">${ICO.dl}<span>Export PDF</span></button>
        </div>
      </div>

      <div class="dash-filter-bar">
        <select id="dPeriod" aria-label="Filter Periode">
          <option value="all" selected>PERIODE: SEMUA DATA</option>
          <option value="week">WEEK (MINGGU INI)</option>
          <option value="month">MONTH (BULAN INI)</option>
          <option value="weekly">WEEKLY (TREN MINGGUAN ${curYear})</option>
          <option value="monthly">MONTHLY (TREN BULANAN ${curYear})</option>
        </select>

        <select id="dUnitFilter" aria-label="Filter Unit UIC" style="width:200px">
          <option value="ALL" selected>UNIT (UIC): SEMUA UNIT</option>
          ${allUnits.map(u => `<option value="${esc(u)}">UNIT: ${esc(u)}</option>`).join('')}
        </select>

        <div class="search-bar" style="margin-bottom:0;flex:1">
          <input id="dQuery" placeholder="CARI TANGGAL, A/C REG, AREA, UIC, KATEGORI, REPETITIVE, ATAU NAMA...">
          <button type="button" class="s" id="dReset">Reset</button>
        </div>
      </div>
    </div>

    <div class="kpi-grid" id="dashKpis"></div>

    <div class="card">
      <h4><span id="lblTrendTitle">Tren Temuan Baru vs Penyelesaian</span><small id="lblDailySummary" style="color:var(--muted)"></small></h4>
      <div style="height:240px"><canvas id="chDaily"></canvas></div>
    </div>

    <div class="chart-grid">
      <div class="card">
        <h4><span>Temuan per Kategori</span><small style="color:var(--muted)">Klik bar untuk filter detail &amp; lihat data</small></h4>
        <div style="height:230px"><canvas id="chKat"></canvas></div>
      </div>
      <div class="card">
        <h4>
          <span id="lblSubChartTitle">Detail Sub-Kategori / Checklist</span>
          <select id="dKatDetail" style="width:auto;min-width:160px;margin:0;padding:4px 26px 4px 8px;font-size:11px;height:28px">
            <option value="ALL">SEMUA KATEGORI</option>
            ${allKats.map(k => `<option value="${esc(k)}">${esc(k)}</option>`).join('')}
          </select>
        </h4>
        <div style="height:230px"><canvas id="chSub"></canvas></div>
      </div>
    </div>

    <div class="chart-grid">
      <div class="card"><h4>Status Temuan</h4><div style="height:210px"><canvas id="chStatus"></canvas></div></div>
      <div class="card"><h4>Temuan per Area</h4><div style="height:210px"><canvas id="chArea"></canvas></div></div>
      <div class="card"><h4>Item Finding (System / Cabin / Structure / Non A/C)</h4><div style="height:210px"><canvas id="chItem"></canvas></div></div>
      <div class="card"><h4>Distribusi per UIC (Unit)</h4><div style="height:210px"><canvas id="chUic"></canvas></div></div>
    </div>

    <div class="card">
      <h4>
        <span>Matriks Performa &amp; Repetitive per Unit (UIC)</span>
        <small style="color:var(--muted)">Repetitive = berulang dalam &le; 9 hari (1 minggu + 2 hari) &bull; Klik angka untuk detail</small>
      </h4>
      <div id="unitMatrixWrap"></div>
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
    const fQ = $('#dQuery').value.trim().toUpperCase();
    const globalRepSet = computeRepetitiveSet(state.findings);
    lastRepSet = globalRepSet;

    const rows = state.findings.filter(f => {
      const sIso = parseIsoDate(f.sdate);
      const dIso = parseIsoDate(f.ddate);
      if (selectedUnit !== 'ALL' && String(f.uic || '').toUpperCase() !== selectedUnit) return false;
      if (periodMode === 'week' && !(sIso >= wkStart && sIso <= wkEnd)) return false;
      if (periodMode === 'month' && !sIso.startsWith(curMonth)) return false;
      if ((periodMode === 'weekly' || periodMode === 'monthly') && !sIso.startsWith(curYear)) return false;

      if (!fQ) return true;
      const isOverdue = f.status === 'OPEN' && dIso && dIso < today;
      const isRep = globalRepSet.has(f.id);
      const searchable = [
        f.id, sIso, fmtDateEn(sIso), dIso, fmtDateEn(dIso), f.ac, f.area, f.darea, f.item,
        f.kat, f.sub, f.uic, f.div, f.status, f.desc, f.cby, f.fbby,
        isOverdue ? 'OVERDUE' : '',
        isRep ? 'REPETITIVE' : ''
      ].join(' ').toUpperCase();
      return fQ.split(/\s+/).every(term => searchable.includes(term));
    });
    lastFilteredRows = rows;

    const total = rows.length;
    const closedList = rows.filter(x => x.status === 'CLOSED');
    const openList = rows.filter(x => x.status !== 'CLOSED');
    const overdueList = rows.filter(x => {
      const dIso = parseIsoDate(x.ddate);
      return x.status === 'OPEN' && dIso && dIso < today;
    });
    const repList = rows.filter(x => globalRepSet.has(x.id));
    const rate = total ? Math.round((closedList.length / total) * 100) : 0;

    $('#dashKpis').innerHTML = `
      <div class="kpi-card kpi-click" data-kpi="all"><small>Total Findings</small><div class="kpi-val">${total}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="open" style="border-top-color:var(--red)"><small>Status Open</small><div class="kpi-val" style="color:var(--red)">${openList.length}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="closed" style="border-top-color:var(--green)"><small>Status Closed</small><div class="kpi-val" style="color:var(--green)">${closedList.length}</div><div class="kpi-sub">Klik untuk detail</div></div>
      <div class="kpi-card kpi-click" data-kpi="overdue" style="border-top-color:#b91c1c"><small>Overdue (Lewat Due)</small><div class="kpi-val" style="color:#b91c1c">${overdueList.length}</div><div class="kpi-sub">Melewati batas H+1</div></div>
      <div class="kpi-card kpi-click" data-kpi="rep" style="border-top-color:#7c3aed"><small>Repetitive (&le; 9 Hari)</small><div class="kpi-val" style="color:#7c3aed">${repList.length}</div><div class="kpi-sub">Berulang 1 mgg + 2 hr</div></div>
      <div class="kpi-card kpi-click" data-kpi="closed" style="border-top-color:var(--blue)"><small>Closure Rate</small><div class="kpi-val" style="color:var(--blue)">${rate}%</div><div class="kpi-sub">${closedList.length} dari ${total} selesai</div></div>
    `;

    $('#dashKpis').querySelectorAll('.kpi-click').forEach(card => {
      card.onclick = () => {
        const k = card.dataset.kpi;
        if (k === 'open') openDrillModal('Detail Findings - STATUS OPEN', openList);
        else if (k === 'closed') openDrillModal('Detail Findings - STATUS CLOSED', closedList);
        else if (k === 'overdue') openDrillModal('Detail Findings - OVERDUE', overdueList);
        else if (k === 'rep') openDrillModal('Detail Findings - REPETITIVE (Berulang <= 9 Hari)', repList);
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

    const noScaleBarOpts = (horizontal = false, showLegend = false, onBarClick = null) => ({
      indexAxis: horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      onHover: (evt, els) => {
        if (evt.native && evt.native.target) {
          evt.native.target.style.cursor = els.length ? 'pointer' : 'default';
        }
      },
      onClick: (evt, els) => {
        if (!els.length || typeof onBarClick !== 'function') return;
        onBarClick(els[0].index, els[0].datasetIndex);
      },
      layout: { padding: horizontal ? { right: 30 } : { top: 22 } },
      scales: {
        x: {
          display: !horizontal,
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 10.5, weight: '600' }, color: '#334155' }
        },
        y: {
          display: horizontal,
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 10.5, weight: '600' }, color: '#334155' }
        }
      },
      plugins: {
        legend: { display: showLegend, position: 'top' },
        datalabels: {
          display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
          anchor: 'end',
          align: horizontal ? 'right' : 'top',
          offset: 2,
          color: '#0F172A',
          font: { weight: '800', size: 11 }
        }
      }
    });

    drawChart('daily', '#chDaily', {
      type: 'bar',
      data: {
        labels: chartLabels,
        datasets: [
          { label: 'Temuan Masuk', data: orderedKeys.map(k => bucketMap[k].inCnt), backgroundColor: '#00529B', borderRadius: 4 },
          { label: 'Temuan Closed', data: orderedKeys.map(k => bucketMap[k].outCnt), backgroundColor: '#16a34a', borderRadius: 4 }
        ]
      },
      options: noScaleBarOpts(false, true, (idx, dsIdx) => {
        const key = orderedKeys[idx];
        const b = bucketMap[key];
        if (!b) return;
        const list = dsIdx === 0 ? b.inRows : b.outRows;
        const labelType = dsIdx === 0 ? 'Temuan Masuk' : 'Temuan Closed';
        openDrillModal(`${labelType} - ${chartLabels[idx]}`, list);
      })
    });

    // Chart Kategori & Detail Sub-Kategori
    const groupCount = (list, key) => {
      const m = {};
      list.forEach(x => { const k = String(x[key] || 'LAINNYA').trim().toUpperCase(); m[k] = (m[k] || 0) + 1; });
      return Object.fromEntries(Object.entries(m).sort((a, b) => b[1] - a[1]));
    };

    const katM = groupCount(rows, 'kat');
    const katKeys = Object.keys(katM);
    drawChart('kat', '#chKat', {
      type: 'bar',
      data: {
        labels: katKeys,
        datasets: [{ label: 'Findings', data: Object.values(katM), backgroundColor: '#6366f1', borderRadius: 4 }]
      },
      options: noScaleBarOpts(true, false, idx => {
        const chosenKat = katKeys[idx];
        if (!chosenKat) return;
        selectedKatDetail = chosenKat;
        if ($('#dKatDetail')) $('#dKatDetail').value = chosenKat;
        renderDash();
        openDrillModal(`Detail Kategori: ${chosenKat}`, rows.filter(x => String(x.kat || '').toUpperCase() === chosenKat));
      })
    });

    const subSource = selectedKatDetail === 'ALL'
      ? rows
      : rows.filter(x => String(x.kat || '').toUpperCase() === selectedKatDetail);
    const subM = groupCount(subSource, 'sub');
    const subKeys = Object.keys(subM);
    $('#lblSubChartTitle').textContent = selectedKatDetail === 'ALL'
      ? 'Detail Checklist (Semua Kategori)'
      : `Detail Checklist: ${selectedKatDetail}`;

    drawChart('sub', '#chSub', {
      type: 'bar',
      data: {
        labels: subKeys.map(s => s.length > 36 ? s.slice(0, 34) + '...' : s),
        datasets: [{ label: 'Findings', data: Object.values(subM), backgroundColor: '#0ea5e9', borderRadius: 4 }]
      },
      options: noScaleBarOpts(true, false, idx => {
        const chosenSub = subKeys[idx];
        if (!chosenSub) return;
        openDrillModal(
          `Detail Checklist: ${chosenSub}`,
          subSource.filter(x => String(x.sub || '').toUpperCase() === chosenSub)
        );
      })
    });

    // Chart Status, Area, Item, UIC
    const onTimeOpenList = rows.filter(x => {
      const dIso = parseIsoDate(x.ddate);
      return x.status === 'OPEN' && (!dIso || dIso >= today);
    });

    drawChart('status', '#chStatus', {
      type: 'doughnut',
      data: {
        labels: ['OPEN (ON-TIME)', 'OVERDUE', 'CLOSED'],
        datasets: [{ data: [onTimeOpenList.length, overdueList.length, closedList.length], backgroundColor: ['#f59e0b', '#dc2626', '#16a34a'] }]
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
          if (i === 0) openDrillModal('Status: OPEN (ON-TIME)', onTimeOpenList);
          else if (i === 1) openDrillModal('Status: OVERDUE', overdueList);
          else openDrillModal('Status: CLOSED', closedList);
        },
        plugins: {
          legend: { position: 'right' },
          datalabels: {
            display: ctx => Number(ctx.dataset.data[ctx.dataIndex]) > 0,
            color: '#FFFFFF',
            font: { weight: '800', size: 12 },
            formatter: val => val
          }
        }
      }
    });

    const areaM = groupCount(rows, 'area');
    const areaKeys = Object.keys(areaM);
    drawChart('area', '#chArea', {
      type: 'bar',
      data: { labels: areaKeys, datasets: [{ label: 'Findings', data: Object.values(areaM), backgroundColor: '#0d9488', borderRadius: 4 }] },
      options: noScaleBarOpts(false, false, idx => {
        const k = areaKeys[idx];
        openDrillModal(`Area: ${k}`, rows.filter(x => String(x.area || 'LAINNYA').toUpperCase() === k));
      })
    });

    const itemM = groupCount(rows, 'item');
    const itemKeys = Object.keys(itemM);
    drawChart('item', '#chItem', {
      type: 'bar',
      data: { labels: itemKeys, datasets: [{ label: 'Findings', data: Object.values(itemM), backgroundColor: '#f59e0b', borderRadius: 4 }] },
      options: noScaleBarOpts(false, false, idx => {
        const k = itemKeys[idx];
        openDrillModal(`Item Finding: ${k}`, rows.filter(x => String(x.item || 'LAINNYA').toUpperCase() === k));
      })
    });

    const uicM = groupCount(rows, 'uic');
    const uicKeys = Object.keys(uicM);
    drawChart('uic', '#chUic', {
      type: 'bar',
      data: { labels: uicKeys, datasets: [{ label: 'Findings', data: Object.values(uicM), backgroundColor: '#002240', borderRadius: 4 }] },
      options: noScaleBarOpts(true, false, idx => {
        const k = uicKeys[idx];
        openDrillModal(`Unit (UIC): ${k}`, rows.filter(x => String(x.uic || 'LAINNYA').toUpperCase() === k));
      })
    });

    // Matriks Breakdown per Unit (Total, Open, Closed, Overdue, Repetitive, Top Kategori)
    const unitStats = {};
    rows.forEach(x => {
      const u = String(x.uic || 'LAINNYA').trim().toUpperCase();
      if (!unitStats[u]) {
        unitStats[u] = { unit: u, all: [], open: [], closed: [], overdue: [], rep: [], kats: {} };
      }
      const st = unitStats[u];
      st.all.push(x);
      if (x.status === 'CLOSED') st.closed.push(x);
      else st.open.push(x);

      const dIso = parseIsoDate(x.ddate);
      if (x.status === 'OPEN' && dIso && dIso < today) st.overdue.push(x);
      if (globalRepSet.has(x.id)) st.rep.push(x);

      const k = String(x.kat || 'LAINNYA').trim().toUpperCase();
      st.kats[k] = (st.kats[k] || 0) + 1;
    });

    const unitRows = Object.values(unitStats).sort((a, b) => b.all.length - a.all.length);
    if (!unitRows.length) {
      $('#unitMatrixWrap').innerHTML = '<div style="font-size:12.5px;color:var(--muted);padding:8px 0">Belum ada data temuan per unit pada filter ini.</div>';
    } else {
      $('#unitMatrixWrap').innerHTML = `
        <div class="tbl-wrap">
          <table class="data-tbl" style="min-width:640px">
            <thead>
              <tr>
                <th>Unit (UIC)</th>
                <th style="text-align:center">Total</th>
                <th style="text-align:center">Open</th>
                <th style="text-align:center">Closed</th>
                <th style="text-align:center">Overdue</th>
                <th style="text-align:center">Repetitive (&le;9 Hr)</th>
                <th>Kategori Dominan</th>
              </tr>
            </thead>
            <tbody>
              ${unitRows.map(st => {
                const topKat = Object.entries(st.kats).sort((a, b) => b[1] - a[1])[0];
                const rateU = st.all.length ? Math.round((st.closed.length / st.all.length) * 100) : 0;
                return `
                  <tr>
                    <td><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="all" style="padding:4px 10px;font-weight:800;color:var(--navy)">${esc(st.unit)}</button></td>
                    <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="all" style="padding:3px 10px;font-weight:800">${st.all.length}</button></td>
                    <td style="text-align:center"><button type="button" class="d unit-drill" data-u="${esc(st.unit)}" data-m="open" style="padding:3px 10px">${st.open.length}</button></td>
                    <td style="text-align:center"><button type="button" class="ex unit-drill" data-u="${esc(st.unit)}" data-m="closed" style="padding:3px 10px">${st.closed.length} (${rateU}%)</button></td>
                    <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="overdue" style="padding:3px 10px;color:#b91c1c;font-weight:700">${st.overdue.length}</button></td>
                    <td style="text-align:center"><button type="button" class="s unit-drill" data-u="${esc(st.unit)}" data-m="rep" style="padding:3px 10px;color:#7c3aed;font-weight:700">${st.rep.length}</button></td>
                    <td style="font-size:12px">${topKat ? `<b>${esc(topKat[0])}</b> (${topKat[1]})` : '-'}</td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;

      $('#unitMatrixWrap').querySelectorAll('.unit-drill').forEach(btn => {
        btn.onclick = () => {
          const st = unitStats[btn.dataset.u];
          if (!st) return;
          const m = btn.dataset.m;
          const mapTitle = { all: 'Semua Temuan', open: 'Status Open', closed: 'Status Closed', overdue: 'Overdue', rep: 'Repetitive (<= 9 Hari)' };
          openDrillModal(`Unit ${st.unit} - ${mapTitle[m]}`, st[m] || []);
        };
      });
    }

    // Top 3 Surveillance Inspector & Action Responder (Sisanya via Tombol)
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

  renderDash();
  $('#dPeriod').onchange = e => { periodMode = e.target.value; renderDash(); };
  $('#dUnitFilter').onchange = e => { selectedUnit = e.target.value; renderDash(); };
  $('#dKatDetail').onchange = e => { selectedKatDetail = e.target.value; renderDash(); };
  $('#btnToggleInsp').onclick = () => { showAllInspector = !showAllInspector; renderDash(); };
  $('#btnToggleResp').onclick = () => { showAllResponder = !showAllResponder; renderDash(); };
  $('#dQuery').oninput = renderDash;
  $('#dReset').onclick = () => {
    $('#dQuery').value = '';
    periodMode = 'all';
    selectedUnit = 'ALL';
    selectedKatDetail = 'ALL';
    $('#dPeriod').value = 'all';
    $('#dUnitFilter').value = 'ALL';
    $('#dKatDetail').value = 'ALL';
    renderDash();
  };

  const exportDash = fmt => run(async () => {
    const ids = lastFilteredRows.map(x => x.id);
    const res = await api('export', { fmt, ids });
    const bin = atob(res.base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: res.mimeType }));
    a.download = res.fileName;
    a.click();
    toast('File ' + res.fileName + ' berhasil diunduh');
  });
  $('#dashXlsx').onclick = () => exportDash('xlsx');
  $('#dashPdf').onclick = () => exportDash('pdf');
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

      const filtered = users.filter(u => {
        if (!q) return true;
        const searchable = [u.n, u.nip, u.div, u.r, ROLE_LABELS[u.r] || '', u.st].join(' ').toUpperCase();
        return q.split(/\s+/).every(term => searchable.includes(term));
      });

      if (!filtered.length) {
        $('#adminUserList').innerHTML = '<div style="font-size:13px;color:var(--muted);padding:12px 0">Tidak ada pengguna sesuai filter.</div>';
        return;
      }

      if (isDesktop()) {
        $('#adminUserList').innerHTML = `
          <div class="tbl-wrap">
            <table class="data-tbl">
              <thead>
                <tr>
                  <th>NIP</th>
                  <th>Nama Lengkap</th>
                  <th>Unit / Div</th>
                  <th>Role Akses</th>
                  <th>Status Akun</th>
                  <th style="text-align:right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(u => {
                  const roleCls = u.r === 'admin' ? 'pill-admin' : u.r === 'responder' ? 'pill-responder' : 'pill-inspector';
                  return `
                    <tr class="${u.st === 'pending' ? 'row-pending' : ''}">
                      <td><b>${esc(u.nip)}</b></td>
                      <td><b>${esc(u.n)}</b></td>
                      <td><span class="pill pill-admin">${esc(u.div || '-')}</span></td>
                      <td><span class="pill ${roleCls}">${esc(ROLE_LABELS[u.r] || u.r)}</span></td>
                      <td>
                        ${u.st === 'pending'
                          ? '<span class="pill pill-pending">MENUNGGU ACC</span>'
                          : '<span class="pill pill-active">AKTIF</span>'}
                        ${u.mustChange ? '<div style="font-size:10.5px;color:#00529B;font-weight:700;margin-top:2px">WAJIB GANTI PASSWORD</div>' : ''}
                      </td>
                      <td style="text-align:right;white-space:nowrap">
                        ${u.st === 'pending' ? `
                          <button type="button" class="ex" data-acc="${esc(u.nip)}" style="background:var(--green-soft);color:var(--green-text);border-color:#86efac;margin-right:4px">
                            ${ICO.check}<span>ACC Akun</span>
                          </button>` : `
                          <button type="button" class="s" data-edit="${esc(u.nip)}" style="margin-right:4px">Edit Role</button>
                          <button type="button" class="ex" data-rst="${esc(u.nip)}" style="margin-right:4px">Reset PW</button>`}
                        <button type="button" class="d" data-del="${esc(u.nip)}">Hapus</button>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`;
      } else {
        $('#adminUserList').innerHTML = filtered.map(u => {
          const roleCls = u.r === 'admin' ? 'pill-admin' : u.r === 'responder' ? 'pill-responder' : 'pill-inspector';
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
        btn.onclick = () => run(async () => {
          await api('del_user', { nip: btn.dataset.del });
          toast('Pengguna dihapus');
          adminView();
        });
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
        <div class="sheet">
          <h3>Tambah Akun Pengguna Baru</h3>
          <p style="font-size:12px;color:var(--muted)">
            Admin mendefinisikan NIP, Nama, Unit/Division (2 atau 3 huruf), Role, dan Password sementara.
          </p>

          <label>NIP (Tanpa Spasi) <span style="color:var(--red)">*</span>
            <input id="admNip" placeholder="CONTOH: 583453" autocomplete="off">
          </label>

          <label>Nama Lengkap <span style="color:var(--red)">*</span>
            <input id="admName" placeholder="NAMA LENGKAP" autocomplete="off">
          </label>

          <label>Unit / Division (2 atau 3 Huruf) <span style="color:var(--red)">*</span>
            <input id="admDiv" maxlength="3" placeholder="CONTOH: TB / TBR / TBP" autocomplete="off">
          </label>

          <label>Role Akses <span style="color:var(--red)">*</span>
            <select id="admRole">
              <option value="inspector">SURVEILLANCE INSPECTOR (INPUT FINDING)</option>
              <option value="responder">ACTION RESPONDER (TINDAK LANJUT)</option>
              <option value="admin">ADMINISTRATOR</option>
            </select>
          </label>

          <label>Password Sementara <span style="color:var(--red)">*</span>
            <input id="admTempPw" class="no-upper" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Masukkan password awal" autocomplete="off">
          </label>

          <div class="row" style="margin-top:14px">
            <button type="button" class="s" id="cancelAddUser" style="flex:1">Batal</button>
            <button type="button" class="p" id="btnAddUser" style="flex:1">Simpan Akun</button>
          </div>
        </div>`;
      document.body.append(ov);

      $('#admNip').oninput = e => e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
      $('#admDiv').oninput = e => e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
      $('#cancelAddUser').onclick = () => ov.remove();

      $('#btnAddUser').onclick = () => run(async () => {
        if (!/^[A-Z]{2,3}$/.test($('#admDiv').value)) throw new Error('Unit / Division harus 2 atau 3 huruf');
        await api('admin_create_user', {
          nip: $('#admNip').value.trim().toUpperCase(),
          n: $('#admName').value.trim().toUpperCase(),
          div: $('#admDiv').value.trim().toUpperCase(),
          pw: $('#admTempPw').value,
          r: $('#admRole').value
        });
        ov.remove();
        toast('Akun pengguna berhasil dibuat');
        adminView();
      });
    };
  });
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
})();
