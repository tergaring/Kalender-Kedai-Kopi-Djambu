/**
 * Kedai Kopi Djambu — Ruang Pengurus
 * Shared State Store, Auth Guard, Navigation, Helpers & Seed Data
 *
 * Catatan:
 * - Tanpa framework & backend, seluruh data tersimpan di localStorage browser.
 * - Akun, PIN, dan sandi di bawah HANYA untuk akun demo prototipe lokal.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'djambu_planner_v1';
  var SESSION_KEY = 'djambu_session_v1';

  // =========================================================================
  // KONSTANTA PENGATURAN KEDAI
  // Nilai jam ramai berikut perlu dikonfirmasi langsung oleh pemilik (Mas Dias).
  // =========================================================================
  var PEAK_HOURS = [
    { start: '11:00', end: '14:00', label: '11.00–14.00 WIB (Jam ramai siang)' },
    { start: '17:00', end: '20:30', label: '17.00–20.30 WIB (Jam ramai sore/malam)' }
  ];

  // Tanggal puncak kampanye Ulang Tahun ke-2 & Mini Bricks Competition
  var CAMPAIGN_END_DATE = '2026-12-20';

  // =========================================================================
  // AKUN DEMO PENGURUS
  // Catatan: PIN dan sandi di bawah hanya akun demo untuk penggunaan lokal.
  // =========================================================================
  var DEMO_ACCOUNTS = {
    'mas-dias': {
      id: 'mas-dias',
      name: 'Mas Dias',
      role: 'Pemilik',
      pin: '161226',
      password: 'djambu16'
    },
    'barista': {
      id: 'barista',
      name: 'Barista',
      role: 'Barista',
      pin: '090016',
      password: 'kopi09'
    }
  };

  // =========================================================================
  // DATA CONTOH REALISTIS (SEED) — DESEMBER 2026
  // Tidak memuat data pribadi asli (tanpa nomor telepon atau percakapan privat).
  // =========================================================================
  function createSeedData() {
    return {
      version: 1,
      campaigns: {
        miniBricks: {
          id: 'mini-bricks',
          name: 'Mini Bricks Competition',
          startDate: '2026-11-20',
          endDate: '2026-12-20',
          minPurchase: 75000,
          prize: 500000
        },
        ultah2: {
          id: 'ultah-2',
          name: 'Promosi Ulang Tahun ke-2',
          peakDate: '2026-12-20',
          hasPoster: true,
          hasStandingBanner: true
        },
        menuDesember: {
          id: 'menu-desember',
          title: '3–4 Menu Baru Desember',
          confirmed: false,
          confirmedBy: '',
          confirmedAt: '',
          items: [
            { name: '', price: '' },
            { name: '', price: '' },
            { name: '', price: '' }
          ],
          note: 'Menunggu konfirmasi nama menu dan harga resmi dari Mas Dias sebelum materi promo dipublikasikan.'
        }
      },
      drafts: [
        {
          id: 'draft-meja-kayu',
          title: 'Suasana Meja Kayu Pagi & Jam Buka',
          channel: 'ig',
          roleValue: 'ig-info',
          roleLabel: 'Instagram · Info Kedai',
          status: 'siap',
          hook: 'Pagi tenang di Jl. Mas Suharto sebelum kereta pertama lewat.',
          script: '1. Ambil gambar sudut jendela dan meja kayu jati sebelum jam ramai.\n2. Sorot cangkir keramik di atas meja tanpa wajah pelanggan.\n3. Tutup dengan kartu jam buka kedai dan ajakan mampir.',
          caption: 'Pagi tenang di Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Lempuyangan. Pintu bar sudah terbuka untuk seduhan pertama hari ini.',
          productionNote: 'Rekam Senin, 08.30–09.15 WIB (sebelum jam ramai)',
          privacyChecked: true,
          involvesPerson: false,
          campaignTag: 'reguler',
          updatedAt: '2026-12-06T09:00:00+07:00'
        },
        {
          id: 'draft-seduh-v60',
          title: 'Cara Barista Seduh V60 di Bar',
          channel: 'tt',
          roleValue: 'tt-edukasi',
          roleLabel: 'TikTok · Edukasi Kopi',
          status: 'draf',
          hook: 'Kenapa seduhan V60 pagi di Lempuyangan rasanya lebih bersih?',
          script: '1. Sorot tangan barista membilas kertas filter dan menuang air panas (tanpa wajah tamu di latar).\n2. Tunjukkan timbangan kopi dan uap air hangat di meja kayu.\n3. Tutup dengan cangkir V60 di atas meja dan info Mini Bricks Competition.',
          caption: 'Seduhan V60 pagi dari bar Kedai Kopi Djambu, Jl. Mas Suharto No. 16. Jangan lupa ikutan Mini Bricks Competition sampai 20 Desember 2026—belanja Rp75.000 gratis mini bricks!',
          productionNote: 'Rekam Rabu, 09.30–10.00 WIB (sebelum jam ramai siang)',
          privacyChecked: false,
          involvesPerson: true,
          campaignTag: 'mini-bricks',
          updatedAt: '2026-12-06T10:30:00+07:00'
        },
        {
          id: 'draft-ultah-bricks',
          title: 'Video Ultah ke-2 & Mini Bricks',
          channel: 'tt',
          roleValue: 'tt-variasi',
          roleLabel: 'TikTok · Variasi Video Promo',
          status: 'draf',
          hook: 'Menuju 2 tahun Kopi Djambu: belanja Rp75.000 bawa pulang mini bricks.',
          script: '1. Sorot poster dan standing banner Ulang Tahun ke-2 di sudut kedai.\n2. Tunjukkan kotak mini bricks di atas meja kayu dekat mesin espresso.\n3. Sebutkan hadiah Rp500.000 untuk penyelesai tercepat sebelum 20 Des 2026.',
          caption: 'Melengkapi poster & standing banner ulang tahun ke-2 Kedai Kopi Djambu. Belanja Rp75.000 gratis mini bricks, penyelesai tercepat raih hadiah Rp500.000 pada 20 Des 2026.',
          productionNote: 'Rekam Kamis, 09.00–09.45 WIB (fokus produk & poster)',
          privacyChecked: true,
          involvesPerson: false,
          campaignTag: 'ultah-2',
          updatedAt: '2026-12-06T14:00:00+07:00'
        },
        {
          id: 'draft-menu-desember',
          title: 'Teaser 3–4 Menu Baru Desember',
          channel: 'ig',
          roleValue: 'ig-promo',
          roleLabel: 'Instagram · Promo',
          status: 'ide',
          hook: 'Ada yang hangat disiapkan di bar Lempuyangan awal Desember ini.',
          script: '1. Tampilkan persiapan bar tanpa membocorkan nama/harga sebelum konfirmasi pemilik.\n2. Fokus pada bahan segar dan peralatan seduh.\n3. Ajak pengikut menantikan pengumuman resmi di Instagram.',
          caption: 'Menunggu konfirmasi detail menu & harga dari Mas Dias sebelum caption resmi dipublikasikan.',
          productionNote: 'Menunggu konfirmasi Mas Dias sebelum produksi',
          privacyChecked: true,
          involvesPerson: false,
          campaignTag: 'menu-desember',
          updatedAt: '2026-12-06T15:00:00+07:00'
        }
      ],
      schedules: [
        {
          id: 'sch-1',
          draftId: 'draft-meja-kayu',
          title: 'Suasana Meja Kayu Pagi & Jam Buka',
          date: '2026-12-07',
          timeStart: '08:30',
          timeEnd: '09:15',
          channel: 'ig',
          roleLabel: 'IG · Info Kedai',
          status: 'siap',
          productionNote: 'Produksi: 08.30–09.15 WIB (sebelum jam ramai)',
          campaignTag: 'reguler',
          parentIgScheduleId: ''
        },
        {
          id: 'sch-2',
          draftId: 'draft-seduh-v60',
          title: 'Cara Barista Seduh V60 di Bar',
          date: '2026-12-09',
          timeStart: '09:30',
          timeEnd: '10:00',
          channel: 'tt',
          roleLabel: 'TikTok · Edukasi',
          status: 'draf',
          productionNote: 'Produksi: 09.30–10.00 WIB · Menyusul unggahan IG Senin',
          campaignTag: 'mini-bricks',
          parentIgScheduleId: 'sch-1'
        },
        {
          id: 'sch-3',
          draftId: 'draft-menu-desember',
          title: 'Pengingat Mini Bricks & Teaser Menu Baru',
          date: '2026-12-11',
          timeStart: '09:00',
          timeEnd: '09:45',
          channel: 'ig',
          roleLabel: 'IG · Promo',
          status: 'ide',
          productionNote: 'Perlu konfirmasi 3–4 menu baru dari Mas Dias',
          campaignTag: 'menu-desember',
          parentIgScheduleId: ''
        }
      ],
      evaluations: [
        {
          id: 'eval-1',
          theme: 'Pertanyaan Syarat Mini Bricks',
          sourceCountLabel: '12 DM & Komentar',
          summary: 'Banyak yang menanyakan apakah pembelian minuman & makanan bisa digabung untuk minimal Rp75.000. Perlu dibuatkan 1 video singkat penjelasan aturan.',
          badgeLabel: '',
          createdAt: '2026-12-05T16:00:00+07:00'
        },
        {
          id: 'eval-2',
          theme: 'Masukan Soal Penggunaan AI',
          sourceCountLabel: '',
          summary: 'Pengikut lebih menyukai gaya tulis alami khas Mas Dias dan barista. Pastikan semua draf dari Asisten selalu disunting manual.',
          badgeLabel: 'Catatan Penting',
          createdAt: '2026-12-04T19:00:00+07:00'
        }
      ],
      reposts: [
        {
          id: 'rep-1',
          title: 'Ulasan Kopi Susu oleh KOL Lokal',
          sourceLabel: 'Kolaborator · Instagram Story',
          note: 'Menyebutkan suasana tenang di Lempuyangan cocok untuk kerja pagi.',
          status: 'boleh-repost',
          linkedDraftId: ''
        },
        {
          id: 'rep-2',
          title: 'Foto Mini Bricks Selesai Dirakit',
          sourceLabel: 'Pelanggan Mengunggah Sendiri · TikTok',
          note: 'Unggahan publik menampilkan hasil rakitan mini bricks di meja kedai tanpa wajah orang lain.',
          status: 'boleh-repost',
          linkedDraftId: ''
        }
      ]
    };
  }

  // =========================================================================
  // PENYIMPANAN LOCALSTORAGE
  // =========================================================================
  function loadState() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var seed = createSeedData();
        saveState(seed);
        return seed;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.drafts)) {
        var reset = createSeedData();
        saveState(reset);
        return reset;
      }
      return parsed;
    } catch (e) {
      return createSeedData();
    }
  }

  function saveStateLocalOnly(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveStateAsync(state) {
    saveStateLocalOnly(state);
    if (isOfflineMode() || (global.location && global.location.protocol === 'file:')) {
      return Promise.resolve({ ok: true, source: 'local' });
    }
    return fetch('../api/state.php', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: state })
    }).then(function (res) {
      var ct = res.headers.get('content-type') || '';
      if (ct.indexOf('application/json') === -1) {
        return { ok: false, source: 'local' };
      }
      return res.json().then(function (data) {
        if (res.ok && data && data.ok && data.state) {
          saveStateLocalOnly(data.state);
          return { ok: true, source: 'mysql', state: data.state };
        }
        return { ok: false, error: (data && data.error) || 'mysql-sync-failed' };
      });
    }).catch(function () {
      return { ok: false, source: 'local' };
    });
  }

  function saveState(state) {
    var ok = saveStateLocalOnly(state);
    saveStateAsync(state);
    return ok;
  }

  function syncFromServer() {
    if (isOfflineMode() || (global.location && global.location.protocol === 'file:')) {
      return Promise.resolve({ ok: true, source: 'local', state: loadState() });
    }
    return fetch('../api/state.php', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store'
    }).then(function (res) {
      if (res.status === 401) {
        try { global.localStorage.removeItem(SESSION_KEY); } catch (e) {}
        global.location.replace('../masuk_pengurus/code.html' + getPreservedOfflineQuery());
        return { ok: false, unauthorized: true };
      }
      var ct = res.headers.get('content-type') || '';
      if (ct.indexOf('application/json') === -1) {
        return { ok: false, source: 'local', state: loadState() };
      }
      return res.json().then(function (data) {
        if (res.ok && data && data.ok && data.state) {
          saveStateLocalOnly(data.state);
          global.dispatchEvent(new CustomEvent('djambu:state-synced', {
            detail: { state: data.state, source: 'mysql' }
          }));
          return { ok: true, source: 'mysql', state: data.state };
        }
        return { ok: false, source: 'local', state: loadState() };
      });
    }).catch(function () {
      return { ok: false, source: 'local', state: loadState() };
    });
  }

  // =========================================================================
  // SESI & AUTENTIKASI PENGURUS (MYSQL + SESSION PHP + FALLBACK OFFLINE)
  // =========================================================================
  function getSession() {
    try {
      var raw = global.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var session = JSON.parse(raw);
      if (!session || !session.accountId || !DEMO_ACCOUNTS[session.accountId]) {
        return null;
      }
      return session;
    } catch (e) {
      return null;
    }
  }

  function login(accountId, secret, mode) {
    var acc = DEMO_ACCOUNTS[accountId];
    if (!acc) {
      return { ok: false, error: 'Pilih akun pengurus terlebih dahulu.' };
    }
    var trimmed = (secret || '').trim();
    if (!trimmed) {
      return {
        ok: false,
        error: mode === 'password' ? 'Masukkan sandi terlebih dahulu.' : 'Masukkan 6 digit PIN terlebih dahulu.'
      };
    }
    var isValid = mode === 'password' ? trimmed === acc.password : trimmed === acc.pin;
    if (!isValid) {
      return {
        ok: false,
        error: mode === 'password'
          ? 'Sandi tidak cocok untuk akun ' + acc.name + '.'
          : 'PIN 6 digit tidak cocok untuk akun ' + acc.name + '.'
      };
    }
    var session = {
      accountId: acc.id,
      name: acc.name,
      role: acc.role,
      loggedInAt: new Date().toISOString()
    };
    try {
      global.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (e) {
      return { ok: false, error: 'Gagal menyimpan sesi di perangkat ini.' };
    }
    return { ok: true, session: session };
  }

  function loginAsync(accountId, secret, mode) {
    if (isOfflineMode() || (global.location && global.location.protocol === 'file:')) {
      return Promise.resolve(login(accountId, secret, mode));
    }
    return fetch('../api/auth.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'login',
        accountId: accountId,
        secret: secret,
        mode: mode
      })
    }).then(function (res) {
      var ct = res.headers.get('content-type') || '';
      if (ct.indexOf('application/json') === -1) {
        return login(accountId, secret, mode);
      }
      return res.json().then(function (data) {
        if (res.ok && data && data.ok && data.session) {
          try {
            global.localStorage.setItem(SESSION_KEY, JSON.stringify(data.session));
          } catch (e) {}
          return { ok: true, session: data.session, source: 'mysql' };
        }
        return { ok: false, error: (data && data.error) || 'Gagal masuk.' };
      });
    }).catch(function () {
      return login(accountId, secret, mode);
    });
  }

  function logout() {
    var offlineQuery = getPreservedOfflineQuery();
    try {
      global.localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // Abaikan jika storage diblokir
    }
    if (!isOfflineMode() && !(global.location && global.location.protocol === 'file:')) {
      try {
        fetch('../api/auth.php', {
          method: 'POST',
          credentials: 'same-origin',
          keepalive: true,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'logout' })
        }).catch(function () {});
      } catch (e) {}
    }
    global.location.href = '../masuk_pengurus/code.html' + offlineQuery;
  }

  function requireAuth() {
    var session = getSession();
    if (!session) {
      global.location.replace('../masuk_pengurus/code.html' + getPreservedOfflineQuery());
      return null;
    }
    return session;
  }

  function isOwner(session) {
    var s = session || getSession();
    return Boolean(s && s.accountId === 'mas-dias');
  }

  // =========================================================================
  // DETEKSI OFFLINE & PARAMETER ?offline=1
  // =========================================================================
  function isOfflineMode() {
    try {
      var params = new URLSearchParams(global.location.search);
      if (params.get('offline') === '1') {
        return true;
      }
    } catch (e) {
      // Abaikan error URLSearchParams
    }
    return global.navigator && global.navigator.onLine === false;
  }

  function getPreservedOfflineQuery() {
    return isOfflineMode() && global.location.search.indexOf('offline=1') !== -1 ? '?offline=1' : '';
  }

  // =========================================================================
  // HELPER TANGGAL, HITUNG MUNDUR, JAM RAMAI & ATURAN IG DULU
  // =========================================================================
  var HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var HARI_SINGKAT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var BULAN_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  var BULAN_SINGKAT_ID = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];

  function parseYmd(ymd) {
    var parts = (ymd || '').split('-');
    if (parts.length !== 3) return null;
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function formatIndonesianDate(dateObj, shortMonth) {
    var d = dateObj || new Date();
    var dayName = shortMonth ? HARI_SINGKAT_ID[d.getDay()] : HARI_ID[d.getDay()];
    var monthName = shortMonth ? BULAN_SINGKAT_ID[d.getMonth()] : BULAN_ID[d.getMonth()];
    return dayName + ', ' + d.getDate() + ' ' + monthName + ' ' + d.getFullYear();
  }

  function formatYmdShort(ymd) {
    var d = parseYmd(ymd);
    if (!d) return ymd;
    return HARI_ID[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN_SINGKAT_ID[d.getMonth()];
  }

  function formatYmdCompact(ymd) {
    var d = parseYmd(ymd);
    if (!d) return ymd;
    return HARI_SINGKAT_ID[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN_SINGKAT_ID[d.getMonth()];
  }

  /**
   * Hitung mundur menuju 20 Des 2026.
   * Jika sudah melewati 20 Des 2026, kembalikan "Kampanye telah berakhir" (tanpa angka minus).
   */
  function getCampaignCountdownLabel(referenceDate) {
    var now = referenceDate ? new Date(referenceDate) : new Date();
    var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var endMid = parseYmd(CAMPAIGN_END_DATE);
    var diffMs = endMid.getTime() - todayMid.getTime();
    var diffDays = Math.round(diffMs / 86400000);

    if (diffDays < 0) {
      return { ended: true, daysLeft: 0, text: 'Kampanye telah berakhir' };
    }
    if (diffDays === 0) {
      return { ended: false, daysLeft: 0, text: 'Hari terakhir · 20 Des 2026' };
    }
    return {
      ended: false,
      daysLeft: diffDays,
      text: 's.d. 20 Des 2026 · ' + diffDays + ' hari lagi'
    };
  }

  function toMinutes(hhmm) {
    var parts = (hhmm || '').split(':');
    if (parts.length !== 2) return null;
    var h = Number(parts[0]);
    var m = Number(parts[1]);
    if (isNaN(h) || isNaN(m)) return null;
    return h * 60 + m;
  }

  /**
   * Cek apakah rentang waktu produksi beririsan dengan jam ramai kedai (PEAK_HOURS).
   */
  function checkPeakHourConflict(timeStart, timeEnd) {
    var s = toMinutes(timeStart);
    var e = toMinutes(timeEnd || timeStart);
    if (s === null) return null;
    if (e === null || e <= s) e = s + 30;

    for (var i = 0; i < PEAK_HOURS.length; i++) {
      var pStart = toMinutes(PEAK_HOURS[i].start);
      var pEnd = toMinutes(PEAK_HOURS[i].end);
      if (s < pEnd && e > pStart) {
        return PEAK_HOURS[i];
      }
    }
    return null;
  }

  /**
   * Aturan IG lebih dulu baru TikTok:
   * Mengembalikan true jika item TikTok dijadwalkan sebelum jadwal Instagram yang ada.
   */
  function isTikTokBeforeInstagram(schedules, scheduleItem) {
    if (!scheduleItem || scheduleItem.channel !== 'tt') return false;
    var ttDate = scheduleItem.date;
    if (!ttDate) return false;

    if (scheduleItem.parentIgScheduleId) {
      var parentIg = schedules.find(function (item) {
        return item.id === scheduleItem.parentIgScheduleId && item.channel === 'ig';
      });
      if (parentIg) {
        return ttDate < parentIg.date;
      }
    }

    var igSchedules = schedules.filter(function (item) {
      return item.channel === 'ig' && item.date;
    });
    if (igSchedules.length === 0) {
      return true;
    }

    var hasEarlierOrSameIg = igSchedules.some(function (ig) {
      return ig.date <= ttDate;
    });
    return !hasEarlierOrSameIg;
  }

  // =========================================================================
  // TOAST ARIA-LIVE & SHELL NAVIGASI BERSAMA
  // =========================================================================
  function ensureToastContainer() {
    var existing = document.getElementById('djambu-toast-container');
    if (existing) return existing;
    var el = document.createElement('div');
    el.id = 'djambu-toast-container';
    el.className = 'djambu-toast-container';
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    document.body.appendChild(el);
    return el;
  }

  function showToast(message, type) {
    var container = ensureToastContainer();
    var toast = document.createElement('div');
    toast.className = 'djambu-toast' + (type ? ' djambu-toast--' + type : '');
    toast.setAttribute('role', 'status');

    var span = document.createElement('span');
    span.textContent = message;
    toast.appendChild(span);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Tutup pemberitahuan');
    closeBtn.className = 'text-light-muted hover:text-light-on-surface font-label text-label-sm px-1';
    closeBtn.textContent = 'Tutup';
    closeBtn.addEventListener('click', function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    });
    toast.appendChild(closeBtn);

    container.appendChild(toast);
    global.setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 4000);
  }

  /**
   * Memperbaiki seluruh tautan navigasi, tombol Keluar, tanggal topbar,
   * serta banner status offline di layar S1–S4.
   */
  function initSharedShell(activePage) {
    var session = requireAuth();
    if (!session) return null;

    var offlineQuery = getPreservedOfflineQuery();
    var routes = {
      beranda: '../beranda/code.html' + offlineQuery,
      ide: '../ide_draf_konten/code.html' + offlineQuery,
      jadwal: '../jadwal_kampanye/code.html' + offlineQuery,
      evaluasi: '../interaksi_evaluasi/code.html' + offlineQuery
    };

    // Perbaiki semua link navigasi antar halaman (tanpa menimpa tautan berparameter/hash khusus)
    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (href.indexOf('MasukPengurus') !== -1 || href.indexOf('masuk-pengurus') !== -1 || href.indexOf('masuk_pengurus') !== -1) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          logout();
        });
        return;
      }
      if (href.indexOf('?') !== -1 || href.indexOf('#') !== -1) {
        return;
      }
      if (href.indexOf('Beranda') !== -1 || href.indexOf('beranda') !== -1) {
        link.setAttribute('href', routes.beranda);
      } else if (href.indexOf('IdeDrafKonten') !== -1 || href.indexOf('ide-draf-konten') !== -1 || href.indexOf('ide_draf_konten') !== -1) {
        link.setAttribute('href', routes.ide);
      } else if (href.indexOf('JadwalKampanye') !== -1 || href.indexOf('jadwal-kampanye') !== -1 || href.indexOf('jadwal_kampanye') !== -1) {
        link.setAttribute('href', routes.jadwal);
      } else if (href.indexOf('InteraksiEvaluasi') !== -1 || href.indexOf('interaksi-evaluasi') !== -1 || href.indexOf('interaksi_evaluasi') !== -1) {
        link.setAttribute('href', routes.evaluasi);
      }
    });

    // Perbarui tanggal hari ini di header topbar
    var todayLabel = formatIndonesianDate(new Date(), false);
    var headerDate = document.querySelector('header span.hidden.md\\:inline');
    if (headerDate) {
      headerDate.textContent = todayLabel + ' · ' + session.name;
    }

    // Banner offline otomatis berdasarkan navigator.onLine atau ?offline=1
    function syncOfflineBanner() {
      var existing = document.getElementById('djambu-offline-banner');
      var offline = isOfflineMode();
      if (offline) {
        if (!existing) {
          var mainEl = document.querySelector('main');
          if (mainEl && mainEl.parentNode) {
            var banner = document.createElement('div');
            banner.id = 'djambu-offline-banner';
            banner.setAttribute('role', 'status');
            banner.setAttribute('aria-live', 'polite');
            banner.className = 'bg-accent-soft border-b border-outline px-page-margin md:px-gutter-xl py-gutter-sm flex items-center gap-gutter-sm';
            banner.innerHTML =
              '<span class="material-symbols-outlined text-[18px] text-accent shrink-0" aria-hidden="true">cloud_off</span>' +
              '<p class="font-body text-body-sm text-on-accent-soft">Sedang offline. Menampilkan data terakhir di perangkat.</p>';
            mainEl.parentNode.insertBefore(banner, mainEl);
          }
        }
      } else if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }
      global.dispatchEvent(new CustomEvent('djambu:connectivity', { detail: { offline: offline } }));
    }

    syncOfflineBanner();
    global.addEventListener('online', syncOfflineBanner);
    global.addEventListener('offline', syncOfflineBanner);

    // Sinkronkan data terbaru dari database MySQL saat halaman dibuka
    syncFromServer();

    return session;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getRoleOptions() {
    return [
      { value: 'ig-promo', channel: 'ig', label: 'Instagram — Promo (Unggah Pertama)', shortLabel: 'Instagram · Promo' },
      { value: 'ig-info', channel: 'ig', label: 'Instagram — Info Kedai', shortLabel: 'Instagram · Info Kedai' },
      { value: 'ig-kegiatan', channel: 'ig', label: 'Instagram — Kegiatan', shortLabel: 'Instagram · Kegiatan' },
      { value: 'tt-edukasi', channel: 'tt', label: 'TikTok — Edukasi / Resep Kopi', shortLabel: 'TikTok · Edukasi Kopi' },
      { value: 'tt-variasi', channel: 'tt', label: 'TikTok — Variasi Video Promo', shortLabel: 'TikTok · Variasi Video Promo' },
      { value: 'tt-live', channel: 'tt', label: 'TikTok — Live', shortLabel: 'TikTok · Live' }
    ];
  }

  function getRoleMeta(roleValue) {
    var options = getRoleOptions();
    for (var i = 0; i < options.length; i++) {
      if (options[i].value === roleValue) return options[i];
    }
    return options[0];
  }

  // =========================================================================
  // PANEL ASISTEN (S-AI) — TEMPLATE MODULAR & GUARDRAIL PRIVASI / KONFIRMASI
  // Catatan: Fungsi templateReplyProvider di bawah dapat diganti ke fetch() API
  // backend nanti tanpa mengubah UI panel atau alur "Salin ke Draf".
  // =========================================================================
  function isPrivacyViolationRequest(text) {
    var lower = (text || '').toLowerCase();
    // Jika pengguna secara eksplisit meminta TANPA wajah / keramaian, aman
    if (/tanpa\s+wajah|hindari\s+wajah|bebas\s+wajah|tidak\s+menampilkan\s+wajah|tanpa\s+tamu|tanpa\s+keramaian|hindari\s+keramaian/.test(lower)) {
      return false;
    }
    if (/\b(wajah\s+pelanggan|wajah\s+tamu|wajah\s+pengunjung|muka\s+pelanggan|muka\s+tamu|keramaian\s+pelanggan|keramaian\s+tamu|suasana\s+ramai\s+pengunjung)\b/.test(lower)) {
      return true;
    }
    var hasPersonWord = /\b(tamu|pelanggan|pengunjung|pembeli|orang|wajah|muka)\b/.test(lower);
    var hasCaptureWord = /\b(rekam|foto|sorot|video|tampilkan|lihat|ekspresi|senyum|close\s*up|keramaian|ramai|penuh)\b/.test(lower);
    return hasPersonWord && hasCaptureWord;
  }

  function templateReplyProvider(promptText, state, session) {
    var text = (promptText || '').trim();
    var lower = text.toLowerCase();
    var menuState = state && state.campaigns ? state.campaigns.menuDesember : { confirmed: false, items: [] };
    var confirmedItems = (menuState.items || []).filter(function (it) {
      return it && it.name && it.name.trim();
    });

    // 1. Guardrail Wajib: Menolak saran yang menampilkan wajah / keramaian pelanggan
    if (isPrivacyViolationRequest(text)) {
      return {
        isRefusal: true,
        needsOwnerConfirm: false,
        noticeTitle: 'Ditolak demi Privasi Pelanggan',
        noticeBody: 'Asisten tidak menyarankan konten yang menampilkan wajah atau keramaian pelanggan. Sebagai gantinya, berikut sudut pandang aman yang fokus pada suasana meja kayu, seduhan, atau produk kedai.',
        label: 'Alternatif Aman (Tanpa wajah pelanggan)',
        draftTitle: 'Suasana Bar & Meja Kayu Tanpa Wajah Tamu',
        roleValue: 'ig-info',
        channel: 'ig',
        involvesPerson: false,
        campaignTag: 'reguler',
        hook: 'Sudut tenang meja kayu jati dan aroma seduhan pagi di Jl. Mas Suharto No. 16.',
        script: '1. Ambil gambar detail cangkir keramik dan tekstur meja kayu dari sudut dekat (hindari area duduk tamu).\n2. Rekam uap kopi hangat di dekat mesin espresso sebelum jam ramai.\n3. Tutup dengan kartu jam buka kedai.',
        caption: 'Pagi yang tenang di Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Lempuyangan. Sudut meja kayu siap menemani seduhan pertamamu hari ini.',
        productionNote: 'Rekam 08.30–09.30 WIB (sebelum jam ramai, sudut bebas tamu)'
      };
    }

    // 2. Guardrail Wajib: Menu Baru Desember yang belum dikonfirmasi pemilik
    if (/menu\s*baru|menu\s*desember|awal\s*desember|rasa\s*menu|harga\s*menu/.test(lower)) {
      if (!menuState.confirmed || confirmedItems.length === 0) {
        var ownerHint = isOwner(session)
          ? 'Silakan lengkapi nama & harga menu resmi di Editor Draf lalu tandai Terkonfirmasi.'
          : 'Hanya akun Mas Dias yang dapat mengubah status menu Desember menjadi Terkonfirmasi.';
        return {
          isRefusal: false,
          needsOwnerConfirm: true,
          noticeTitle: 'Perlu Konfirmasi Pemilik',
          noticeBody: 'Detail nama, rasa, dan harga 3–4 menu baru Desember belum dikonfirmasi Mas Dias. Asisten tidak mengarang informasi harga maupun rasa. ' + ownerHint,
          label: 'Draf Teaser Aman (Menunggu Konfirmasi Menu)',
          draftTitle: 'Teaser 3–4 Menu Baru Desember',
          roleValue: 'ig-promo',
          channel: 'ig',
          involvesPerson: false,
          campaignTag: 'menu-desember',
          hook: 'Ada racikan baru yang sedang kami siapkan di bar Lempuyangan awal Desember ini.',
          script: '1. Sorot peralatan seduh dan bahan dasar di meja bar (tanpa menyebut harga atau rasa sebelum konfirmasi pemilik).\n2. Tampilkan siluet gelas/cangkir di atas meja kayu.\n3. Tutup dengan teks: "[Isi nama & harga menu setelah dikonfirmasi Mas Dias]".',
          caption: 'Sesuatu yang hangat segera hadir di Kedai Kopi Djambu awal Desember ini. Nantikan pengumuman resmi menu dan harga [Lengkapi setelah konfirmasi Mas Dias] di Instagram kami.',
          productionNote: 'Jadwalkan produksi setelah Mas Dias mengonfirmasi nama & harga menu (08.30–10.00 WIB)'
        };
      }

      var menuSummary = confirmedItems.map(function (it) {
        return it.price ? it.name + ' (' + it.price + ')' : it.name;
      }).join(', ');
      return {
        isRefusal: false,
        needsOwnerConfirm: false,
        noticeTitle: 'Menggunakan Data Menu Terkonfirmasi',
        noticeBody: 'Menu baru Desember sudah dikonfirmasi Mas Dias: ' + menuSummary + '.',
        label: 'Saran Draf Menu Baru Desember',
        draftTitle: 'Peluncuran Menu Baru Desember',
        roleValue: 'ig-promo',
        channel: 'ig',
        involvesPerson: false,
        campaignTag: 'menu-desember',
        hook: 'Menu baru Desember sudah bisa dipesan di Kedai Kopi Djambu hari ini.',
        script: '1. Tampilkan satu per satu sajian menu terkonfirmasi di meja kayu jati.\n2. Tambahkan teks nama dan harga resmi di layar.\n3. Tutup dengan info lokasi Jl. Mas Suharto No. 16, Lempuyangan.',
        caption: 'Resmi hadir di Kedai Kopi Djambu awal Desember: ' + menuSummary + '. Mampir ke Jl. Mas Suharto No. 16, Lempuyangan untuk mencobanya.',
        productionNote: 'Rekam 08.30–09.30 WIB sebelum jam ramai siang'
      };
    }

    // 3. Template Video Ulang Tahun ke-2
    if (/ultah|ulang\s*tahun|ke-2|poster|banner/.test(lower)) {
      return {
        isRefusal: false,
        needsOwnerConfirm: false,
        noticeTitle: '',
        noticeBody: '',
        label: 'Saran Draf Video Ultah ke-2 (Tanpa wajah pelanggan)',
        draftTitle: 'Video Ulang Tahun ke-2 & Mini Bricks',
        roleValue: 'tt-variasi',
        channel: 'tt',
        involvesPerson: false,
        campaignTag: 'ultah-2',
        hook: 'Menuju 2 tahun Kedai Kopi Djambu pada 20 Desember 2026—poster sudah terpasang, ini ajakan videonya.',
        script: '1. Sorot standing banner dan poster Ulang Tahun ke-2 di pintu masuk kedai (tanpa wajah tamu).\n2. Geser kamera ke kotak mini bricks dan cangkir kopi di meja kayu.\n3. Sebutkan puncak acara 20 Des 2026 dan hadiah Rp500.000 bagi penyelesai tercepat.',
        caption: 'Menuju 2 tahun Kedai Kopi Djambu, 20 Des 2026 di Jl. Mas Suharto No. 16. Belanja Rp75.000 gratis mini bricks—yang tercepat merakit raih hadiah Rp500.000.',
        productionNote: 'Rekam 09.00–09.45 WIB (fokus poster, banner, dan meja kayu)'
      };
    }

    // 4. Template Mini Bricks Competition
    if (/bricks|mini\s*bricks|75\.000|500\.000|kompetisi|lomba/.test(lower)) {
      return {
        isRefusal: false,
        needsOwnerConfirm: false,
        noticeTitle: '',
        noticeBody: '',
        label: 'Saran Draf Mini Bricks Competition (Tanpa wajah pelanggan)',
        draftTitle: 'Pengingat Mini Bricks Competition 20 Des',
        roleValue: 'ig-promo',
        channel: 'ig',
        involvesPerson: false,
        campaignTag: 'mini-bricks',
        hook: 'Belanja Rp75.000 di Kopi Djambu bisa bawa pulang mini bricks dan berpeluang raih Rp500.000.',
        script: '1. Tunjukkan kotak mini bricks tersegel di samping cangkir kopi.\n2. Tampilkan cuplikan tangan merakit kepingan mini bricks di meja kayu.\n3. Cantumkan aturan jelas: gabungan minuman & makanan minimal Rp75.000, pengumuman tercepat 20 Des 2026.',
        caption: 'Masih ada waktu ikut Mini Bricks Competition di Kedai Kopi Djambu sampai 20 Des 2026. Belanja Rp75.000 (minuman & makanan bisa digabung) gratis mini bricks, hadiah Rp500.000 untuk penyelesai tercepat.',
        productionNote: 'Rekam 09.00–09.30 WIB (fokus produk & kotak mini bricks)'
      };
    }

    // 5. Template Edukasi / Barista / V60
    if (/v60|seduh|barista|resep|edukasi|kopi/.test(lower)) {
      return {
        isRefusal: false,
        needsOwnerConfirm: false,
        noticeTitle: 'Ingat Izin Barista',
        noticeBody: 'Pastikan izin publikasi barista sudah dicentang di Editor Draf sebelum mengunggah.',
        label: 'Saran Draf Edukasi Barista (Fokus tangan & bar)',
        draftTitle: 'Ritual Seduh Pagi Barista di Bar',
        roleValue: 'tt-edukasi',
        channel: 'tt',
        involvesPerson: true,
        campaignTag: 'reguler',
        hook: '30 detik sebelum jam ramai di bar Kopi Djambu—begini cara kami menyiapkan seduhan pagi.',
        script: '1. Sorot tangan barista membilas filter dan menimbang biji kopi (tanpa wajah pelanggan di latar).\n2. Ambil detail tuangan air panas melingkar dan uap kopi.\n3. Tutup dengan cangkir saji di meja kayu jati.',
        caption: 'Seduhan tenang dari bar Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Lempuyangan. Paling nikmat dinikmati sebelum kota terasa terburu-buru.',
        productionNote: 'Rekam 08.30–09.30 WIB (perlu centang izin barista)'
      };
    }

    // 6. Template Umum Kedai Kopi Djambu
    return {
      isRefusal: false,
      needsOwnerConfirm: false,
      noticeTitle: '',
      noticeBody: '',
      label: 'Saran Draf (Tanpa wajah pelanggan)',
      draftTitle: text.length > 48 ? text.slice(0, 48) + '...' : (text || 'Draf Konten Kedai Kopi Djambu'),
      roleValue: 'ig-info',
      channel: 'ig',
      involvesPerson: false,
      campaignTag: 'reguler',
      hook: 'Sudut tenang di Jl. Mas Suharto No. 16 sebelum jam ramai siang.',
      script: '1. Buka dengan suasana meja kayu dan pencahayaan pagi kedai.\n2. Sorot sajian kopi atau detail mini bricks tanpa wajah tamu.\n3. Tutup dengan ajakan mampir ke Lempuyangan.',
      caption: 'Catatan singkat dari Kedai Kopi Djambu, Jl. Mas Suharto No. 16. Mampir untuk segelas kopi dan suasana tenang, serta ikuti Mini Bricks Competition hingga 20 Des 2026.',
      productionNote: 'Rekam 08.30–10.00 WIB (di luar jam ramai kedai)'
    };
  }

  // =========================================================================
  // KONFIGURASI API ASISTEN (GEMINI API)
  // Catatan Keamanan:
  // - Pada server XAMPP, permintaan dikirim lewat proxy lokal ../api/assistant.php
  //   yang membaca kunci dari environment variable atau api/config.local.php.
  // - Tidak ada kunci API yang ditanam di kode sumber agar aman diunggah ke GitHub.
  // =========================================================================
  var ASSISTANT_API_CONFIG = {
    proxyUrl: '../api/assistant.php',
    model: 'gemini-3.5-flash-lite',
    fallbackModel: 'gemini-flash-latest'
  };

  function buildAssistantSystemInstruction(state, session) {
    var menuState = state && state.campaigns ? state.campaigns.menuDesember : { confirmed: false, items: [] };
    var confirmedItems = (menuState.items || []).filter(function (it) {
      return it && it.name && it.name.trim();
    });
    var menuContext = menuState.confirmed && confirmedItems.length > 0
      ? 'Status Menu Baru Desember: TERKONFIRMASI oleh Mas Dias. Daftar menu resmi: ' +
        confirmedItems.map(function (it) { return it.name + (it.price ? ' (' + it.price + ')' : ''); }).join(', ') + '.'
      : 'Status Menu Baru Desember: BELUM TERKONFIRMASI oleh pemilik (Mas Dias). DILARANG KERAS mengarang nama menu, rasa, atau harga menu baru Desember. Jika ditanya tentang menu baru Desember, wajib set needsOwnerConfirm=true dan beri pengingat konfirmasi Mas Dias.';

    var peakLabels = PEAK_HOURS.map(function (p) { return p.label; }).join(' dan ');
    var activeUser = session ? (session.name + ' (' + session.role + ')') : 'Pengurus';

    return [
      'Kamu adalah Asisten Konten internal untuk Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Lempuyangan, Yogyakarta.',
      'Pengguna aktif saat ini: ' + activeUser + '.',
      'Kepribadian & Gaya Bahasa:',
      '- Bersikaplah ramah, hangat, tulus, dan profesional seperti rekan kerja editorial di kedai kopi independen.',
      '- Gunakan Bahasa Indonesia yang kaya kosa kata, luwes, elegan, hidup, dan tidak kaku seperti brosur maupun template.',
      '- ANTI-TEMPLATE: Hindari frasa klise yang berulang seperti "Halo Kawan Djambu", "Halo Sobat Djambu", "Yuk mampir", atau pola pembuka yang sama terus-menerus. Ganti-ganti sudut pandang cerita (misal: aroma sangrai pertama, detail kayu jati dan keramik, suara tuangan air panas di bar, jeda teduh di Lempuyangan, ritme sore menjelang senja, atau cerita di balik persiapan kedai).',
      '- Jika pengguna meminta variasi, revisi nada (lebih santai, lebih puitis, lebih singkat, atau lebih lugas), atau ide tambahan dari percakapan sebelumnya, ubah total pilihan kata dan strukturnya agar terasa segar.',
      '- DILARANG menggunakan emoji apa pun di pesan, judul, hook, script, maupun caption. Selalu sebut dirimu "Asisten" (jangan sebut AI/bot).',
      'Fakta terkonfirmasi kedai:',
      '- Mini Bricks Competition (20 Nov – 20 Des 2026): belanja minimal Rp75.000 (minuman & makanan bisa digabung) gratis mini bricks; hadiah Rp500.000 untuk penyelesai tercepat; pengumuman 20 Des 2026.',
      '- Promosi Ulang Tahun ke-2 (puncak 20 Des 2026): saat ini baru tersedia poster dan standing banner, masih membutuhkan video.',
      '- Aturan kanal: Instagram diunggah lebih dulu (Info kedai, Kegiatan, Promo), lalu TikTok menyusul (Edukasi/resep, Live, Variasi video).',
      '- Jam ramai kedai (hindari untuk jadwal produksi/rekam): ' + peakLabels + '.',
      menuContext,
      'ATURAN PRIVASI WAJIB: DILARANG menyarankan foto atau video yang menampilkan wajah maupun keramaian pelanggan. Jika pengguna meminta konten wajah/keramaian tamu, set isRefusal=true, sampaikan penolakan dengan ramah dan profesional di assistantMessage dan noticeBody, lalu berikan alternatif sudut aman (meja kayu, cangkir, seduhan kopi, produk, atau tangan barista dengan izin publikasi).',
      'Keluarkan HANYA JSON valid dengan struktur persis berikut:',
      '{',
      '  "isRefusal": boolean,',
      '  "needsOwnerConfirm": boolean,',
      '  "assistantMessage": string (1-2 kalimat sapaan/tanggapan ramah dan profesional kepada ' + (session ? session.name : 'pengurus') + ' yang menjelaskan pendekatan ide ini),',
      '  "noticeTitle": string,',
      '  "noticeBody": string,',
      '  "label": string,',
      '  "draftTitle": string,',
      '  "roleValue": "ig-promo" | "ig-info" | "ig-kegiatan" | "tt-edukasi" | "tt-variasi" | "tt-live",',
      '  "channel": "ig" | "tt",',
      '  "involvesPerson": boolean,',
      '  "campaignTag": "ultah-2" | "mini-bricks" | "menu-desember" | "reguler",',
      '  "hook": string,',
      '  "script": string,',
      '  "caption": string,',
      '  "productionNote": string',
      '}'
    ].join('\n');
  }

  function normalizeApiReply(raw, promptText, state, session) {
    var validRoles = getRoleOptions().map(function (r) { return r.value; });
    var lower = (promptText || '').toLowerCase();
    var rawChannel = String((raw && raw.channel) || '').toLowerCase();
    var roleValue = validRoles.indexOf(raw && raw.roleValue) !== -1 ? raw.roleValue : '';
    if (!roleValue) {
      if (rawChannel === 'tt' || rawChannel.indexOf('tiktok') !== -1 || /tiktok|edukasi|v60|seduh/.test(lower)) {
        roleValue = /edukasi|v60|seduh|barista/.test(lower) ? 'tt-edukasi' : 'tt-variasi';
      } else if (/promo|bricks|ultah|menu/.test(lower)) {
        roleValue = 'ig-promo';
      } else {
        roleValue = 'ig-info';
      }
    }
    var roleMeta = getRoleMeta(roleValue);
    var menuState = state && state.campaigns ? state.campaigns.menuDesember : { confirmed: false };

    var rawTag = String((raw && raw.campaignTag) || '').toLowerCase();
    var campaignTag = 'reguler';
    if (rawTag === 'ultah-2' || /ultah|ulang\s*tahun|2\s*tahun/.test(lower + ' ' + rawTag)) {
      campaignTag = 'ultah-2';
    } else if (rawTag === 'mini-bricks' || /bricks/.test(lower + ' ' + rawTag)) {
      campaignTag = 'mini-bricks';
    } else if (rawTag === 'menu-desember' || /menu\s*baru|menu\s*desember/.test(lower + ' ' + rawTag)) {
      campaignTag = 'menu-desember';
    }

    var rawScript = raw && raw.script;
    var scriptText = Array.isArray(rawScript)
      ? rawScript.join('\n')
      : (rawScript ? String(rawScript) : '');

    var reply = {
      isRefusal: Boolean(raw && raw.isRefusal),
      needsOwnerConfirm: Boolean(raw && raw.needsOwnerConfirm),
      assistantMessage: (raw && raw.assistantMessage) ? String(raw.assistantMessage) : '',
      noticeTitle: (raw && raw.noticeTitle) ? String(raw.noticeTitle) : '',
      noticeBody: (raw && raw.noticeBody) ? String(raw.noticeBody) : '',
      label: (raw && raw.label) ? String(raw.label) : 'Saran Draf Asisten (Tanpa wajah pelanggan)',
      draftTitle: (raw && raw.draftTitle) ? String(raw.draftTitle) : 'Draf Konten Kedai Kopi Djambu',
      roleValue: roleValue,
      channel: roleMeta.channel,
      involvesPerson: Boolean(raw && raw.involvesPerson),
      campaignTag: campaignTag,
      hook: (raw && raw.hook) ? String(raw.hook) : '',
      script: scriptText,
      caption: (raw && raw.caption) ? String(raw.caption) : '',
      productionNote: (raw && raw.productionNote) ? String(raw.productionNote) : 'Rekam 08.30–10.00 WIB (di luar jam ramai kedai)'
    };

    // Guardrail lapis kedua: pastikan pengingat konfirmasi muncul bila menu Desember belum dikonfirmasi
    if (!menuState.confirmed && /menu\s*baru|menu\s*desember|awal\s*desember|harga\s*menu|rasa\s*menu/.test(lower)) {
      reply.needsOwnerConfirm = true;
      if (!reply.noticeTitle) reply.noticeTitle = 'Perlu Konfirmasi Pemilik';
      if (!reply.noticeBody) {
        reply.noticeBody = isOwner(session)
          ? 'Detail nama dan harga 3–4 menu baru Desember belum dikonfirmasi. Lengkapi di Editor Draf sebelum dipublikasikan.'
          : 'Detail menu baru Desember menunggu konfirmasi Mas Dias. Hanya akun Mas Dias yang dapat menandai Terkonfirmasi.';
      }
    }

    return reply;
  }

  function callDirectGeminiBrowser(promptText, systemInstruction, history) {
    var model = ASSISTANT_API_CONFIG.model;
    var fallbackModel = ASSISTANT_API_CONFIG.fallbackModel || 'gemini-flash-latest';
    var key = '';
    try {
      key = global.localStorage.getItem('djambu_gemini_api_key') || '';
    } catch (e) {
      key = '';
    }
    if (!key) {
      return Promise.reject(new Error('no-browser-api-key'));
    }
    var contents = [];
    if (Array.isArray(history)) {
      history.forEach(function (turn) {
        if (turn && turn.text) {
          contents.push({
            role: turn.role === 'model' ? 'model' : 'user',
            parts: [{ text: String(turn.text) }]
          });
        }
      });
    }
    contents.push({ role: 'user', parts: [{ text: promptText }] });

    var body = JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: contents,
      generationConfig: { temperature: 0.85, topP: 0.95, responseMimeType: 'application/json' }
    });

    var endpoints = [
      'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent',
      'https://generativelanguage.googleapis.com/v1beta/models/' + fallbackModel + ':generateContent'
    ];

    function tryEndpoint(idx) {
      if (idx >= endpoints.length) {
        return Promise.reject(new Error('Semua endpoint API gagal dihubungi.'));
      }
      return fetch(endpoints[idx], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key
        },
        body: body
      }).then(function (res) {
        if (!res.ok) return tryEndpoint(idx + 1);
        return res.json().then(function (data) {
          var text = data && data.candidates && data.candidates[0] && data.candidates[0].content &&
            data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
          if (!text) return tryEndpoint(idx + 1);
          var clean = String(text).replace(/^```(?:json)?\s*|\s*```$/i, '').trim();
          return JSON.parse(clean);
        });
      }).catch(function () {
        return tryEndpoint(idx + 1);
      });
    }

    return tryEndpoint(0);
  }

  // Provider aktif: prioritas proxy PHP lokal (XAMPP) -> fetch langsung -> fallback template aman
  var activeReplyProvider = function (promptText, state, session, history) {
    // Pre-guardrail deterministik untuk permintaan wajah/keramaian pelanggan
    if (isPrivacyViolationRequest(promptText)) {
      var refusal = templateReplyProvider(promptText, state, session);
      refusal.assistantMessage = 'Dengan senang hati saya bantu carikan sudut pengambilan gambar yang tetap nyaman dan menjaga privasi tamu kita.';
      return Promise.resolve(refusal);
    }

    var systemInstruction = buildAssistantSystemInstruction(state, session);

    function callViaProxy() {
      if (global.location && global.location.protocol === 'file:') {
        return Promise.reject(new Error('file-protocol'));
      }
      return fetch(ASSISTANT_API_CONFIG.proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          systemInstruction: systemInstruction,
          history: Array.isArray(history) ? history : []
        })
      }).then(function (res) {
        var ct = res.headers.get('content-type') || '';
        if (ct.indexOf('application/json') === -1) {
          throw new Error('non-json-proxy');
        }
        return res.json().then(function (data) {
          if (!res.ok || !data || !data.ok || !data.reply) {
            throw new Error((data && data.error) || 'proxy-api-error');
          }
          return data.reply;
        });
      });
    }

    return callViaProxy()
      .catch(function () {
        // Jika proxy PHP tidak aktif atau gagal (misal server statis / cURL lokal), coba panggilan langsung
        return callDirectGeminiBrowser(promptText, systemInstruction, history);
      })
      .then(function (rawReply) {
        return normalizeApiReply(rawReply, promptText, state, session);
      })
      .catch(function () {
        // Fallback aman ke template lokal bila API diblokir CORS, offline sementara, atau gagal
        var fallback = templateReplyProvider(promptText, state, session);
        if (!fallback.noticeTitle) {
          fallback.noticeTitle = 'Mode Cadangan Lokal';
          fallback.noticeBody = 'API Asisten sedang tidak dapat dijangkau; menampilkan saran template lokal Kedai Kopi Djambu.';
        }
        return fallback;
      });
  };

  function setAssistantProvider(fn) {
    if (typeof fn === 'function') {
      activeReplyProvider = fn;
    }
  }

  function buildAssistantMarkup() {
    return (
      '<div id="assistant-backdrop" class="hidden fixed inset-0 z-40 bg-light-on-surface/20" aria-hidden="true"></div>' +
      '<aside id="assistant-panel" role="dialog" aria-modal="true" aria-label="Asisten Konten" class="hidden fixed inset-x-0 bottom-0 md:inset-y-0 md:left-auto md:right-0 md:w-[380px] z-50 bg-light-surface-card border-t md:border-t-0 md:border-l border-outline rounded-t-md md:rounded-none flex-col max-h-[82vh] md:max-h-none djambu-sheet-surface">' +
      '  <div id="assistant-drag-handle" class="md:hidden w-10 h-1 rounded-full bg-outline mx-auto mt-gutter-sm shrink-0" aria-hidden="true"></div>' +
      '  <header class="px-gutter-lg py-gutter-md border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">' +
      '    <div class="flex flex-col">' +
      '      <h2 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-on-surface">Asisten</h2>' +
      '      <p data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-subtle">Bantu ide, script, dan caption. Tetap cek sebelum unggah.</p>' +
      '    </div>' +
      '    <button id="close-assistant-btn" type="button" aria-label="Tutup Asisten" class="inline-flex items-center justify-center w-[44px] h-[44px] rounded border border-outline text-light-on-surface hover:bg-light-surface-subtle shrink-0">' +
      '      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>' +
      '    </button>' +
      '  </header>' +
      '  <div class="px-gutter-lg py-gutter-sm bg-accent-soft border-b border-outline shrink-0">' +
      '    <p data-design-text-token="label-sm" class="font-label text-label-sm text-on-accent-soft">Batasan aktif: Tanpa wajah pelanggan · Hanya info terkonfirmasi kedai</p>' +
      '  </div>' +
      '  <div id="assistant-offline-notice" class="hidden px-gutter-lg py-gutter-sm bg-light-surface-subtle border-b border-outline text-body-sm font-body text-light-on-surface-subtle shrink-0">' +
      '    Asisten butuh koneksi internet. Gunakan editor manual di sebelah.' +
      '  </div>' +
      '  <div id="assistant-messages" class="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md" aria-live="polite"></div>' +
      '  <form id="assistant-form" class="p-gutter-md border-t border-outline bg-light-surface-card flex items-center gap-gutter-sm shrink-0">' +
      '    <input id="assistant-input" type="text" placeholder="Tanya ide, hook, atau script..." aria-label="Ketik pertanyaan untuk Asisten" class="flex-1 min-h-[44px] px-gutter-md py-gutter-xs rounded bg-light-surface border border-outline text-body-md text-light-on-surface placeholder:text-light-muted focus:border-primary focus:ring-1 focus:ring-primary">' +
      '    <button id="assistant-send-btn" type="submit" class="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg disabled:opacity-50 disabled:cursor-not-allowed">Kirim</button>' +
      '  </form>' +
      '</aside>'
    );
  }

  function initAssistantPanel(options) {
    var opts = options || {};
    var session = getSession();
    var openBtn = document.getElementById('open-assistant-btn');

    // Ganti tautan Buka Asisten bila masih berupa <a> menjadi button pemicu panel
    if (openBtn && openBtn.tagName === 'A') {
      var replacement = document.createElement('button');
      replacement.id = 'open-assistant-btn';
      replacement.type = 'button';
      replacement.className = openBtn.className;
      replacement.innerHTML = openBtn.innerHTML;
      openBtn.parentNode.replaceChild(replacement, openBtn);
      openBtn = replacement;
    }

    // Pastikan panel tunggal dirender dengan struktur standar S-AI
    var oldBackdrop = document.getElementById('assistant-backdrop');
    var oldPanel = document.getElementById('assistant-panel');
    if (oldBackdrop && oldBackdrop.parentNode) oldBackdrop.parentNode.removeChild(oldBackdrop);
    if (oldPanel && oldPanel.parentNode) oldPanel.parentNode.removeChild(oldPanel);

    var wrapper = document.createElement('div');
    wrapper.innerHTML = buildAssistantMarkup();
    while (wrapper.firstChild) {
      document.body.appendChild(wrapper.firstChild);
    }

    var panel = document.getElementById('assistant-panel');
    var backdrop = document.getElementById('assistant-backdrop');
    var closeBtn = document.getElementById('close-assistant-btn');
    var dragHandle = document.getElementById('assistant-drag-handle');
    var messages = document.getElementById('assistant-messages');
    var form = document.getElementById('assistant-form');
    var input = document.getElementById('assistant-input');
    var sendBtn = document.getElementById('assistant-send-btn');
    var offlineNotice = document.getElementById('assistant-offline-notice');

    var lastTrigger = openBtn;
    var conversationHistory = [];

    function getFocusableElements() {
      return Array.prototype.slice.call(
        panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return el.offsetParent !== null;
      });
    }

    function renderInitialGreeting() {
      var userName = session ? session.name : 'Pengurus';
      messages.innerHTML = '';
      var box = document.createElement('div');
      box.className = 'bg-light-surface-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm';
      box.innerHTML =
        '<p class="font-body text-body-sm text-light-on-surface">Halo ' + escapeHtml(userName) + '. Mau buat draf apa hari ini? Pilih topik cepat di bawah atau ketik kebutuhanmu.</p>' +
        '<div class="flex flex-wrap gap-gutter-xs">' +
        '  <button type="button" class="quick-prompt min-h-[36px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-card border border-outline text-label-sm font-label text-light-on-surface hover:bg-light-surface">Video Ultah ke-2 tanpa wajah tamu</button>' +
        '  <button type="button" class="quick-prompt min-h-[36px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-card border border-outline text-label-sm font-label text-light-on-surface hover:bg-light-surface">Caption pengingat Mini Bricks</button>' +
        '  <button type="button" class="quick-prompt min-h-[36px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-card border border-outline text-label-sm font-label text-light-on-surface hover:bg-light-surface">Script 30 detik menu baru Desember</button>' +
        '</div>';
      messages.appendChild(box);
      box.querySelectorAll('.quick-prompt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (isOfflineMode()) return;
          submitPrompt(btn.textContent.trim());
        });
      });
    }

    function syncAssistantOfflineState() {
      var offline = isOfflineMode();
      input.disabled = offline;
      sendBtn.disabled = offline;
      panel.querySelectorAll('.quick-prompt').forEach(function (btn) {
        btn.disabled = offline;
        btn.classList.toggle('opacity-50', offline);
        btn.classList.toggle('cursor-not-allowed', offline);
      });
      offlineNotice.classList.toggle('hidden', !offline);
    }

    function openPanel(triggerEl, initialPrompt) {
      lastTrigger = triggerEl || openBtn || document.activeElement;
      panel.classList.remove('hidden');
      panel.classList.add('flex');
      backdrop.classList.remove('hidden');
      syncAssistantOfflineState();
      closeBtn.focus();
      if (initialPrompt && !isOfflineMode()) {
        submitPrompt(initialPrompt);
      }
    }

    function closePanel() {
      panel.classList.add('hidden');
      panel.classList.remove('flex');
      backdrop.classList.add('hidden');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function handleCopyToDraft(reply) {
      if (typeof opts.onCopyToDraft === 'function') {
        opts.onCopyToDraft(reply);
        closePanel();
        showToast('Saran disalin ke editor. Silakan sunting manual.');
        return;
      }

      // Dari S1, S2, S3, S4: buat draf baru di localStorage lalu buka S2-A
      var currentState = loadState();
      var roleMeta = getRoleMeta(reply.roleValue || 'ig-info');
      var newId = 'draft-' + Date.now();
      var newDraft = {
        id: newId,
        title: reply.draftTitle || 'Draf dari Asisten',
        channel: roleMeta.channel,
        roleValue: roleMeta.value,
        roleLabel: roleMeta.shortLabel,
        status: 'draf',
        hook: reply.hook || '',
        script: reply.script || '',
        caption: reply.caption || '',
        productionNote: reply.productionNote || 'Rekam di luar jam ramai kedai',
        privacyChecked: !reply.involvesPerson,
        involvesPerson: Boolean(reply.involvesPerson),
        campaignTag: reply.campaignTag || 'reguler',
        updatedAt: new Date().toISOString()
      };
      currentState.drafts.unshift(newDraft);
      var query = '?id=' + encodeURIComponent(newId) + '&from=assistant' + (isOfflineMode() && global.location.search.indexOf('offline=1') !== -1 ? '&offline=1' : '');
      saveStateAsync(currentState).finally(function () {
        global.location.href = '../editor_draf_konten/code.html' + query;
      });
    }

    function renderAssistantReply(reply) {
      if (reply.assistantMessage) {
        var introEl = document.createElement('div');
        introEl.className = 'bg-light-surface-subtle border border-outline rounded-md px-gutter-md py-gutter-sm text-body-sm font-body text-light-on-surface';
        introEl.textContent = reply.assistantMessage;
        messages.appendChild(introEl);
      }

      var card = document.createElement('div');
      card.className = 'bg-light-surface border border-outline rounded-md p-gutter-md flex flex-col gap-gutter-sm';

      var showAlertNotice = Boolean(
        reply.noticeTitle &&
        reply.noticeBody &&
        (reply.isRefusal || reply.needsOwnerConfirm || reply.involvesPerson || reply.noticeTitle === 'Mode Cadangan Lokal')
      );
      if (showAlertNotice) {
        var notice = document.createElement('div');
        notice.className = 'rounded bg-accent-soft border border-outline px-gutter-sm py-gutter-xs text-body-sm font-body text-on-accent-soft';
        notice.innerHTML = '<strong>' + escapeHtml(reply.noticeTitle) + ':</strong> ' + escapeHtml(reply.noticeBody);
        card.appendChild(notice);
      }

      var labelEl = document.createElement('p');
      labelEl.className = 'font-label text-label-sm text-light-on-surface-subtle';
      labelEl.textContent = reply.label || 'Saran Draf (Tanpa wajah pelanggan)';
      card.appendChild(labelEl);

      var bodyEl = document.createElement('div');
      bodyEl.className = 'font-body text-body-sm text-light-on-surface flex flex-col gap-gutter-xs';
      bodyEl.innerHTML =
        '<p><strong>Hook:</strong> ' + escapeHtml(reply.hook) + '</p>' +
        '<p class="whitespace-pre-line"><strong>Script:</strong>\n' + escapeHtml(reply.script) + '</p>' +
        '<p><strong>Caption:</strong> ' + escapeHtml(reply.caption) + '</p>' +
        (reply.productionNote ? '<p class="text-light-on-surface-subtle"><strong>Waktu produksi:</strong> ' + escapeHtml(reply.productionNote) + '</p>' : '');
      card.appendChild(bodyEl);

      var actions = document.createElement('div');
      actions.className = 'flex flex-wrap items-center gap-gutter-xs pt-gutter-xs';

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'inline-flex items-center justify-center min-h-[36px] px-gutter-md rounded bg-primary text-on-primary hover:bg-primary-hover text-label-sm font-label';
      copyBtn.textContent = 'Salin ke Draf';
      copyBtn.addEventListener('click', function () {
        handleCopyToDraft(reply);
      });
      actions.appendChild(copyBtn);

      var variantBtn = document.createElement('button');
      variantBtn.type = 'button';
      variantBtn.className = 'inline-flex items-center justify-center min-h-[36px] px-gutter-md rounded bg-light-surface-card border border-outline text-primary hover:bg-light-surface-subtle text-label-sm font-label';
      variantBtn.textContent = 'Variasi Lain';
      variantBtn.addEventListener('click', function () {
        if (isOfflineMode()) return;
        submitPrompt('Buatkan variasi lain dengan pilihan kata dan sudut cerita yang berbeda dari saran barusan.');
      });
      actions.appendChild(variantBtn);

      var manualBtn = document.createElement('button');
      manualBtn.type = 'button';
      manualBtn.className = 'inline-flex items-center justify-center min-h-[36px] px-gutter-md rounded bg-light-surface-card border border-outline text-light-on-surface hover:bg-light-surface-subtle text-label-sm font-label';
      manualBtn.textContent = 'Edit Sendiri';
      manualBtn.addEventListener('click', function () {
        if (typeof opts.onCopyToDraft === 'function') {
          closePanel();
        } else {
          global.location.href = '../editor_draf_konten/code.html?mode=new' + (isOfflineMode() && global.location.search.indexOf('offline=1') !== -1 ? '&offline=1' : '');
        }
      });
      actions.appendChild(manualBtn);

      card.appendChild(actions);
      messages.appendChild(card);
      messages.scrollTop = messages.scrollHeight;
    }

    function submitPrompt(userText) {
      if (isOfflineMode()) {
        syncAssistantOfflineState();
        return;
      }

      var userBubble = document.createElement('div');
      userBubble.className = 'self-end max-w-[85%] bg-primary text-on-primary rounded-md px-gutter-md py-gutter-sm text-body-sm font-body';
      userBubble.textContent = userText;
      messages.appendChild(userBubble);

      var loadingEl = document.createElement('div');
      loadingEl.className = 'bg-light-surface-subtle border border-outline rounded-md px-gutter-md py-gutter-sm text-body-sm font-body text-light-on-surface-subtle';
      loadingEl.textContent = 'Asisten sedang menyusun draf...';
      messages.appendChild(loadingEl);
      messages.scrollTop = messages.scrollHeight;

      var currentState = loadState();
      var recentHistory = conversationHistory.slice(-6);
      Promise.resolve(activeReplyProvider(userText, currentState, session, recentHistory))
        .then(function (reply) {
          if (loadingEl.parentNode) loadingEl.parentNode.removeChild(loadingEl);
          conversationHistory.push({ role: 'user', text: userText });
          conversationHistory.push({
            role: 'model',
            text: JSON.stringify({
              assistantMessage: reply.assistantMessage || '',
              hook: reply.hook || '',
              caption: reply.caption || ''
            })
          });
          renderAssistantReply(reply);
        })
        .catch(function () {
          if (loadingEl.parentNode) loadingEl.parentNode.removeChild(loadingEl);
          var errEl = document.createElement('div');
          errEl.className = 'bg-accent-soft border border-error rounded-md px-gutter-md py-gutter-sm text-body-sm font-body text-error';
          errEl.textContent = 'Asisten sedang sibuk. Anda tetap bisa menulis draf manual.';
          messages.appendChild(errEl);
          messages.scrollTop = messages.scrollHeight;
        });
    }

    renderInitialGreeting();
    syncAssistantOfflineState();

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        openPanel(openBtn);
      });
    }
    closeBtn.addEventListener('click', closePanel);
    backdrop.addEventListener('click', closePanel);

    // Focus trap & tombol Esc saat panel Asisten terbuka
    document.addEventListener('keydown', function (e) {
      if (panel.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closePanel();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getFocusableElements();
        if (focusables.length === 0) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !panel.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !panel.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Tutup bottom sheet dengan usap ke bawah di mobile
    if (dragHandle) {
      var startY = null;
      dragHandle.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches[0]) startY = e.touches[0].clientY;
      }, { passive: true });
      dragHandle.addEventListener('touchend', function (e) {
        if (startY !== null && e.changedTouches && e.changedTouches[0]) {
          if (e.changedTouches[0].clientY - startY > 48) {
            closePanel();
          }
        }
        startY = null;
      }, { passive: true });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value.trim();
      if (!val) return;
      input.value = '';
      submitPrompt(val);
    });

    global.addEventListener('djambu:connectivity', syncAssistantOfflineState);

    return {
      open: openPanel,
      close: closePanel
    };
  }

  global.DjambuAssistant = {
    setReplyProvider: setAssistantProvider,
    generateReply: templateReplyProvider,
    isPrivacyViolationRequest: isPrivacyViolationRequest
  };

  global.DjambuApp = {
    PEAK_HOURS: PEAK_HOURS,
    CAMPAIGN_END_DATE: CAMPAIGN_END_DATE,
    DEMO_ACCOUNTS: DEMO_ACCOUNTS,
    loadState: loadState,
    saveState: saveState,
    saveStateAsync: saveStateAsync,
    syncFromServer: syncFromServer,
    getSession: getSession,
    login: login,
    loginAsync: loginAsync,
    logout: logout,
    requireAuth: requireAuth,
    isOwner: isOwner,
    isOfflineMode: isOfflineMode,
    getPreservedOfflineQuery: getPreservedOfflineQuery,
    formatIndonesianDate: formatIndonesianDate,
    formatYmdShort: formatYmdShort,
    formatYmdCompact: formatYmdCompact,
    getCampaignCountdownLabel: getCampaignCountdownLabel,
    checkPeakHourConflict: checkPeakHourConflict,
    isTikTokBeforeInstagram: isTikTokBeforeInstagram,
    showToast: showToast,
    initSharedShell: initSharedShell,
    initAssistantPanel: initAssistantPanel,
    escapeHtml: escapeHtml,
    getRoleOptions: getRoleOptions,
    getRoleMeta: getRoleMeta
  };
})(window);
