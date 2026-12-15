/**
 * Expense Stash
 * A Telegram bot that logs every payment notification into Google Sheets.
 *
 * Flow:
 *   phone notification / bank email / "/add" command
 *     -> this Apps Script web app
 *     -> Telegram card with category buttons
 *     -> you tap a category
 *     -> row lands in this month's tab of the spreadsheet
 *
 * Everything runs inside your own Google account. No server, no database,
 * no cost. Paste this whole file into Extensions > Apps Script of the
 * spreadsheet, then follow README.md.
 */

// ============================================================================
// 1. Settings you can change
// ============================================================================

/** Default categories. Edit them later in the "Aturan Kategori" tab. */
var DEFAULT_CATEGORIES = [
  // [name, emoji, monthly budget in Rupiah ('' = no budget)]
  ['Hangouts', '🍻', 1500000],
  ['Wants', '🎁', 1000000],
  ['Need', '🍚', 3300000],
  ['Monthly Bills', '💳', ''],
  ['Wellness', '🏋️', 1000000],
];

var SHEET_RULES = 'Aturan Kategori';
var SHEET_STATS = 'Statistik';
var SHEET_LOG = '_bot';

/** Same amount within this many minutes from phone + email = one transaction. */
var DEFAULT_MERGE_WINDOW_MIN = 30;

/** Words that mean money came IN. Those notifications are ignored. */
var INCOMING_WORDS = /(you received|received from|kamu menerima|anda menerima|menerima transfer|dana masuk|uang masuk|saldo masuk|transfer masuk|incoming transfer|cashback)/i;

/** OTP messages often quote an amount. Always ignored. */
var OTP_WORDS = /(\botp\b|kode verifikasi|verification code|jangan berikan|do not share)/i;

/** Ads mention Rupiah too. Ignored unless the text also says a payment happened. */
var PROMO_WORDS = /(promo|diskon|discount|voucher|kupon|coupon|gratis ongkir|flash sale|hemat hingga|potongan)/i;
var PAID_WORDS = /(berhasil|sukses|you spent|you paid|paid|pembayaran|kamu bayar|telah membayar|transfer ke|debit|terdebet)/i;

function isNotPayment_(text) {
  return INCOMING_WORDS.test(text) || OTP_WORDS.test(text) || (PROMO_WORDS.test(text) && !PAID_WORDS.test(text));
}

/** Your time zone. Override with the TIMEZONE script property. */
var DEFAULT_TIMEZONE = 'Asia/Jakarta';

// ============================================================================
// 2. Text (Bahasa Indonesia by default, set script property LANG=en for English)
// ============================================================================

var STRINGS = {
  id: {
    pick: 'Pilih kategori:',
    skipped: 'Di-skip',
    skipBtn: 'Skip',
    detailBtn: 'Lihat detail',
    srcPhone: 'Notifikasi HP',
    srcManual: 'Manual',
    srcEmail: 'Email',
    dailyTitle: 'Laporan Harian',
    total: 'Total pengeluaran',
    tx: 'transaksi',
    budgetTitle: function (m) { return 'Sisa budget ' + m; },
    daysLeft: function (n) { return '(' + n + ' hari lagi)'; },
    over: 'lewat',
    left: 'sisa',
    of: 'dari',
    noSpend: 'Belum ada pengeluaran yang dicatat.',
    detailTitle: 'Detail',
    monthTitle: 'Ringkasan',
    alreadyDone: 'Sudah dicatat',
    saved: function (c) { return 'Tercatat: ' + c; },
    skippedToast: 'Di-skip',
    notFound: 'Transaksi tidak ditemukan.',
    notOwner: 'Bot ini sudah terhubung ke akun lain.',
    welcome: 'Halo! Bot pencatat pengeluaran kamu sudah aktif.\n\n' +
      'Setiap notifikasi pembayaran akan muncul di sini. Tinggal pilih kategorinya.\n\n' +
      '• Balas (reply) kartu transaksi untuk ganti namanya\n' +
      '• /add 25000 nasi goreng untuk catat manual\n' +
      '• /laporan untuk laporan hari ini\n' +
      '• /bulan untuk ringkasan bulan ini',
    help: 'Perintah:\n' +
      '/add 25000 nasi goreng  catat manual (bisa 25rb, 1,5jt)\n' +
      '/laporan  laporan hari ini\n' +
      '/bulan  ringkasan bulan ini\n' +
      '/android  panduan pasang di Android\n\n' +
      'Balas (reply) kartu transaksi dengan teks untuk ganti namanya.',
    addUsage: 'Format: /add 25000 nasi goreng',
    renamed: '✏️',
    cmdAdd: 'Catat pengeluaran manual',
    cmdReport: 'Laporan hari ini',
    cmdMonth: 'Ringkasan bulan ini',
    cmdHelp: 'Bantuan',
    cmdAndroid: 'Panduan pasang di Android',
    menuSetup: '1. Pasang bot',
    menuConnect: '2. Hubungkan ke Telegram',
    menuTest: 'Kirim transaksi tes',
    menuAndroid: 'Kirim panduan Android ke Telegram',
    menuLang: 'Ganti bahasa (Indonesia / English)',
    langNow: 'Bahasa: Indonesia. Muat ulang halaman untuk melihat menu baru.',
    setupTitle: 'Langkah 1 dari 2',
    setupAsk: 'Tempel token bot dari @BotFather (contoh 123456789:AAH...):',
    setupBadToken: 'Token tidak dikenali Telegram. Cek lagi di @BotFather, salin semuanya, lalu coba lagi.',
    setupDone: function (u) {
      return 'Bot @' + u + ' tersambung dan semua tab sudah dibuat.\n\n' +
        'Sekarang buka tab Apps Script:\n' +
        'Deploy > New deployment > ikon ⚙ > Web app\n' +
        '• Execute as: Me\n• Who has access: Anyone\n' +
        'Klik Deploy, salin Web app URL, lalu kembali ke sini: menu 🤖 Expense Bot > 2.';
    },
    needSetup: 'Jalankan dulu menu 🤖 Expense Bot > 1.',
    connectTitle: 'Langkah 2 dari 2',
    connectAsk: 'Tempel Web app URL (berakhiran /exec):',
    connectGuess: 'Atau biarkan kosong untuk memakai:',
    connectBadUrl: 'Itu bukan Web app URL. Bentuknya https://script.google.com/macros/s/.../exec',
    connectDone: function (u) {
      return 'Beres! Buka t.me/' + u + ' di HP lalu kirim /start.\n\n' +
        'Bot akan mengirim panduan Android lengkap dengan link pribadimu.';
    },
    androidGuide: function (url) {
      return '📱 <b>Pasang di Android</b> (5 menit, sekali saja)\n\n' +
        '1. Install <b>MacroDroid</b> dari Play Store.\n\n' +
        '2. Tap <b>Add Macro</b>.\n' +
        '<b>Trigger</b>: Notifications > <b>Notification Received</b> > Select Application(s) > centang aplikasi bank dan e-wallet kamu (myBCA, GoPay, DANA, ShopeePay, OVO...) > Any content.\n\n' +
        '3. <b>Action</b>: Connectivity > <b>HTTP Request</b>\n' +
        '• Method: <b>POST</b>\n' +
        '• URL (tap untuk salin):\n<code>' + esc_(url) + '</code>\n' +
        '• Body / Content: tipe <b>text/plain</b>, lalu tap tombol magic text dan pilih <b>Notification text</b>.\n\n' +
        '4. Simpan macro. Izinkan <b>Notification access</b> saat diminta.\n\n' +
        '5. Settings HP > Apps > MacroDroid > Battery > <b>Unrestricted</b> (atau "No restrictions"). Tanpa ini, HP bisa mematikan MacroDroid diam-diam.\n\n' +
        'Tes: bayar apa saja, atau di MacroDroid tekan lama macro-nya > Test macro. Kartu 🟡 akan muncul di sini.\n\n' +
        '🔒 Link di atas seperti password. Jangan dibagikan.';
    },
    days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
    months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
      'Agustus', 'September', 'Oktober', 'November', 'Desember'],
    hDate: 'Tanggal', hDesc: 'Keterangan', hSource: 'Sumber',
    hTotal: 'TOTAL', hGrand: 'TOTAL SEMUA', hExpenses: 'EXPENSES',
    hBudget: 'Budget', hLeft: 'Sisa', hMonth: 'Bulan', hCategory: 'Kategori',
    hEmoji: 'Emoji', hMonthlyBudget: 'Budget Bulanan',
  },
  en: {
    pick: 'Pick a category:',
    skipped: 'Skipped',
    skipBtn: 'Skip',
    detailBtn: 'See details',
    srcPhone: 'Phone notification',
    srcManual: 'Manual',
    srcEmail: 'Email',
    dailyTitle: 'Daily Report',
    total: 'Total spent',
    tx: 'transactions',
    budgetTitle: function (m) { return 'Budget left for ' + m; },
    daysLeft: function (n) { return '(' + n + ' days to go)'; },
    over: 'over by',
    left: 'left',
    of: 'of',
    noSpend: 'No spending logged yet.',
    detailTitle: 'Details',
    monthTitle: 'Summary',
    alreadyDone: 'Already logged',
    saved: function (c) { return 'Logged: ' + c; },
    skippedToast: 'Skipped',
    notFound: 'Transaction not found.',
    notOwner: 'This bot is already linked to another account.',
    welcome: 'Hi! Your expense bot is live.\n\n' +
      'Every payment notification shows up here. Just tap a category.\n\n' +
      '• Reply to a card to rename it\n' +
      '• /add 25000 fried rice to log by hand\n' +
      '• /laporan for today\'s report\n' +
      '• /bulan for this month',
    help: 'Commands:\n' +
      '/add 25000 fried rice  log by hand (25k and 1.5jt work too)\n' +
      '/laporan  today\'s report\n' +
      '/bulan  this month\'s summary\n' +
      '/android  Android setup guide\n\n' +
      'Reply to a card with text to rename it.',
    addUsage: 'Format: /add 25000 fried rice',
    renamed: '✏️',
    cmdAdd: 'Log an expense by hand',
    cmdReport: 'Today\'s report',
    cmdMonth: 'This month\'s summary',
    cmdHelp: 'Help',
    cmdAndroid: 'Android setup guide',
    menuSetup: '1. Set up bot',
    menuConnect: '2. Connect to Telegram',
    menuTest: 'Send a test transaction',
    menuAndroid: 'Send Android guide to Telegram',
    menuLang: 'Switch language (Indonesia / English)',
    langNow: 'Language: English. Reload the page to see the new menu.',
    setupTitle: 'Step 1 of 2',
    setupAsk: 'Paste the bot token from @BotFather (looks like 123456789:AAH...):',
    setupBadToken: 'Telegram doesn\'t recognise that token. Copy all of it again from @BotFather and retry.',
    setupDone: function (u) {
      return 'Bot @' + u + ' is linked and every tab is built.\n\n' +
        'Now open the Apps Script tab:\n' +
        'Deploy > New deployment > ⚙ icon > Web app\n' +
        '• Execute as: Me\n• Who has access: Anyone\n' +
        'Click Deploy, copy the Web app URL, come back here: 🤖 Expense Bot menu > 2.';
    },
    needSetup: 'Run 🤖 Expense Bot menu > 1 first.',
    connectTitle: 'Step 2 of 2',
    connectAsk: 'Paste the Web app URL (ends in /exec):',
    connectGuess: 'Or leave it empty to use:',
    connectBadUrl: 'That\'s not a Web app URL. It looks like https://script.google.com/macros/s/.../exec',
    connectDone: function (u) {
      return 'Done! Open t.me/' + u + ' on your phone and send /start.\n\n' +
        'The bot replies with the Android guide, your private link already filled in.';
    },
    androidGuide: function (url) {
      return '📱 <b>Android setup</b> (5 minutes, once)\n\n' +
        '1. Install <b>MacroDroid</b> from the Play Store.\n\n' +
        '2. Tap <b>Add Macro</b>.\n' +
        '<b>Trigger</b>: Notifications > <b>Notification Received</b> > Select Application(s) > tick your bank and wallet apps (myBCA, GoPay, DANA, ShopeePay, OVO...) > Any content.\n\n' +
        '3. <b>Action</b>: Connectivity > <b>HTTP Request</b>\n' +
        '• Method: <b>POST</b>\n' +
        '• URL (tap to copy):\n<code>' + esc_(url) + '</code>\n' +
        '• Body / Content: type <b>text/plain</b>, then tap the magic text button and pick <b>Notification text</b>.\n\n' +
        '4. Save the macro. Allow <b>Notification access</b> when asked.\n\n' +
        '5. Phone Settings > Apps > MacroDroid > Battery > <b>Unrestricted</b>. Skip this and your phone may quietly kill MacroDroid.\n\n' +
        'Test: pay for anything, or long-press the macro in MacroDroid > Test macro. A 🟡 card shows up here.\n\n' +
        '🔒 Treat that link like a password. Don\'t share it.';
    },
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July',
      'August', 'September', 'October', 'November', 'December'],
    hDate: 'Date', hDesc: 'Description', hSource: 'Source',
    hTotal: 'TOTAL', hGrand: 'GRAND TOTAL', hExpenses: 'EXPENSES',
    hBudget: 'Budget', hLeft: 'Left', hMonth: 'Month', hCategory: 'Category',
    hEmoji: 'Emoji', hMonthlyBudget: 'Monthly Budget',
  },
};

// ============================================================================
// 3. One-time setup (run these from the Apps Script editor)
// ============================================================================

/**
 * Step 1. Builds the spreadsheet tabs and creates the secret key.
 * Safe to run again: it never deletes data.
 */
function setup() {
  var ss = ss_();
  if (!prop_('WEBHOOK_SECRET')) setProp_('WEBHOOK_SECRET', Utilities.getUuid().replace(/-/g, ''));
  ss.setSpreadsheetTimeZone(tz_());
  if (!prop_('KEEP_LOCALE')) ss.setSpreadsheetLocale('id_ID'); // Rp1.000 with dots
  ensureRulesSheet_();
  logSheet_();
  ensureMonthSheet_(new Date());
  ensureStatsSheet_(Number(fmt_(new Date(), 'yyyy')));
  var def = ss.getSheetByName('Sheet1') || ss.getSheetByName('Lembar1');
  if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);
  console.log('Setup done. Next: Deploy > New deployment > Web app, then run connectTelegram().');
}

/**
 * Step 2. After deploying the web app and saving WEB_APP_URL,
 * points Telegram at this script and installs the timers.
 */
function connectTelegram() {
  var url = prop_('WEB_APP_URL');
  if (!prop_('BOT_TOKEN')) throw new Error('Add the BOT_TOKEN script property first (from @BotFather).');
  if (!url) throw new Error('Add the WEB_APP_URL script property first (Deploy > Manage deployments > Web app URL).');
  if (!prop_('WEBHOOK_SECRET')) setup();
  var hook = url + '?k=' + prop_('WEBHOOK_SECRET');
  tg_('setWebhook', {
    url: hook,
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: true,
  });
  tg_('setMyCommands', {
    commands: [
      { command: 'add', description: t_('cmdAdd') },
      { command: 'laporan', description: t_('cmdReport') },
      { command: 'bulan', description: t_('cmdMonth') },
      { command: 'android', description: t_('cmdAndroid') },
      { command: 'help', description: t_('cmdHelp') },
    ],
  });
  installTriggers();
  console.log('Telegram connected. Open your bot and send /start.');
  console.log('Phone notification URL (keep it private):\n' + hook);
  console.log(JSON.stringify(tg_('getWebhookInfo', {})));
}

/** (Re)installs the daily report and the Gmail scanner timers. */
function installTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (tr) {
    var fn = tr.getHandlerFunction();
    if (fn === 'dailyReport' || fn === 'scanGmail') ScriptApp.deleteTrigger(tr);
  });
  ScriptApp.newTrigger('dailyReport').timeBased().atHour(23).nearMinute(50).everyDays(1)
    .inTimezone(tz_()).create();
  if (prop_('GMAIL_QUERY')) {
    ScriptApp.newTrigger('scanGmail').timeBased().everyMinutes(5).create();
  }
}

/** Prints the URL your phone should send notifications to. */
function showPhoneUrl() {
  console.log(phoneUrl_());
}

/** Sends a fake myBCA notification through the whole flow. */
function testNotification() {
  handleIngest_({ text: 'You spent IDR 1,000.00 at Account Transfer.', title: 'myBCA' });
}


// ============================================================================
// 3b. The "🤖 Expense Bot" menu in the spreadsheet (no Script Properties needed)
// ============================================================================

function onOpen() {
  SpreadsheetApp.getUi().createMenu('🤖 Expense Bot')
    .addItem(t_('menuSetup'), 'menuSetup')
    .addItem(t_('menuConnect'), 'menuConnect')
    .addSeparator()
    .addItem(t_('menuTest'), 'testNotification')
    .addItem(t_('menuAndroid'), 'sendAndroidGuide')
    .addItem(t_('menuLang'), 'menuToggleLanguage')
    .addToUi();
}

/** Menu 1: asks for the BotFather token, checks it, builds the tabs. */
function menuSetup() {
  var ui = SpreadsheetApp.getUi();
  var res = ui.prompt(t_('setupTitle'), t_('setupAsk'), ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  var token = res.getResponseText().trim();
  var me = /^\d+:[\w-]{20,}$/.test(token) ? tgWith_(token, 'getMe', {}) : null;
  if (!me) return ui.alert(t_('setupBadToken'));
  setProp_('BOT_TOKEN', token);
  setProp_('BOT_USERNAME', me.username);
  setup();
  ui.alert(t_('setupDone')(me.username));
}

/** Menu 2: saves the web app URL, points Telegram at it. */
function menuConnect() {
  var ui = SpreadsheetApp.getUi();
  if (!prop_('BOT_TOKEN')) return ui.alert(t_('needSetup'));
  var guess = '';
  try { guess = ScriptApp.getService().getUrl() || ''; } catch (e) { guess = ''; }
  if (!/\/exec$/.test(guess)) guess = '';
  var ask = t_('connectAsk') + (guess ? '\n\n' + t_('connectGuess') + '\n' + guess : '');
  var res = ui.prompt(t_('connectTitle'), ask, ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  var url = res.getResponseText().trim() || guess;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) return ui.alert(t_('connectBadUrl'));
  setProp_('WEB_APP_URL', url);
  connectTelegram();
  ui.alert(t_('connectDone')(prop_('BOT_USERNAME') || 'bot'));
}

function menuToggleLanguage() {
  setProp_('LANG', prop_('LANG', 'id') === 'en' ? 'id' : 'en');
  LANG_CACHE_ = null;
  SpreadsheetApp.getUi().alert(t_('langNow'));
  onOpen();
  if (prop_('BOT_TOKEN') && prop_('WEB_APP_URL')) connectTelegram(); // refresh command names
}

/** Sends the MacroDroid steps to your Telegram chat, with your private URL filled in. */
function sendAndroidGuide() {
  var chatId = prop_('OWNER_CHAT_ID');
  if (!chatId) return;
  return send_(chatId, t_('androidGuide')(phoneUrl_()));
}

function phoneUrl_() {
  return prop_('WEB_APP_URL') + '?k=' + prop_('WEBHOOK_SECRET');
}

// ============================================================================
// 4. Web app entry points
// ============================================================================

function doPost(e) {
  try {
    if (!authorized_(e)) return out_('forbidden');
    var raw = e.postData && e.postData.contents ? e.postData.contents : '';
    var body = parseJson_(raw);
    if (body && body.update_id !== undefined) {
      handleUpdate_(body);
      return out_('ok');
    }
    var params = {};
    for (var key in e.parameter) params[key] = e.parameter[key];
    if (body && typeof body === 'object') {
      for (var k2 in body) params[k2] = body[k2];
    } else if (raw && !params.text) {
      params.text = raw;
    }
    return out_(handleIngest_(params));
  } catch (err) {
    console.error(err && err.stack || err);
    // Always answer 200 so Telegram does not resend the same update forever.
    return out_('error');
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.text && authorized_(e)) {
    return out_(handleIngest_(e.parameter));
  }
  return out_('Expense bot is running.');
}

function authorized_(e) {
  var secret = prop_('WEBHOOK_SECRET');
  return !!(secret && e && e.parameter && e.parameter.k === secret);
}

function out_(text) {
  // HtmlService answers with 200. ContentService answers with a 302 redirect,
  // which Telegram treats as a failure and retries.
  return HtmlService.createHtmlOutput(String(text));
}

// ============================================================================
// 5. Incoming transactions (phone, email, manual)
// ============================================================================

/**
 * Accepts { text, title, source, amount, desc }.
 * text is the raw notification ("You spent IDR 1,000.00 at Account Transfer.").
 */
function handleIngest_(p) {
  var text = String(p.text || p.body || p.message || '').trim();
  var title = String(p.title || p.app || '').trim();
  if (isNotPayment_(text)) return 'ignored: not a payment';

  var amount = p.amount ? parseShorthand_(String(p.amount)) : NaN;
  var desc = p.desc ? String(p.desc) : '';
  if (!(amount > 0)) {
    var parsed = parseNotification_(text, title);
    if (!parsed) return 'ignored: no amount found';
    amount = parsed.amount;
    desc = desc || parsed.desc;
  }
  return ingest_({
    amount: amount,
    desc: desc || title || t_('srcPhone'),
    source: p.source ? String(p.source) : t_('srcPhone'),
    kind: p.kind ? String(p.kind) : 'hp',
    raw: (title ? title + ': ' : '') + text,
    ts: new Date(),
  });
}

/** Core: dedupe, merge phone + email, or create a new card. */
function ingest_(p) {
  var chatId = prop_('OWNER_CHAT_ID');
  if (!chatId) return 'ignored: send /start to the bot first';
  return withLock_(function () {
    var rows = store_all_();
    var windowMs = Number(prop_('MERGE_WINDOW_MIN', DEFAULT_MERGE_WINDOW_MIN)) * 60000;
    for (var i = rows.length - 1; i >= 0 && i >= rows.length - 80; i--) {
      var r = rows[i];
      if (r.amount !== p.amount) continue;
      var dt = Math.abs(r.ts.getTime() - p.ts.getTime());
      var kinds = String(r.kind).split('+');
      // Same notification fired twice.
      if (dt <= 2 * 60000 && r.kind === p.kind && r.origDesc === p.desc) return 'duplicate';
      // Phone notification + bank email for the same payment.
      if (dt <= windowMs && p.kind !== 'manual' && kinds.indexOf('manual') < 0 &&
          kinds.indexOf(p.kind) < 0) {
        r.kind = r.kind + '+' + p.kind;
        r.source = r.source + ' + ' + p.source;
        r.raw = String(r.raw + ' || ' + p.raw).slice(0, 1000);
        store_update_(r);
        renderCard_(r);
        return 'merged';
      }
    }
    var tx = {
      id: newId_(),
      ts: p.ts,
      amount: p.amount,
      desc: p.desc,
      origDesc: p.desc,
      source: p.source,
      status: 'pending',
      category: '',
      kind: p.kind,
      chatId: chatId,
      msgId: '',
      raw: String(p.raw || '').slice(0, 1000),
    };
    store_insert_(tx);
    var msg = tg_('sendMessage', {
      chat_id: chatId,
      text: cardText_(tx),
      parse_mode: 'HTML',
      reply_markup: cardKeyboard_(tx),
    });
    if (msg && msg.message_id) {
      tx.msgId = msg.message_id;
      store_update_(tx);
    }
    return 'created';
  });
}

// ============================================================================
// 6. Telegram updates
// ============================================================================

function handleUpdate_(u) {
  var cache = CacheService.getScriptCache();
  var seenKey = 'u' + u.update_id;
  if (cache.get(seenKey)) return;
  cache.put(seenKey, '1', 21600);

  if (u.callback_query) return handleCallback_(u.callback_query);
  if (u.message) return handleMessage_(u.message);
}

function handleMessage_(m) {
  var chatId = String(m.chat.id);
  var text = String(m.text || '').trim();
  var owner = prop_('OWNER_CHAT_ID');

  if (/^\/start\b/.test(text)) {
    if (!owner) {
      setProp_('OWNER_CHAT_ID', chatId);
      owner = chatId;
    }
    if (owner !== chatId) return send_(chatId, t_('notOwner'));
    send_(chatId, t_('welcome'));
    return sendAndroidGuide();
  }
  if (!owner || owner !== chatId) return; // Strangers get silence.
  if (!text) return;

  // Reply to a card = rename that transaction.
  if (m.reply_to_message && text.charAt(0) !== '/') {
    var target = store_findByMsg_(chatId, m.reply_to_message.message_id);
    if (target) return renameTx_(target, text);
  }

  var cmd = text.split(/\s+/)[0].toLowerCase().replace(/@.*$/, '');
  var args = text.slice(text.split(/\s+/)[0].length).trim();

  if (cmd === '/add' || cmd === '/tambah') return manualAdd_(chatId, args);
  if (cmd === '/laporan' || cmd === '/report' || cmd === '/hariini') return sendDailyReport_(new Date(), chatId);
  if (cmd === '/bulan' || cmd === '/month') return sendMonthSummary_(new Date(), chatId);
  if (cmd === '/android') return sendAndroidGuide();
  if (cmd === '/help' || cmd === '/bantuan') return send_(chatId, t_('help'));
  // "25000 kopi" or "25rb kopi" without a command also works.
  if (/^(rp\.?\s*)?\d/i.test(text)) return manualAdd_(chatId, text);
  return send_(chatId, t_('help'));
}

function manualAdd_(chatId, args) {
  var parsed = parseManual_(args);
  if (!parsed) return send_(chatId, t_('addUsage'));
  return ingest_({
    amount: parsed.amount,
    desc: parsed.desc || t_('srcManual'),
    source: t_('srcManual'),
    kind: 'manual',
    raw: '/add ' + args,
    ts: new Date(),
  });
}

function handleCallback_(q) {
  var chatId = String(q.message && q.message.chat && q.message.chat.id);
  if (chatId !== prop_('OWNER_CHAT_ID')) return answer_(q.id, '');
  var parts = String(q.data || '').split(':');
  var action = parts[0];

  if (action === 'd') {
    answer_(q.id, '');
    return sendDetail_(parseDayKey_(parts[1]), chatId);
  }

  return withLock_(function () {
    var tx = store_get_(parts[1]);
    if (!tx) return answer_(q.id, t_('notFound'));
    if (tx.status !== 'pending') {
      renderCard_(tx);
      return answer_(q.id, t_('alreadyDone'));
    }
    if (action === 's') {
      tx.status = 'skipped';
      store_update_(tx);
      renderCard_(tx);
      return answer_(q.id, t_('skippedToast'));
    }
    if (action === 'c') {
      var cat = categories_()[Number(parts[2])];
      if (!cat) return answer_(q.id, t_('notFound'));
      tx.category = cat.name;
      tx.status = 'done';
      diaryWrite_(tx);
      store_update_(tx);
      renderCard_(tx);
      return answer_(q.id, t_('saved')(cat.emoji + ' ' + cat.name));
    }
    return answer_(q.id, '');
  });
}

function renameTx_(tx, newDesc) {
  newDesc = newDesc.replace(/\s+/g, ' ').slice(0, 120);
  var old = tx.desc;
  withLock_(function () {
    tx.desc = newDesc;
    store_update_(tx);
    if (tx.status === 'done') diaryRename_(tx);
    renderCard_(tx);
  });
  send_(tx.chatId, '✏️ "' + esc_(old) + '" → <b>' + esc_(newDesc) + '</b>\n(' +
    rp_(tx.amount) + ', ' + fmt_(tx.ts, 'dd/MM/yyyy') + ')');
}

// ============================================================================
// 7. Cards
// ============================================================================

function cardText_(tx) {
  var desc = esc_(tx.desc);
  if (tx.status === 'pending') {
    return '🟡 <b>' + desc + '</b>\n' +
      '💰 <b>' + rp_(tx.amount) + '</b> · ' + fmt_(tx.ts, 'dd/MM HH:mm') + '\n' +
      esc_(tx.source) + '\n' +
      t_('pick');
  }
  if (tx.status === 'skipped') {
    return '⚪ ' + desc + '\n🚫 ' + t_('skipped') + ' · ' + rp_(tx.amount) + ' · ' + fmt_(tx.ts, 'dd/MM');
  }
  var cat = categoryByName_(tx.category);
  return '🟢 ' + desc + ' ✅ ' + (cat ? cat.emoji + ' ' : '') + esc_(tx.category) +
    ' · ' + rp_(tx.amount) + ' · ' + fmt_(tx.ts, 'dd/MM');
}

function cardKeyboard_(tx) {
  if (tx.status !== 'pending') return { inline_keyboard: [] };
  var cats = categories_();
  var buttons = cats.map(function (c, i) {
    return { text: c.emoji + ' ' + c.name, callback_data: 'c:' + tx.id + ':' + i, style: 'primary' };
  });
  var rows = chunkButtons_(buttons);
  rows.push([{ text: '🚫 ' + t_('skipBtn'), callback_data: 's:' + tx.id, style: 'danger' }]);
  return { inline_keyboard: rows };
}

/** 5 buttons -> rows of 3 + 2, 4 -> 2 + 2, 6 -> 3 + 3. */
function chunkButtons_(buttons) {
  var n = buttons.length;
  if (!n) return [];
  var rowCount = Math.ceil(n / 3);
  var size = Math.ceil(n / rowCount);
  var rows = [];
  for (var i = 0; i < n; i += size) rows.push(buttons.slice(i, i + size));
  return rows;
}

function renderCard_(tx) {
  if (!tx.msgId) return;
  tg_('editMessageText', {
    chat_id: tx.chatId,
    message_id: Number(tx.msgId),
    text: cardText_(tx),
    parse_mode: 'HTML',
    reply_markup: cardKeyboard_(tx),
  });
}

// ============================================================================
// 8. Reports
// ============================================================================

/** Timer: runs around 23:50 every night. */
function dailyReport() {
  var chatId = prop_('OWNER_CHAT_ID');
  if (!chatId) return;
  var now = new Date();
  // If Google runs the timer a bit after midnight, report on the day that just ended.
  if (Number(fmt_(now, 'H')) < 4) now = new Date(now.getTime() - 6 * 3600000);
  sendDailyReport_(now, chatId);
}

function sendDailyReport_(date, chatId) {
  var text = buildDailyReport_(date, store_all_(), categories_());
  return tg_('sendMessage', {
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [[{
      text: '📋 ' + t_('detailBtn'), callback_data: 'd:' + fmt_(date, 'yyyyMMdd'), style: 'primary',
    }]] },
  });
}

function buildDailyReport_(date, rows, cats) {
  var dayKey = fmt_(date, 'yyyy-MM-dd');
  var monthKey = fmt_(date, 'yyyy-MM');
  var dayRows = rows.filter(function (r) { return r.status === 'done' && fmt_(r.ts, 'yyyy-MM-dd') === dayKey; });
  var monthRows = rows.filter(function (r) { return r.status === 'done' && fmt_(r.ts, 'yyyy-MM') === monthKey; });

  var weekday = t_('days')[Number(fmt_(date, 'u')) - 1];
  var lines = ['📊 <b>' + t_('dailyTitle') + '</b>', weekday + ', ' + fmt_(date, 'dd/MM/yyyy'), ''];

  var total = sum_(dayRows);
  if (!dayRows.length) {
    lines.push(t_('noSpend'));
  } else {
    lines.push('💸 ' + t_('total') + ': <b>' + rp_(total) + '</b>', '');
    cats.forEach(function (c) {
      var mine = dayRows.filter(function (r) { return r.category === c.name; });
      if (!mine.length) return;
      var s = sum_(mine);
      lines.push(c.emoji + ' ' + esc_(c.name) + ': <b>' + rp_(s) + '</b> · ' + pct_(s, total) + '% · ' +
        mine.length + ' ' + t_('tx'));
    });
  }
  var budget = budgetLines_(date, monthRows, cats);
  if (budget.length) lines.push('', budget.join('\n'));
  return lines.join('\n');
}

function budgetLines_(date, monthRows, cats) {
  var withBudget = cats.filter(function (c) { return c.budget > 0; });
  if (!withBudget.length) return [];
  var month = t_('months')[Number(fmt_(date, 'M')) - 1];
  var left = daysInMonth_(date) - Number(fmt_(date, 'd'));
  var out = ['🎯 <b>' + t_('budgetTitle')(month) + '</b> ' + t_('daysLeft')(left)];
  withBudget.forEach(function (c) {
    var spent = sum_(monthRows.filter(function (r) { return r.category === c.name; }));
    var p = pct_(spent, c.budget);
    if (spent > c.budget) {
      out.push('🔴 ' + c.emoji + ' ' + esc_(c.name) + ': ' + t_('over') + ' <b>' + rp_(spent - c.budget) +
        '</b> (' + p + '% ' + t_('of') + ' ' + rp_(c.budget) + ')');
    } else {
      out.push((p >= 80 ? '🟡 ' : '🟢 ') + c.emoji + ' ' + esc_(c.name) + ': ' + t_('left') + ' <b>' +
        rp_(c.budget - spent) + '</b> (' + p + '% ' + t_('of') + ' ' + rp_(c.budget) + ')');
    }
  });
  return out;
}

function sendDetail_(date, chatId) {
  return send_(chatId, buildDetail_(date, store_all_(), categories_()));
}

function buildDetail_(date, rows, cats) {
  var dayKey = fmt_(date, 'yyyy-MM-dd');
  var day = rows.filter(function (r) {
    return r.status !== 'pending' && fmt_(r.ts, 'yyyy-MM-dd') === dayKey;
  }).sort(function (a, b) { return a.ts - b.ts; });
  var lines = ['📋 <b>' + t_('detailTitle') + ' ' + fmt_(date, 'dd/MM/yyyy') + '</b>', ''];
  if (!day.length) lines.push(t_('noSpend'));
  day.forEach(function (r) {
    var c = categoryByNameIn_(cats, r.category);
    var icon = r.status === 'skipped' ? '🚫' : (c ? c.emoji : '•');
    var label = r.status === 'skipped' ? t_('skipped') : esc_(r.category);
    lines.push(icon + ' ' + fmt_(r.ts, 'HH:mm') + ' · <b>' + rp_(r.amount) + '</b> · ' + esc_(r.desc) +
      ' <i>(' + label + ')</i>');
  });
  return lines.join('\n');
}

function sendMonthSummary_(date, chatId) {
  return send_(chatId, buildMonthSummary_(date, store_all_(), categories_()));
}

function buildMonthSummary_(date, rows, cats) {
  var monthKey = fmt_(date, 'yyyy-MM');
  var monthRows = rows.filter(function (r) { return r.status === 'done' && fmt_(r.ts, 'yyyy-MM') === monthKey; });
  var month = t_('months')[Number(fmt_(date, 'M')) - 1];
  var total = sum_(monthRows);
  var lines = ['🗓️ <b>' + t_('monthTitle') + ' ' + month + ' ' + fmt_(date, 'yyyy') + '</b>', ''];
  if (!monthRows.length) {
    lines.push(t_('noSpend'));
  } else {
    lines.push('💸 ' + t_('total') + ': <b>' + rp_(total) + '</b>', '');
    cats.forEach(function (c) {
      var mine = monthRows.filter(function (r) { return r.category === c.name; });
      if (!mine.length) return;
      var s = sum_(mine);
      lines.push(c.emoji + ' ' + esc_(c.name) + ': <b>' + rp_(s) + '</b> · ' + pct_(s, total) + '% · ' +
        mine.length + ' ' + t_('tx'));
    });
  }
  var budget = budgetLines_(date, monthRows, cats);
  if (budget.length) lines.push('', budget.join('\n'));
  return lines.join('\n');
}

// ============================================================================
// 9. Gmail scanner (backup for missed phone notifications)
// ============================================================================

/**
 * Timer: every 5 minutes, if GMAIL_QUERY is set.
 * Example GMAIL_QUERY: from:(bca.co.id OR gojek.com OR dana.id OR shopee.co.id)
 */
function scanGmail() {
  var query = prop_('GMAIL_QUERY');
  if (!query || !prop_('OWNER_CHAT_ID')) return;
  var labelName = 'expense-bot/processed';
  var label = GmailApp.getUserLabelByName(labelName) || GmailApp.createLabel(labelName);
  var threads = GmailApp.search('(' + query + ') -label:' + labelName.replace('/', '-') + ' newer_than:2d', 0, 20);
  threads.forEach(function (th) {
    th.getMessages().forEach(function (msg) {
      var body = msg.getPlainBody() || '';
      var subject = msg.getSubject() || '';
      if (isNotPayment_(subject + ' ' + body)) return;
      var parsed = parseEmail_(subject, body);
      if (!parsed) return;
      ingest_({
        amount: parsed.amount,
        desc: parsed.desc,
        source: prop_('EMAIL_SOURCE_LABEL') || (t_('srcEmail') + ' ' + senderName_(msg.getFrom())),
        kind: 'email',
        raw: subject,
        ts: msg.getDate(),
      });
    });
    th.addLabel(label);
  });
}

function senderName_(from) {
  var m = String(from).match(/^"?([^"<]+?)"?\s*</);
  return (m ? m[1] : String(from).split('@')[0]).trim();
}

// ============================================================================
// 10. Parsing (pure functions, covered by tests/)
// ============================================================================

/** "1,000.00" -> 1000, "1.000,00" -> 1000, "25.000" -> 25000, "1.5" -> 1.5 */
function parseNumber_(s) {
  s = String(s).replace(/\s/g, '').replace(/[.,]+$/, '');
  var intPart = s;
  var dec = '';
  var m = s.match(/^([\d.,]*?)[.,](\d{1,2})$/);
  if (m) { intPart = m[1]; dec = m[2]; }
  intPart = intPart.replace(/[.,]/g, '');
  if (!/^\d*$/.test(intPart) || (intPart === '' && dec === '')) return NaN;
  return Number((intPart || '0') + (dec ? '.' + dec : ''));
}

/** "25000", "25rb", "25k", "1,5jt", "Rp 38.875" -> rupiah */
function parseShorthand_(token) {
  var m = String(token).trim().match(/^(?:rp\.?\s*|idr\s*)?([\d][\d.,]*)\s*(k|rb|ribu|jt|juta)?$/i);
  if (!m) return NaN;
  var n = parseNumber_(m[1]);
  var unit = (m[2] || '').toLowerCase();
  if (unit === 'k' || unit === 'rb' || unit === 'ribu') n *= 1000;
  if (unit === 'jt' || unit === 'juta') n *= 1000000;
  return Math.round(n);
}

/** "/add 25000 nasi goreng" or "nasi goreng 25rb" -> { amount, desc } */
function parseManual_(args) {
  var tokens = String(args || '').trim().split(/\s+/).filter(String);
  if (!tokens.length) return null;
  var best = null;
  for (var i = 0; i < tokens.length; i++) {
    var joined = tokens[i];
    // Allow "Rp 25.000" written with a space.
    if (/^rp\.?$/i.test(tokens[i]) && tokens[i + 1]) joined = tokens[i] + tokens[i + 1];
    var n = parseShorthand_(joined);
    if (!(n > 0)) continue;
    var skip = joined === tokens[i] ? 1 : 2;
    var found = { amount: n, desc: tokens.slice(0, i).concat(tokens.slice(i + skip)).join(' ').trim() };
    // "/add 2 kopi 25000": the first number of 100 or more is the price.
    if (n >= 100) return found;
    if (!best) best = found;
  }
  return best;
}

/** First amount written with Rp or IDR. */
function findCurrencyAmount_(text) {
  var m = String(text).match(/(?:\bRp\.?|\bIDR)\s?(\d[\d.,]*)/i);
  if (!m) return NaN;
  return Math.round(parseNumber_(m[1]));
}

/** Notification text -> { amount, desc } or null. */
function parseNotification_(text, title) {
  var amount = findCurrencyAmount_(text);
  if (!(amount > 0)) return null;
  var rest = String(text).replace(/(?:\bRp\.?|\bIDR)\s?\d[\d.,]*/i, ' ');
  var patterns = [
    /\bat\s+(.+?)(?:\s+(?:on|was|has)\b|\.\s|\.?$)/i,
    /\b(?:di|pada)\s+(?!rekening\b)(.+?)(?:\s+(?:berhasil|telah|sudah|sebesar|pada|tanggal)\b|[.,]\s|\.?$)/i,
    /\b(?:ke|to)\s+(.+?)(?:\s+(?:berhasil|telah|sudah|sebesar|pada|was|has)\b|[.,]\s|\.?$)/i,
  ];
  var desc = '';
  for (var i = 0; i < patterns.length && !desc; i++) {
    var m = rest.match(patterns[i]);
    if (m) desc = m[1].trim();
  }
  desc = desc.replace(/[.\s]+$/, '').slice(0, 80);
  return { amount: amount, desc: desc || title || '' };
}

/** Bank email -> { amount, desc } or null. */
function parseEmail_(subject, body) {
  var text = String(body).replace(/\r/g, '');
  var amount = NaN;
  var labelled = text.match(/(?:total|jumlah|nominal|amount|total bayar|total pembayaran)[^\n\d]{0,40}?(?:Rp\.?|IDR)\s?(\d[\d.,]*)/i);
  if (labelled) amount = Math.round(parseNumber_(labelled[1]));
  if (!(amount > 0)) amount = findCurrencyAmount_(text);
  if (!(amount > 0)) return null;
  var desc = '';
  var fields = [
    /(?:nama penerima|penerima|beneficiary name|recipient|merchant|nama merchant|toko|keterangan|remarks?)\s*[:\-]\s*(.+)/i,
  ];
  for (var i = 0; i < fields.length && !desc; i++) {
    var m = text.match(fields[i]);
    if (m) desc = m[1].split('\n')[0].trim();
  }
  if (!desc) {
    var n = parseNotification_(text, '');
    if (n && n.desc) desc = n.desc;
  }
  return { amount: amount, desc: (desc || String(subject).trim() || t_('srcEmail')).slice(0, 80) };
}

// ============================================================================
// 11. Spreadsheet: month tabs (the human-readable diary)
// ============================================================================

function monthSheetName_(date) {
  return t_('months')[Number(fmt_(date, 'M')) - 1] + ' ' + fmt_(date, 'yyyy');
}

/**
 * Layout of a month tab (one row per day, like a paper diary):
 *   A Tanggal | B Keterangan | one column per category | Sumber | ID (hidden)
 *   row per day, extra rows get inserted under the day when it has more entries
 *   spacer row, TOTAL row, TOTAL SEMUA row, EXPENSES summary block
 */
function ensureMonthSheet_(date) {
  var ss = ss_();
  var name = monthSheetName_(date);
  var sh = ss.getSheetByName(name);
  if (sh) return sh;

  var cats = categories_();
  var y = Number(fmt_(date, 'yyyy'));
  var mo = Number(fmt_(date, 'M'));
  var days = daysInMonth_(date);
  var nCat = cats.length;
  var srcCol = 3 + nCat;
  var idCol = srcCol + 1;
  var width = idCol;

  sh = ss.insertSheet(name, 0);
  var header = [t_('hDate'), t_('hDesc')].concat(cats.map(function (c) { return c.name; }))
    .concat([t_('hSource'), 'ID']);
  sh.getRange(1, 1, 1, width).setValues([header]).setFontWeight('bold').setBackground('#e8eaed');

  var rows = [];
  for (var d = 1; d <= days; d++) {
    var row = new Array(width).fill('');
    row[0] = pad2_(d) + '/' + pad2_(mo) + '/' + y;
    rows.push(row);
  }
  sh.getRange(2, 1, days, 1).setNumberFormat('@'); // keep dates as plain dd/MM/yyyy text
  sh.getRange(2, 1, days, width).setValues(rows);

  var spacer = days + 2;
  var totalRow = days + 3;
  var grandRow = days + 4;
  var totals = new Array(width).fill('');
  totals[1] = t_('hTotal');
  for (var c = 0; c < nCat; c++) {
    var col = colLetter_(3 + c);
    totals[2 + c] = '=SUM(' + col + '2:' + col + spacer + ')';
  }
  totals[idCol - 1] = '#TOTAL';
  sh.getRange(totalRow, 1, 1, width).setValues([totals]).setFontWeight('bold');
  var grand = new Array(width).fill('');
  grand[1] = t_('hGrand');
  grand[2] = '=SUM(C' + totalRow + ':' + colLetter_(2 + nCat) + totalRow + ')';
  grand[idCol - 1] = '#GRAND';
  sh.getRange(grandRow, 1, 1, width).setValues([grand]).setFontWeight('bold');

  // EXPENSES block: category | spent | budget | left
  var blockTop = grandRow + 2;
  sh.getRange(blockTop, 2, 1, 4).setValues([[t_('hExpenses'), 'Total', t_('hBudget'), t_('hLeft')]])
    .setFontWeight('bold').setBackground('#e8eaed');
  var block = cats.map(function (cat, i) {
    var spentRef = colLetter_(3 + i) + totalRow;
    var budgetRef = "'" + SHEET_RULES + "'!C" + (i + 2);
    return [cat.emoji + ' ' + cat.name, '=' + spentRef, '=' + budgetRef,
      '=IF(' + budgetRef + '="","",' + budgetRef + '-' + spentRef + ')'];
  });
  if (block.length) sh.getRange(blockTop + 1, 2, block.length, 4).setValues(block);

  var money = '"Rp"#,##0';
  sh.getRange(2, 3, grandRow - 1, nCat).setNumberFormat(money);
  sh.getRange(blockTop + 1, 3, Math.max(block.length, 1), 3).setNumberFormat(money);
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 95);
  sh.setColumnWidth(2, 260);
  sh.hideColumns(idCol);
  return sh;
}

/** Writes a categorized transaction under its day. */
function diaryWrite_(tx) {
  var sh = ensureMonthSheet_(tx.ts);
  var layout = layout_(sh);
  var catCol = layout.catCols[tx.category];
  if (!catCol) {
    // Category added to Aturan Kategori mid-month: give it a column with a TOTAL.
    sh.insertColumnBefore(layout.srcCol);
    sh.getRange(1, layout.srcCol).setValue(tx.category).setFontWeight('bold');
    layout = layout_(sh);
    catCol = layout.catCols[tx.category];
    var letter = colLetter_(catCol);
    sh.getRange(layout.totalRow, catCol).setValue('=SUM(' + letter + '2:' + letter + (layout.totalRow - 1) + ')');
    sh.getRange(2, catCol, layout.totalRow - 1, 1).setNumberFormat('"Rp"#,##0');
  }
  var values = sh.getRange(1, 1, layout.totalRow, layout.idCol).getDisplayValues();
  var dayText = fmt_(tx.ts, 'dd/MM/yyyy');
  var spacer = layout.totalRow - 1;

  var start = -1;
  for (var r = 2; r < spacer; r++) {
    if (values[r - 1][0] === dayText) { start = r; break; }
  }
  var target;
  if (start < 0) {
    // Day row missing (deleted by hand): add one right above the spacer.
    sh.insertRowBefore(spacer);
    target = spacer;
    sh.getRange(target, 1).setNumberFormat('@').setValue(dayText);
  } else {
    var end = start;
    while (end + 1 < spacer && values[end][0] === '') end++;
    var first = values[start - 1];
    if (first[1] === '' && first[layout.idCol - 1] === '') {
      target = start;
    } else {
      sh.insertRowAfter(end);
      target = end + 1;
    }
  }
  sh.getRange(target, 2).setValue(tx.desc);
  sh.getRange(target, catCol).setValue(tx.amount);
  sh.getRange(target, layout.srcCol).setValue(tx.source);
  sh.getRange(target, layout.idCol).setValue(tx.id);
}

function diaryRename_(tx) {
  var sh = ss_().getSheetByName(monthSheetName_(tx.ts));
  if (!sh) return;
  var layout = layout_(sh);
  var ids = sh.getRange(1, layout.idCol, layout.totalRow, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === tx.id) {
      sh.getRange(i + 1, 2).setValue(tx.desc);
      return;
    }
  }
}

function layout_(sh) {
  var lastCol = sh.getLastColumn();
  var header = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  var idCol = header.indexOf('ID') + 1;
  var srcCol = idCol - 1;
  var catCols = {};
  for (var c = 3; c < srcCol; c++) catCols[header[c - 1]] = c;
  var ids = sh.getRange(1, idCol, sh.getLastRow(), 1).getValues();
  var totalRow = 0;
  for (var i = 0; i < ids.length; i++) {
    if (ids[i][0] === '#TOTAL') { totalRow = i + 1; break; }
  }
  if (!totalRow) throw new Error('Tab "' + sh.getName() + '" lost its #TOTAL marker in the hidden ID column.');
  return { idCol: idCol, srcCol: srcCol, catCols: catCols, totalRow: totalRow };
}

// ============================================================================
// 12. Spreadsheet: rules, stats, and the bot's own log
// ============================================================================

function ensureRulesSheet_() {
  var ss = ss_();
  var sh = ss.getSheetByName(SHEET_RULES);
  if (sh) return sh;
  sh = ss.insertSheet(SHEET_RULES);
  sh.getRange(1, 1, 1, 3).setValues([[t_('hCategory'), t_('hEmoji'), t_('hMonthlyBudget')]])
    .setFontWeight('bold').setBackground('#e8eaed');
  sh.getRange(2, 1, DEFAULT_CATEGORIES.length, 3).setValues(DEFAULT_CATEGORIES);
  sh.getRange(2, 3, 50, 1).setNumberFormat('"Rp"#,##0');
  sh.setColumnWidth(1, 160);
  sh.setColumnWidth(3, 140);
  sh.setFrozenRows(1);
  return sh;
}

/** Reads categories from the rules tab: [{ name, emoji, budget }]. */
function categories_() {
  var sh = ss_().getSheetByName(SHEET_RULES);
  if (!sh || sh.getLastRow() < 2) {
    return DEFAULT_CATEGORIES.map(function (c) { return { name: c[0], emoji: c[1], budget: Number(c[2]) || 0 }; });
  }
  return sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues()
    .filter(function (r) { return String(r[0]).trim() !== ''; })
    .slice(0, 12)
    .map(function (r) { return { name: String(r[0]).trim(), emoji: String(r[1]).trim(), budget: Number(r[2]) || 0 }; });
}

function categoryByName_(name) { return categoryByNameIn_(categories_(), name); }
function categoryByNameIn_(cats, name) {
  for (var i = 0; i < cats.length; i++) if (cats[i].name === name) return cats[i];
  return null;
}

/** Statistik tab: month x category, computed live from the bot log. */
function ensureStatsSheet_(year) {
  var ss = ss_();
  var sh = ss.getSheetByName(SHEET_STATS);
  if (sh) return sh;
  sh = ss.insertSheet(SHEET_STATS);
  var cats = categories_();
  var header = [t_('hMonth')].concat(cats.map(function (c) { return c.emoji + ' ' + c.name; })).concat(['Total']);
  sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold').setBackground('#e8eaed');
  var log = "'" + SHEET_LOG + "'!";
  var rows = [];
  for (var m = 1; m <= 12; m++) {
    var key = year + '-' + pad2_(m);
    var row = [t_('months')[m - 1] + ' ' + year];
    cats.forEach(function (c) {
      row.push('=SUMIFS(' + log + 'C:C,' + log + 'H:H,"' + c.name.replace(/"/g, '""') + '",' +
        log + 'G:G,"done",' + log + 'L:L,"' + key + '")');
    });
    row.push('=SUM(B' + (m + 1) + ':' + colLetter_(1 + cats.length) + (m + 1) + ')');
    rows.push(row);
  }
  sh.getRange(2, 1, 12, header.length).setValues(rows);
  var totalRow = ['Total'];
  for (var c = 2; c <= header.length; c++) totalRow.push('=SUM(' + colLetter_(c) + '2:' + colLetter_(c) + '13)');
  sh.getRange(14, 1, 1, header.length).setValues([totalRow]).setFontWeight('bold');
  sh.getRange(2, 2, 13, header.length - 1).setNumberFormat('"Rp"#,##0');
  sh.setFrozenRows(1);
  return sh;
}

var LOG_COLS = ['id', 'ts', 'amount', 'desc', 'origDesc', 'source', 'status', 'category', 'kind',
  'chatId', 'msgId', 'month', 'raw', 'updated'];

function logSheet_() {
  var ss = ss_();
  var sh = ss.getSheetByName(SHEET_LOG);
  if (sh) return sh;
  sh = ss.insertSheet(SHEET_LOG);
  sh.getRange(1, 1, 1, LOG_COLS.length).setValues([LOG_COLS]).setFontWeight('bold');
  sh.getRange('A:A').setNumberFormat('@');
  sh.getRange('L:L').setNumberFormat('@');
  sh.setFrozenRows(1);
  sh.hideSheet();
  return sh;
}

function store_all_() {
  var sh = logSheet_();
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, LOG_COLS.length).getValues().map(function (row, i) {
    var o = { _row: i + 2 };
    LOG_COLS.forEach(function (k, j) { o[k] = row[j]; });
    o.id = String(o.id);
    o.ts = o.ts instanceof Date ? o.ts : new Date(o.ts);
    o.amount = Number(o.amount);
    o.chatId = String(o.chatId);
    o.desc = String(o.desc);
    o.origDesc = String(o.origDesc);
    o.source = String(o.source);
    o.kind = String(o.kind);
    o.category = String(o.category);
    return o;
  }).filter(function (o) { return o.id; });
}

function store_toRow_(o) {
  o.month = fmt_(o.ts, 'yyyy-MM');
  o.updated = new Date();
  return LOG_COLS.map(function (k) { return o[k] === undefined || o[k] === null ? '' : o[k]; });
}

function store_insert_(o) {
  var sh = logSheet_();
  sh.appendRow(store_toRow_(o));
  o._row = sh.getLastRow();
}

function store_update_(o) {
  logSheet_().getRange(o._row, 1, 1, LOG_COLS.length).setValues([store_toRow_(o)]);
}

function store_get_(id) {
  var all = store_all_();
  for (var i = all.length - 1; i >= 0; i--) if (all[i].id === String(id)) return all[i];
  return null;
}

function store_findByMsg_(chatId, msgId) {
  var all = store_all_();
  for (var i = all.length - 1; i >= 0; i--) {
    if (all[i].chatId === String(chatId) && Number(all[i].msgId) === Number(msgId)) return all[i];
  }
  return null;
}

// ============================================================================
// 13. Telegram + small helpers
// ============================================================================

function tg_(method, payload) {
  return tgWith_(prop_('BOT_TOKEN'), method, payload);
}

function tgWith_(token, method, payload) {
  if (!token) throw new Error('No bot token yet. Use the 🤖 Expense Bot menu > 1.');
  var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
  var json = parseJson_(res.getContentText()) || {};
  if (!json.ok) {
    // "message is not modified" is harmless: the card already shows this state.
    if (!/not modified/i.test(json.description || '')) console.warn(method + ' failed: ' + res.getContentText());
    return null;
  }
  return json.result;
}

function send_(chatId, html) {
  return tg_('sendMessage', { chat_id: chatId, text: html, parse_mode: 'HTML' });
}

function answer_(callbackId, text) {
  return tg_('answerCallbackQuery', { callback_query_id: callbackId, text: text || '' });
}

function ss_() {
  var id = prop_('SPREADSHEET_ID');
  return id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
}

function prop_(key, fallback) {
  var v = PropertiesService.getScriptProperties().getProperty(key);
  if (v === null || v === undefined || v === '') return fallback === undefined ? null : String(fallback);
  return v;
}

function setProp_(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, String(value));
}

var LANG_CACHE_ = null;
function t_(key) {
  if (!LANG_CACHE_) {
    // onOpen runs before you authorize the script, when properties may be off limits.
    try { LANG_CACHE_ = prop_('LANG', 'id') === 'en' ? 'en' : 'id'; } catch (e) { return STRINGS.id[key]; }
  }
  var lang = LANG_CACHE_;
  return STRINGS[lang][key];
}

var TZ_CACHE_ = null;
function tz_() { return TZ_CACHE_ || (TZ_CACHE_ = prop_('TIMEZONE', DEFAULT_TIMEZONE)); }
function fmt_(date, pattern) { return Utilities.formatDate(date, tz_(), pattern); }

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function rp_(n) {
  n = Math.round(Number(n) || 0);
  var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '-' : '') + 'Rp' + s;
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function pct_(part, whole) { return whole > 0 ? Math.round(part / whole * 100) : 0; }
function sum_(rows) { return rows.reduce(function (a, r) { return a + Number(r.amount || 0); }, 0); }
function pad2_(n) { return (n < 10 ? '0' : '') + n; }

function daysInMonth_(date) {
  var y = Number(fmt_(date, 'yyyy'));
  var m = Number(fmt_(date, 'M'));
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** "20261211" -> a Date at noon of that day in the script time zone. */
function parseDayKey_(key) {
  var y = Number(key.slice(0, 4));
  var m = Number(key.slice(4, 6));
  var d = Number(key.slice(6, 8));
  // Noon UTC stays on the same calendar day for every UTC-11..UTC+11 zone.
  return new Date(Date.UTC(y, m - 1, d, 12 - offsetHours_(), 0, 0));
}

function offsetHours_() {
  var z = fmt_(new Date(), 'Z'); // "+0700"
  var sign = z.charAt(0) === '-' ? -1 : 1;
  return sign * Number(z.slice(1, 3));
}

function colLetter_(n) {
  var s = '';
  while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function newId_() {
  return 't' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}

function parseJson_(s) {
  try { return JSON.parse(s); } catch (e) { return null; }
}
