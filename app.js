const API = 'https://script.google.com/macros/s/AKfycby3h2zIchMXwE7lL0ejSvs3N3CbtA2EH4AZ2AMrSbLv8T8bhhhj46CUichlHndNx9HB/exec';

const AREA_DEFAULTS = [
  'Hangar 1 Line 1',
  'Hangar 1 Line 2',
  'Hangar 3 Line 1',
  'Hangar 3 Line 2',
  'Hangar 3 Line 3'
];
const ITEM_FINDINGS = ['System', 'Cabin', 'Structure', 'Non A/C'];
const ROLE_LABELS = {
  admin: 'Administrator',
  inspector: 'Surveillance Inspector',
  responder: 'Action Responder'
};

const ICO = {
  cam: `<svg class="ico" viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  gal: `<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  plus: `<svg class="ico" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  check: `<svg class="ico" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  key: `<svg class="ico" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/></svg>`,
  chart: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  list: `<svg class="ico ico-lg" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>`,
  admin: `<svg class="ico ico-lg" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  dl: `<svg class="ico" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
};

const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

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

function hdr() {
  const roleTxt = me ? (ROLE_LABELS[me.r] || me.r) : '';
  $('#who').textContent = me ? `${me.n} (${me.nip}) • ${roleTxt} (${me.div || '-'})` : '';
  if (!me) { $('#hb').innerHTML = ''; return; }
  $('#hb').innerHTML = `<button type="button" class="d" id="btnLogout">Keluar</button>`;

  $('#btnLogout').onclick = () => {
    tok = null; me = null;
    localStorage.removeItem('srv_tok');
    localStorage.removeItem('srv_me');
    hdr(); nav(); authView();
  };
}

function nav() {
  if (!me) { $('#nav').innerHTML = ''; return; }
  const canInput = me.r === 'admin' || me.r === 'inspector';
  $('#nav').innerHTML = [
    ['dash', ICO.chart, 'Dashboard'],
    ...(canInput ? [['in', ICO.plus, 'Input Finding']] : []),
    ['list', ICO.list, 'Findings & Feedback'],
    ...(me.r === 'admin' ? [['adm', ICO.admin, 'Admin']] : [])
  ].map(([k, i, l]) => `<button class="${view === k ? 'on' : ''}" data-v="${k}">${i}<span>${l}</span></button>`).join('');
}
$('#nav').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); };
function go(v) {
  view = v; nav();
  ({ dash: dashView, in: inputView, list: listView, adm: adminView })[v]();
}

// ----------------------------------------------------------------------------
// LOGIN, PASSKEY & FORCE CHANGE PASSWORD (POIN 10 & 11)
// ----------------------------------------------------------------------------
function authView() {
  let mode = 'login';

  const renderAuth = () => {
    app.innerHTML = `
      <div class="card" style="max-width:440px;margin:28px auto">
        <div class="row" style="margin-bottom:16px;background:var(--bg);padding:4px;border-radius:10px">
          <button type="button" id="tabLogin" style="flex:1;${mode === 'login' ? 'background:#fff;box-shadow:var(--shadow-sm);color:var(--navy)' : 'background:transparent;color:var(--muted)'}">Masuk</button>
          <button type="button" id="tabReg" style="flex:1;${mode === 'reg' ? 'background:#fff;box-shadow:var(--shadow-sm);color:var(--navy)' : 'background:transparent;color:var(--muted)'}">Daftar Akun</button>
        </div>

        ${mode === 'login' ? `
          <h2>Masuk e-Surveillance TB</h2>
          <form id="loginForm" method="post" action="#login" autocomplete="on">
            <label>NIP (Nopeg)
              <input id="nip" name="username" autocomplete="username" placeholder="Masukkan NIP" required>
            </label>
            <label>Password
              <input id="pw" name="password" type="password" autocomplete="current-password" placeholder="Masukkan Password" required>
            </label>
            <button type="submit" class="p">Masuk</button>
          </form>
        ` : `
          <h2>Registrasi Akun Baru</h2>
          <p style="font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:12px">
            Akun baru memerlukan persetujuan (ACC) Admin sebelum dapat digunakan untuk masuk.
          </p>
          <form id="regForm" autocomplete="off">
            <label>NIP (ID / Nopeg) <span style="color:var(--red)">*</span>
              <input id="rNip" placeholder="Contoh: 583453" required>
            </label>
            <label>Nama Lengkap <span style="color:var(--red)">*</span>
              <input id="rName" placeholder="Nama lengkap sesuai ID" required>
            </label>
            <label>Unit (Division - Wajib 3 Huruf) <span style="color:var(--red)">*</span>
              <input id="rDiv" maxlength="3" minlength="3" pattern="[A-Za-z]{3}" placeholder="Contoh: TBR / TBP / TBQ" style="text-transform:uppercase" required>
            </label>
            <label>Role Akses <span style="color:var(--red)">*</span>
              <select id="rRole" required>
                <option value="">-- Pilih Role --</option>
                <option value="inspector">Surveillance Inspector (Input Finding)</option>
                <option value="responder">Action Responder (Jawab / Feedback Finding)</option>
              </select>
            </label>
            <label>Password (Min. 8 karakter, huruf + simbol) <span style="color:var(--red)">*</span>
              <input id="rPw" type="password" autocomplete="new-password" required>
            </label>
            <label>Konfirmasi Password <span style="color:var(--red)">*</span>
              <input id="rPw2" type="password" autocomplete="new-password" required>
            </label>
            <button type="submit" class="p">Kirim Pendaftaran</button>
          </form>
        `}
      </div>`;

    $('#tabLogin').onclick = () => { mode = 'login'; renderAuth(); };
    $('#tabReg').onclick = () => { mode = 'reg'; renderAuth(); };

    if (mode === 'login') {
      $('#loginForm').onsubmit = e => {
        e.preventDefault();
        const nipVal = $('#nip').value.trim().toUpperCase();
        const pwVal = $('#pw').value;
        run(async () => {
          const res = await api('login', { nip: nipVal, pw: pwVal });

          // Poin 1: Trigger prompt native browser "Simpan Password / Passkey" otomatis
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

          tok = res.t; me = res.u;
          localStorage.setItem('srv_tok', tok);
          localStorage.setItem('srv_me', JSON.stringify(me));
          hdr();
          if (me.mustChange) { forceChangePasswordView(); return; }
          await loadAll();
          go('dash');
        });
      };
    } else {
      $('#rNip').oninput = e => e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
      $('#rDiv').oninput = e => e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);
      $('#regForm').onsubmit = e => {
        e.preventDefault();
        run(async () => {
          if (!/^[A-Z]{3}$/.test($('#rDiv').value)) throw new Error('Unit (Division) harus tepat 3 huruf');
          if ($('#rPw').value !== $('#rPw2').value) throw new Error('Konfirmasi password tidak cocok');
          await api('register', {
            nip: $('#rNip').value,
            n: $('#rName').value,
            div: $('#rDiv').value,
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
// INPUT SURVEILLANCE FINDING (POIN 1 - 7)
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
  photoData = '';
  selectedSubItem = '';
  const now = new Date();
  const todayIso = now.toISOString().slice(0, 10);
  const dueIso = new Date(now.getTime() + 86400000).toISOString().slice(0, 10);
  const katKeys = Object.keys(state.katMap);

  app.innerHTML = `
    <div class="card">
      <h4><span>1. Foto Temuan (Wajib di Awal)</span></h4>
      <input type="file" id="inpCam" accept="image/*" capture="environment" hidden>
      <input type="file" id="inpGal" accept="image/*" hidden>
      <div class="photo-box" id="photoBox"></div>
    </div>

    <div class="card">
      <h4><span>2. Lokasi, Pesawat &amp; Jadwal</span></h4>
      <div class="row">
        <label style="flex:1;margin-bottom:0">Tanggal Surveillance (Terkunci)
          <input id="f_sdate" type="date" value="${todayIso}" readonly>
        </label>
        <label style="flex:1;margin-bottom:0">Due Date Otomatis (H+1)
          <input id="f_ddate" type="date" value="${dueIso}" readonly>
        </label>
      </div>

      <label style="margin-top:12px">Area <span style="color:var(--red)">*</span>
        <select id="f_area">
          ${AREA_DEFAULTS.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('')}
        </select>
      </label>
      <label>Detail Area (Ketik lokasi spesifik)
        <input id="f_darea" type="text" placeholder="Contoh: ZONE 200 / STATION 1450 / CABIN FWD">
      </label>

      <label>A/C Reg (Maks. 9 Karakter) <span style="color:var(--red)">*</span>
        <input id="f_ac" type="text" maxlength="9" placeholder="Contoh: PK-GIA / ER-JAI" style="text-transform:uppercase">
      </label>

      <label>Item Finding <span style="color:var(--red)">*</span>
        <select id="f_item">
          ${ITEM_FINDINGS.map(it => `<option value="${esc(it)}">${esc(it)}</option>`).join('')}
        </select>
      </label>
    </div>

    <div class="card">
      <h4><span>3. Kategori &amp; Checklist</span></h4>
      <label>Pilih Kategori <span style="color:var(--red)">*</span>
        <select id="f_kat">
          <option value="">-- Pilih Kategori --</option>
          ${katKeys.map((k, idx) => `<option value="${esc(k)}" data-idx="${idx}">${esc(k)}</option>`).join('')}
        </select>
      </label>
      <div id="katTableContainer"></div>
    </div>

    <div class="card">
      <h4><span>4. Detail Temuan &amp; UIC</span></h4>
      <label>Deskripsi Temuan
        <textarea id="f_desc" rows="3" placeholder="Jelaskan kondisi temuan di lapangan..."></textarea>
      </label>

      <label>UIC (Unit yang Dituju) <span style="color:var(--red)">*</span>
        <div class="row" style="margin-bottom:0">
          <select id="f_uic">
            <option value="">-- Pilih UIC --</option>
            ${state.uics.map(u => `<option value="${esc(u)}">${esc(u)}</option>`).join('')}
          </select>
          <button type="button" class="s" id="addUicBtn" title="Tambah UIC Baru">${ICO.plus}</button>
        </div>
      </label>

      <button type="button" class="p" id="btnSaveFinding" style="margin-top:14px">Simpan Surveillance Finding</button>
    </div>`;

  // Render Foto Widget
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

  // Poin 3: Nomor tidak double & bisa di-unselect saat baris yang sama diklik ulang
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
          <thead><tr><th style="width:44px">No</th><th>Item Checklist (${esc(katVal)})</th></tr></thead>
          <tbody>
            ${rows.map((itemText, i) => `
              <tr data-sub="${esc(itemText)}">
                <td>${i + 1}</td>
                <td>${esc(itemText)}</td>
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
        <p style="font-size:12px;color:var(--muted)">Wajib tepat 3 huruf kapital (tanpa angka/spasi) dan dicegah dari duplikasi.</p>
        <input id="newMasterInp" maxlength="3" placeholder="Contoh: TBR / TBP / TBQ" style="text-transform:uppercase" autocomplete="off">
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
      if (!/^[A-Z]{3}$/.test(clean)) throw new Error('UIC harus tepat 3 huruf');
      const updatedList = await api('add_master', { type: 'uic', val: clean });
      state.uics = updatedList;
      $('#f_uic').innerHTML = `<option value="">-- Pilih UIC --</option>` +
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
      area: $('#f_area').value,
      darea: $('#f_darea').value,
      ac: $('#f_ac').value,
      item: $('#f_item').value,
      kat: $('#f_kat').value,
      sub: selectedSubItem,
      desc: $('#f_desc').value,
      uic: $('#f_uic').value
    });
    await loadAll();
    toast(`Finding ${res.id} tersimpan (Due Date: ${res.ddate})`);
    go('list');
  });
}

// ----------------------------------------------------------------------------
// LIST FINDINGS & MULTI-SELECT BATCH FEEDBACK (POIN 8 & 13)
// ----------------------------------------------------------------------------
function listView() {
  const selectedIds = new Set();

  app.innerHTML = `
    <div class="card">
      <div class="row">
        <input id="qSearch" placeholder="Cari ID / A/C Reg / Area / UIC / Division...">
        <select id="fStatus" style="max-width:150px">
          <option value="">Semua Status</option>
          <option value="OPEN">OPEN</option>
          <option value="CLOSED">CLOSED</option>
        </select>
      </div>
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:0">
        ${(me.r === 'admin' || me.r === 'responder') ? `
          <button type="button" class="p" id="btnBatchFb" disabled style="width:auto">
            ${ICO.check}<span id="lblBatchFb">Jawab Feedback Terpilih (0)</span>
          </button>` : '<div></div>'}
        <div class="row" style="margin:0">
          <button type="button" class="ex" id="expXlsx">${ICO.dl}<span>Excel</span></button>
          <button type="button" class="s" id="expPdf">${ICO.dl}<span>PDF</span></button>
        </div>
      </div>
    </div>
    <div id="findingList"></div>`;

  const renderList = () => {
    const q = $('#qSearch').value.toLowerCase();
    const st = $('#fStatus').value;
    const filtered = state.findings.filter(f =>
      (!st || f.status === st) &&
      (!q || [f.id, f.ac, f.area, f.darea, f.kat, f.sub, f.uic, f.div, f.desc].join(' ').toLowerCase().includes(q))
    );

    $('#findingList').innerHTML = filtered.length ? filtered.map(f => `
      <div class="item ${f.status === 'CLOSED' ? 'closed' : ''}">
        <div class="row" style="justify-content:space-between;align-items:center">
          <label style="display:inline-flex;align-items:center;gap:8px;margin:0;cursor:pointer">
            ${(f.status === 'OPEN' && (me.r === 'admin' || me.r === 'responder')) ? `<input type="checkbox" class="sel-f" data-id="${esc(f.id)}" ${selectedIds.has(f.id) ? 'checked' : ''} style="width:18px;height:18px;margin:0">` : ''}
            <b>${esc(f.id)}</b> &bull; <span style="color:var(--blue)">${esc(f.ac || '-')}</span>
          </label>
          <span class="badge ${f.status === 'CLOSED' ? 'ok' : ''}">${esc(f.status)}</span>
        </div>
        <div style="font-size:12px;color:var(--muted);margin-bottom:6px">
          <b>${esc(f.area)}</b> (${esc(f.darea || '-')}) | Item: <b>${esc(f.item)}</b> | Due: <b>${esc(f.ddate)}</b>
        </div>
        <div style="font-weight:600;margin-bottom:4px">${esc(f.kat)} &rarr; ${esc(f.sub)}</div>
        <div style="font-size:13px;margin-bottom:8px">${esc(f.desc || '-')}</div>
        <div style="font-size:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
          <span>UIC: <b>${esc(f.uic)}</b>${f.div ? ` | Feedback Div: <b>${esc(f.div)}</b>` : ''}</span>
          ${f.photo ? `<a href="${esc(f.photo)}" target="_blank">Lihat Foto Finding</a>` : ''}
        </div>
        ${f.status === 'CLOSED' ? `
          <div style="margin-top:8px;padding:8px;background:#ecfdf5;border-radius:8px;font-size:12px">
            <b>Feedback (${esc(f.fbby)}):</b> ${esc(f.fb)}
            ${f.fbphoto ? ` &bull; <a href="${esc(f.fbphoto)}" target="_blank">Foto Feedback</a>` : ''}
          </div>` : ''}
      </div>`).join('') : '<div class="card">Tidak ada data finding.</div>';

    // Poin 13: Multi-select untuk 1 feedback
    $('#findingList').querySelectorAll('.sel-f').forEach(chk => {
      chk.onchange = e => {
        if (e.target.checked) selectedIds.add(chk.dataset.id);
        else selectedIds.delete(chk.dataset.id);
        $('#btnBatchFb').disabled = selectedIds.size === 0;
        $('#lblBatchFb').textContent = `Jawab Feedback Terpilih (${selectedIds.size})`;
      };
    });
  };

  renderList();
  $('#qSearch').oninput = renderList;
  $('#fStatus').onchange = renderList;

  // Modal Batch Feedback (Division auto-fill dari profil user, namun bisa diubah manual)
  if ($('#btnBatchFb')) $('#btnBatchFb').onclick = () => {
    const ids = Array.from(selectedIds);
    let fbPhoto = '';
    const ov = document.createElement('div');
    ov.id = 'md';
    ov.innerHTML = `
      <div class="sheet">
        <h3>Input Feedback (${ids.length} Finding Terpilih)</h3>
        <p style="font-size:12px;color:var(--muted)">ID: <b>${esc(ids.join(', '))}</b></p>

        <!-- Poin 8: Auto-filled dari Division User, bisa diubah manual -->
        <label>Division Penjawab (Auto dari Profil User, dapat diubah manual)
          <select id="fbDivSel">
            ${Array.from(new Set([me.div, ...state.divs].filter(Boolean))).map(d =>
              `<option value="${esc(d)}" ${d === me.div ? 'selected' : ''}>${esc(d)}</option>`
            ).join('')}
          </select>
        </label>

        <label>Corrective Action / Feedback <span style="color:var(--red)">*</span>
          <textarea id="fbText" rows="3" placeholder="Tuliskan tindakan perbaikan untuk seluruh item terpilih..."></textarea>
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
        div: $('#fbDivSel').value,
        fb: $('#fbText').value,
        fbphoto: fbPhoto
      });
      await loadAll();
      ov.remove();
      toast(`${ids.length} finding berhasil di-CLOSE`);
      listView();
    });
  };

  // Poin 12: Export Excel & PDF lengkap dengan Chart Dashboard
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
// DASHBOARD & CALC_DATA (POIN 9 & 12)
// ----------------------------------------------------------------------------
function dashView() {
  const c = state.calc;
  const f = state.findings;

  app.innerHTML = `
    <div class="row" style="justify-content:space-between;align-items:center">
      <h3 style="margin:0">Dashboard e-Surveillance TB</h3>
      <div class="row" style="margin:0">
        <button type="button" class="ex" id="dashXlsx">${ICO.dl}<span>Export Excel</span></button>
        <button type="button" class="p" id="dashPdf" style="width:auto">${ICO.dl}<span>Export PDF</span></button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><small>Total Findings</small><div class="kpi-val">${esc(c['Total Findings'] || f.length)}</div></div>
      <div class="kpi-card" style="border-top-color:var(--red)"><small>Open</small><div class="kpi-val" style="color:var(--red)">${esc(c['Open Findings'] || 0)}</div></div>
      <div class="kpi-card" style="border-top-color:var(--green)"><small>Closed</small><div class="kpi-val" style="color:var(--green)">${esc(c['Closed Findings'] || 0)}</div></div>
      <div class="kpi-card" style="border-top-color:var(--accent)"><small>Closure Rate</small><div class="kpi-val">${esc(c['Closure Rate (%)'] || 0)}%</div></div>
    </div>

    <div class="chart-grid">
      <div class="card"><h4>Status Finding</h4><canvas id="chStatus" height="210"></canvas></div>
      <div class="card"><h4>Finding per Area</h4><canvas id="chArea" height="210"></canvas></div>
      <div class="card"><h4>Item Finding (System/Cabin/Structure/Non A/C)</h4><canvas id="chItem" height="210"></canvas></div>
      <div class="card"><h4>Top UIC</h4><canvas id="chUic" height="210"></canvas></div>
    </div>`;

  const groupCount = key => {
    const m = {};
    f.forEach(x => { const k = x[key] || 'LAINNYA'; m[k] = (m[k] || 0) + 1; });
    return m;
  };

  new Chart($('#chStatus'), {
    type: 'doughnut',
    data: {
      labels: ['OPEN', 'CLOSED'],
      datasets: [{ data: [+(c['Open Findings'] || 0), +(c['Closed Findings'] || 0)], backgroundColor: ['#dc2626', '#16a34a'] }]
    }
  });

  const areaM = groupCount('area');
  new Chart($('#chArea'), {
    type: 'bar',
    data: { labels: Object.keys(areaM), datasets: [{ label: 'Findings', data: Object.values(areaM), backgroundColor: '#0d9488' }] },
    options: { plugins: { legend: { display: false } } }
  });

  const itemM = groupCount('item');
  new Chart($('#chItem'), {
    type: 'bar',
    data: { labels: Object.keys(itemM), datasets: [{ label: 'Findings', data: Object.values(itemM), backgroundColor: '#f59e0b' }] },
    options: { plugins: { legend: { display: false } } }
  });

  const uicM = groupCount('uic');
  new Chart($('#chUic'), {
    type: 'bar',
    data: { labels: Object.keys(uicM), datasets: [{ label: 'Findings', data: Object.values(uicM), backgroundColor: '#064e3b' }] },
    options: { indexAxis: 'y', plugins: { legend: { display: false } } }
  });

  const exportDash = fmt => run(async () => {
    const res = await api('export', { fmt });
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
// ADMIN PANEL: BUAT USER DENGAN PASSWORD SEMENTARA (POIN 10)
// ----------------------------------------------------------------------------
function adminView() {
  run(async () => {
    const users = await api('users');
    app.innerHTML = `
      <div class="card">
        <h3>Tambah Akun Pengguna Baru</h3>
        <p style="font-size:12px;color:var(--muted)">
          Admin mendefinisikan NIP, Nama, Unit/Division, Role, dan Password sementara. Pengguna wajib mengganti password saat pertama kali masuk.
        </p>
        <div class="row">
          <input id="admNip" placeholder="NIP (tanpa spasi)">
          <input id="admName" placeholder="Nama Lengkap">
        </div>
        <div class="row">
          <input id="admDiv" maxlength="3" placeholder="Unit / Division (3 huruf, mis: TBR)" style="text-transform:uppercase">
          <input id="admTempPw" placeholder="Password Sementara">
        </div>>
        <div class="row">
          <select id="admRole" style="flex:1">
            <option value="inspector">Surveillance Inspector (Input Finding)</option>
            <option value="responder">Action Responder (Jawab / Feedback)</option>
            <option value="admin">Administrator</option>
          </select>
          <button type="button" class="p" id="btnAddUser" style="flex:1">Buat Akun</button>
        </div>
      </div>

      <div class="card">
        <h3>Daftar Pengguna &amp; Persetujuan Akun (${users.length})</h3>
        ${users.map(u => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--border)">
            <div>
              <b>${esc(u.n)}</b> (${esc(u.nip)}) &bull; Unit/Div: <b>${esc(u.div || '-')}</b>
              <small style="display:block;color:var(--muted)">
                Role: <b>${esc(ROLE_LABELS[u.r] || u.r)}</b>
                ${u.st === 'pending' ? ' &bull; <span style="color:#d97706;font-weight:700">Menunggu ACC Admin</span>' : ''}
                ${u.mustChange ? ' &bull; <span style="color:#00529B;font-weight:700">Wajib Ganti Password</span>' : ''}
              </small>
            </div>
            <div class="row" style="margin:0;gap:6px">
              ${u.st === 'pending' ? `
                <button type="button" class="ex" data-acc="${esc(u.nip)}" title="Setujui (ACC) Akun Ini" style="background:var(--green-soft);color:var(--green-text);border-color:#86efac">
                  ${ICO.check}<span>ACC</span>
                </button>` : ''}
              <button type="button" class="d" data-del="${esc(u.nip)}">Hapus</button>
            </div>
          </div>`).join('')}
      </div>`;

    $('#admNip').oninput = e => e.target.value = e.target.value.replace(/\s+/g, '').toUpperCase();
    $('#admDiv').oninput = e => e.target.value = e.target.value.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 3);

    $('#btnAddUser').onclick = () => run(async () => {
      if (!/^[A-Z]{3}$/.test($('#admDiv').value)) throw new Error('Unit / Division harus tepat 3 huruf');
      await api('admin_create_user', {
        nip: $('#admNip').value,
        n: $('#admName').value,
        div: $('#admDiv').value,
        pw: $('#admTempPw').value,
        r: $('#admRole').value
      });
      toast('Akun pengguna berhasil dibuat');
      adminView();
    });

    app.querySelectorAll('button[data-acc]').forEach(btn => {
      btn.onclick = () => run(async () => {
        await api('approve_user', { nip: btn.dataset.acc });
        toast('Akun disetujui (ACC) dan siap digunakan');
        adminView();
      });
    });

    app.querySelectorAll('button[data-del]').forEach(btn => {
      btn.onclick = () => run(async () => {
        await api('del_user', { nip: btn.dataset.del });
        toast('Pengguna dihapus');
        adminView();
      });
    });
  });
}

// Init App
(async () => {
  hdr();
  if (!tok || !me) { authView(); return; }
  if (me.mustChange) { forceChangePasswordView(); return; }
  await run(async () => {
    await loadAll();
    go('dash');
  });
})();
