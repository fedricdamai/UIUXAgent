// Run: node tests/run.js
'use strict';
const assert = require('assert');
const { load, formatDate, TZ } = require('./harness');

let passed = 0;
const failures = [];
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); } catch (e) { failures.push(name); console.log('  FAIL ' + name + '\n       ' + (e.stack || e).split('\n').slice(0, 3).join('\n       ')); }
}

const SECRET = '1234abcd000000000000000000000000beef'.replace(/-/g, '');
const OWNER = 111;

function post(env, body, k) {
  return env.ctx.doPost({ parameter: { k: k === undefined ? env.props.WEBHOOK_SECRET : k }, postData: { contents: JSON.stringify(body) } }).body;
}
let updateId = 1;
function msg(env, text, extra = {}, chat = OWNER) {
  return post(env, { update_id: updateId++, message: Object.assign({ message_id: 9000 + updateId, chat: { id: chat }, text }, extra) });
}
function tap(env, data, messageId) {
  return post(env, { update_id: updateId++, callback_query: { id: 'cb' + updateId, data, message: { message_id: messageId, chat: { id: OWNER } } } });
}
function last(env, method) { return env.calls.filter((c) => c.method === method).pop(); }
function logRows(env) { return env.ctx.store_all_(); }
function ready() {
  const env = load();
  env.ctx.setup();
  msg(env, '/start');
  env.calls.length = 0;
  return env;
}

console.log('\nParsing');
test('numbers in every bank format', () => {
  const { ctx } = load();
  assert.strictEqual(ctx.parseNumber_('1,000.00'), 1000);
  assert.strictEqual(ctx.parseNumber_('1.000,00'), 1000);
  assert.strictEqual(ctx.parseNumber_('38.875'), 38875);
  assert.strictEqual(ctx.parseNumber_('1.000.000'), 1000000);
  assert.strictEqual(ctx.parseNumber_('25,000'), 25000);
  assert.strictEqual(ctx.parseNumber_('20.000.'), 20000);
});
test('shorthand amounts', () => {
  const { ctx } = load();
  assert.strictEqual(ctx.parseShorthand_('25rb'), 25000);
  assert.strictEqual(ctx.parseShorthand_('25k'), 25000);
  assert.strictEqual(ctx.parseShorthand_('1,5jt'), 1500000);
  assert.strictEqual(ctx.parseShorthand_('Rp 38.875'), 38875);
  assert.ok(isNaN(ctx.parseShorthand_('kopi')));
});
test('manual /add arguments', () => {
  const { ctx } = load();
  assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.parseManual_('25000 nasi goreng'))), { amount: 25000, desc: 'nasi goreng' });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.parseManual_('kopi susu 25rb'))), { amount: 25000, desc: 'kopi susu' });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.parseManual_('2 kopi 25000'))), { amount: 25000, desc: '2 kopi' });
  assert.deepStrictEqual(JSON.parse(JSON.stringify(ctx.parseManual_('Rp 15.000 parkir'))), { amount: 15000, desc: 'parkir' });
  assert.strictEqual(ctx.parseManual_('kopi'), null);
});
test('notification texts', () => {
  const { ctx } = load();
  const cases = [
    ['You spent IDR 1,000.00 at Account Transfer.', 1000, 'Account Transfer'],
    ['Kamu berhasil bayar Rp38.875 di Grab* A-6hvl6sgx8ilav', 38875, 'Grab* A-6hvl6sgx8ilav'],
    ['Pembayaran ke Kopi Kenangan sebesar Rp25.000 berhasil', 25000, 'Kopi Kenangan'],
    ['Transfer Rp50.000 ke BUDI SANTOSO berhasil.', 50000, 'BUDI SANTOSO'],
    ['Pembayaran Rp20.000 berhasil', 20000, 'ShopeePay'],
  ];
  cases.forEach(([text, amount, desc]) => {
    const r = ctx.parseNotification_(text, 'ShopeePay');
    assert.strictEqual(r.amount, amount, text);
    assert.strictEqual(r.desc, desc, text);
  });
  assert.strictEqual(ctx.parseNotification_('Your OTP is 123456', ''), null);
});
test('bank email bodies', () => {
  const { ctx } = load();
  const r = ctx.parseEmail_('Internet Transaction Journal', 'Biaya : Rp 0,00\nNama Penerima : WARTENG PERMATA\nTotal : Rp 1.000,00\n');
  assert.strictEqual(r.amount, 1000);
  assert.strictEqual(r.desc, 'WARTENG PERMATA');
});
test('rupiah formatting matches the video', () => {
  const { ctx } = load();
  assert.strictEqual(ctx.rp_(38875), 'Rp38.875');
  assert.strictEqual(ctx.rp_(1000), 'Rp1.000');
  assert.strictEqual(ctx.rp_(1721740), 'Rp1.721.740');
});

console.log('\nSetup');
test('setup builds rules, month, stats and hidden log tabs', () => {
  const env = load();
  env.ctx.setup();
  const names = env.ss.getSheets().map((s) => s.getName());
  const month = env.ctx.monthSheetName_(new Date());
  ['Aturan Kategori', '_bot', 'Statistik', month].forEach((n) => assert.ok(names.includes(n), n + ' missing'));
  assert.ok(!names.includes('Sheet1'));
  assert.ok(env.ss.getSheetByName('_bot').hidden);
  assert.ok(env.props.WEBHOOK_SECRET && env.props.WEBHOOK_SECRET.length >= 20);
  const cats = env.ctx.categories_();
  assert.deepStrictEqual(cats.map((c) => c.name), ['Hangouts', 'Wants', 'Need', 'Monthly Bills', 'Wellness']);
});
test('connectTelegram sets the webhook with the secret and installs timers', () => {
  const env = load();
  env.ctx.setup();
  env.ctx.connectTelegram();
  const hook = env.calls.find((c) => c.method === 'setWebhook');
  assert.strictEqual(hook.payload.url, env.props.WEB_APP_URL + '?k=' + env.props.WEBHOOK_SECRET);
  assert.ok(env.calls.find((c) => c.method === 'setMyCommands'));
  assert.deepStrictEqual(env.triggers.map((t) => t.getHandlerFunction()), ['dailyReport']);
});

console.log('\nMenu setup (no Script Properties needed)');
const GOOD_TOKEN = '123456789:' + 'A'.repeat(35);
const EXEC = 'https://script.google.com/macros/s/AKfycbx_abc-123/exec';
test('onOpen adds the 🤖 Expense Bot menu', () => {
  const env = load({ props: { BOT_TOKEN: '', WEB_APP_URL: '' } });
  env.ctx.onOpen();
  assert.strictEqual(env.ui.menus[0].name, '🤖 Expense Bot');
  assert.deepStrictEqual(env.ui.menus[0].items.map((i) => i[1]),
    ['menuSetup', 'menuConnect', 'testNotification', 'sendAndroidGuide', 'menuToggleLanguage']);
});
test('menu 1 rejects a bad token and saves nothing', () => {
  const env = load({ props: { BOT_TOKEN: '', WEB_APP_URL: '' }, uiAnswers: ['hello'] });
  env.ctx.menuSetup();
  assert.ok(/BotFather/.test(env.ui.alerts[0]));
  assert.ok(!env.props.BOT_TOKEN);
});
test('menu 1 checks the token with Telegram, builds tabs, sets Jakarta time + Rupiah locale', () => {
  const env = load({ props: { BOT_TOKEN: '', WEB_APP_URL: '' }, uiAnswers: ['  ' + GOOD_TOKEN + ' '] });
  env.ctx.menuSetup();
  assert.strictEqual(env.props.BOT_TOKEN, GOOD_TOKEN);
  assert.strictEqual(env.props.BOT_USERNAME, 'my_stash_bot');
  assert.ok(env.ss.getSheetByName('Aturan Kategori'));
  assert.strictEqual(env.ss.tz, 'Asia/Jakarta');
  assert.strictEqual(env.ss.locale, 'id_ID');
  assert.ok(env.ui.alerts[0].includes('@my_stash_bot') && env.ui.alerts[0].includes('Web app'));
});
test('menu 2 uses the deployed URL when left empty, then connects Telegram', () => {
  const env = load({ props: { BOT_TOKEN: GOOD_TOKEN, BOT_USERNAME: 'my_stash_bot', WEB_APP_URL: '' }, uiAnswers: [''], serviceUrl: EXEC });
  env.ctx.setup();
  env.ctx.menuConnect();
  assert.ok(env.ui.prompts[0].text.includes(EXEC));
  assert.strictEqual(env.props.WEB_APP_URL, EXEC);
  assert.strictEqual(env.calls.find((c) => c.method === 'setWebhook').payload.url, EXEC + '?k=' + env.props.WEBHOOK_SECRET);
  assert.ok(env.ui.alerts[0].includes('t.me/my_stash_bot'));
});
test('menu 2 refuses something that is not a web app URL', () => {
  const env = load({ props: { BOT_TOKEN: GOOD_TOKEN, WEB_APP_URL: '' }, uiAnswers: ['https://docs.google.com/spreadsheets/d/x/edit'] });
  env.ctx.setup();
  env.ctx.menuConnect();
  assert.ok(!env.props.WEB_APP_URL);
  assert.ok(!env.calls.find((c) => c.method === 'setWebhook'));
});

console.log('\nAndroid');
test('/start sends the welcome and then the MacroDroid guide with the private URL', () => {
  const env = load();
  env.ctx.setup();
  msg(env, '/start');
  const sent = env.calls.filter((c) => c.method === 'sendMessage').map((c) => c.payload.text);
  assert.strictEqual(sent.length, 2);
  const guide = sent[1];
  assert.ok(guide.includes('MacroDroid') && guide.includes('Notification Received') && guide.includes('HTTP Request'));
  assert.ok(guide.includes('<code>' + env.props.WEB_APP_URL + '?k=' + env.props.WEBHOOK_SECRET + '</code>'));
  assert.ok(guide.includes('Unrestricted'));
});
test('/android resends the guide', () => {
  const env = ready();
  msg(env, '/android');
  assert.ok(last(env, 'sendMessage').payload.text.startsWith('📱 <b>Pasang di Android</b>'));
});
test('MacroDroid plain-text body with Indonesian wallet notifications', () => {
  const env = ready();
  const send = (t) => env.ctx.doPost({ parameter: { k: env.props.WEBHOOK_SECRET }, postData: { contents: t } }).body;
  assert.strictEqual(send('Pembayaran ke Kopi Kenangan sebesar Rp25.000 berhasil'), 'created');
  assert.strictEqual(send('Pembayaran voucher game Rp50.000 berhasil di Codashop'), 'created');
  assert.strictEqual(send('Diskon Rp50.000 khusus hari ini! Pakai voucher HEMAT'), 'ignored: not a payment');
  assert.strictEqual(send('Kode OTP 482913 untuk pembayaran Rp150.000. Jangan berikan ke siapapun'), 'ignored: not a payment');
  assert.strictEqual(send('Kamu menerima Rp100.000 dari Budi'), 'ignored: not a payment');
  assert.deepStrictEqual(logRows(env).map((r) => r.desc), ['Kopi Kenangan', 'Codashop']);
});

console.log('\nSecurity');
test('wrong secret is refused and nothing is sent', () => {
  const env = ready();
  assert.strictEqual(post(env, { text: 'You spent IDR 1,000.00 at X.' }, 'nope'), 'forbidden');
  assert.strictEqual(env.calls.length, 0);
});
test('first /start claims the bot, strangers are ignored', () => {
  const env = ready();
  assert.strictEqual(env.props.OWNER_CHAT_ID, String(OWNER));
  msg(env, '/start', {}, 999);
  assert.ok(/another account|akun lain/.test(last(env, 'sendMessage').payload.text));
  env.calls.length = 0;
  msg(env, '/laporan', {}, 999);
  assert.strictEqual(env.calls.length, 0);
});
test('the same Telegram update delivered twice is handled once', () => {
  const env = ready();
  const body = { update_id: 777, message: { message_id: 1, chat: { id: OWNER }, text: '/add 5000 parkir' } };
  post(env, body); post(env, body);
  assert.strictEqual(env.calls.filter((c) => c.method === 'sendMessage').length, 1);
});

console.log('\nThe video, step by step');
test('0:14 notification -> 🟡 card with 3+2 category buttons and a red Skip', () => {
  const env = ready();
  assert.strictEqual(post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.', title: 'myBCA' }), 'created');
  const card = last(env, 'sendMessage').payload;
  assert.ok(card.text.startsWith('🟡 <b>Account Transfer</b>\n💰 <b>Rp1.000</b> · '));
  assert.ok(card.text.endsWith('\nNotifikasi HP\nPilih kategori:'));
  const kb = card.reply_markup.inline_keyboard;
  assert.deepStrictEqual(kb.map((r) => r.length), [3, 2, 1]);
  assert.deepStrictEqual(kb[0].map((b) => b.text), ['🍻 Hangouts', '🎁 Wants', '🍚 Need']);
  assert.deepStrictEqual(kb[1].map((b) => b.text), ['💳 Monthly Bills', '🏋️ Wellness']);
  assert.strictEqual(kb[2][0].text, '🚫 Skip');
  assert.strictEqual(kb[2][0].style, 'danger');
  assert.ok(kb.flat().every((b) => b.callback_data.length <= 64));
  assert.strictEqual(logRows(env)[0].status, 'pending');
});
test('duplicate notification within 2 minutes is dropped', () => {
  const env = ready();
  post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' });
  assert.strictEqual(post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' }), 'duplicate');
  assert.strictEqual(logRows(env).length, 1);
});
test('0:58 bank email for the same payment merges into the same card', () => {
  const env = ready();
  post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' });
  const r = env.ctx.ingest_({ amount: 1000, desc: 'TRSF E-BANKING', source: 'Transfer myBCA', kind: 'email', raw: 's', ts: new Date() });
  assert.strictEqual(r, 'merged');
  assert.strictEqual(logRows(env).length, 1);
  assert.ok(last(env, 'editMessageText').payload.text.includes('Notifikasi HP + Transfer myBCA'));
});
test('two phone payments of the same amount stay separate', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp20.000 di Parkir Mall' });
  post(env, { text: 'Kamu berhasil bayar Rp20.000 di Parkir Stasiun' });
  assert.strictEqual(logRows(env).length, 2);
});
test('0:24 reply to the card renames it and shows ✏️ "old" → new', () => {
  const env = ready();
  post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' });
  const cardId = logRows(env)[0].msgId;
  msg(env, 'Transfer tes', { reply_to_message: { message_id: cardId } });
  assert.ok(last(env, 'editMessageText').payload.text.startsWith('🟡 <b>Transfer tes</b>'));
  const note = last(env, 'sendMessage').payload.text;
  const today = formatDate(new Date(), TZ, 'dd/MM/yyyy');
  assert.strictEqual(note, '✏️ "Account Transfer" → <b>Transfer tes</b>\n(Rp1.000, ' + today + ')');
});
test('tapping a category writes the diary row under today and flips the card to 🟢', () => {
  const env = ready();
  post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' });
  const tx = logRows(env)[0];
  msg(env, 'Transfer tes', { reply_to_message: { message_id: tx.msgId } });
  tap(env, 'c:' + tx.id + ':2', tx.msgId);
  const card = last(env, 'editMessageText').payload;
  assert.strictEqual(card.text, '🟢 Transfer tes ✅ 🍚 Need · Rp1.000 · ' + formatDate(new Date(), TZ, 'dd/MM'));
  assert.deepStrictEqual(card.reply_markup.inline_keyboard, []);
  assert.strictEqual(last(env, 'answerCallbackQuery').payload.text, 'Tercatat: 🍚 Need');

  const sh = env.ss.getSheetByName(env.ctx.monthSheetName_(new Date()));
  const dayRow = Number(formatDate(new Date(), TZ, 'd')) + 1;
  assert.strictEqual(sh.cell(dayRow, 1), formatDate(new Date(), TZ, 'dd/MM/yyyy'));
  assert.strictEqual(sh.cell(dayRow, 2), 'Transfer tes');
  assert.strictEqual(sh.cell(dayRow, 5), 1000); // Need column
  assert.strictEqual(logRows(env)[0].status, 'done');
});
test('a second entry on the same day goes on a new row under it and totals still add up', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp38.875 di Grab* A-6hvl6sgx8ilav' });
  post(env, { text: 'Kamu berhasil bayar Rp171.680 di PLN' });
  const [a, b] = logRows(env);
  tap(env, 'c:' + a.id + ':2', a.msgId);
  tap(env, 'c:' + b.id + ':3', b.msgId);
  const sh = env.ss.getSheetByName(env.ctx.monthSheetName_(new Date()));
  const dayRow = Number(formatDate(new Date(), TZ, 'd')) + 1;
  assert.strictEqual(sh.cell(dayRow + 1, 1), '');
  assert.strictEqual(sh.cell(dayRow + 1, 2), 'PLN');
  assert.strictEqual(sh.cell(dayRow + 1, 6), 171680);
  const layout = env.ctx.layout_(sh);
  assert.strictEqual(sh.evaluate(sh.cell(layout.totalRow, 5)), 38875);
  assert.strictEqual(sh.evaluate(sh.cell(layout.totalRow, 6)), 171680);
  assert.strictEqual(sh.evaluate(sh.cell(layout.totalRow + 1, 3)), 38875 + 171680);
});
test('a category added mid-month gets its own column with a TOTAL', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp75.000 di Gramedia' });
  env.ss.getSheetByName('Aturan Kategori').appendRow(['Books', '📚', 500000]);
  const tx = logRows(env)[0];
  tap(env, 'c:' + tx.id + ':5', tx.msgId);
  const sh = env.ss.getSheetByName(env.ctx.monthSheetName_(new Date()));
  const layout = env.ctx.layout_(sh);
  const col = layout.catCols.Books;
  assert.strictEqual(col, 8);
  assert.strictEqual(sh.evaluate(sh.cell(layout.totalRow, col)), 75000);
  assert.strictEqual(sh.cell(1, layout.srcCol), 'Sumber');
});
test('renaming after it is logged also fixes the spreadsheet row', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp38.875 di Grab* A-6hvl6sgx8ilav' });
  const tx = logRows(env)[0];
  tap(env, 'c:' + tx.id + ':2', tx.msgId);
  msg(env, 'Geprek', { reply_to_message: { message_id: tx.msgId } });
  const sh = env.ss.getSheetByName(env.ctx.monthSheetName_(new Date()));
  const dayRow = Number(formatDate(new Date(), TZ, 'd')) + 1;
  assert.strictEqual(sh.cell(dayRow, 2), 'Geprek');
  assert.ok(last(env, 'editMessageText').payload.text.startsWith('🟢 Geprek ✅ 🍚 Need · Rp38.875'));
});
test('Skip -> ⚪ … 🚫 Di-skip, nothing written to the diary', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp20.000 di Grab* A-6hvl6sgx8ilav' });
  const tx = logRows(env)[0];
  tap(env, 's:' + tx.id, tx.msgId);
  assert.strictEqual(last(env, 'editMessageText').payload.text,
    '⚪ Grab* A-6hvl6sgx8ilav\n🚫 Di-skip · Rp20.000 · ' + formatDate(new Date(), TZ, 'dd/MM'));
  const sh = env.ss.getSheetByName(env.ctx.monthSheetName_(new Date()));
  assert.ok(!sh.rows.some((r) => r[1] === 'Grab* A-6hvl6sgx8ilav'));
});
test('tapping twice does not log twice', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp20.000 di Parkir' });
  const tx = logRows(env)[0];
  tap(env, 'c:' + tx.id + ':0', tx.msgId);
  tap(env, 'c:' + tx.id + ':1', tx.msgId);
  assert.strictEqual(last(env, 'answerCallbackQuery').payload.text, 'Sudah dicatat');
  assert.strictEqual(logRows(env)[0].category, 'Hangouts');
});
test('/add and bare "25rb kopi" both make a Manual card', () => {
  const env = ready();
  msg(env, '/add 25rb kopi susu');
  assert.ok(last(env, 'sendMessage').payload.text.startsWith('🟡 <b>kopi susu</b>\n💰 <b>Rp25.000</b>'));
  msg(env, '15000 parkir');
  assert.ok(last(env, 'sendMessage').payload.text.includes('<b>Rp15.000</b>'));
  assert.ok(last(env, 'sendMessage').payload.text.includes('\nManual\n'));
});
test('incoming money notifications are ignored', () => {
  const env = ready();
  assert.ok(post(env, { text: 'Kamu menerima Rp500.000 dari BUDI' }).startsWith('ignored'));
  assert.strictEqual(logRows(env).length, 0);
});
test('Shortcuts sending plain text (not JSON) still works', () => {
  const env = ready();
  const out = env.ctx.doPost({ parameter: { k: env.props.WEBHOOK_SECRET }, postData: { contents: 'You spent IDR 12,500.00 at Indomaret.' } }).body;
  assert.strictEqual(out, 'created');
  assert.strictEqual(logRows(env)[0].desc, 'Indomaret');
});

console.log('\nReports');
test('23:59 Laporan Harian matches the video numbers line by line', () => {
  const { ctx } = load();
  const day = new Date('2026-12-11T12:00:00+07:00');
  const at = (d) => new Date(d + 'T10:00:00+07:00');
  const done = (ts, category, amount) => ({ status: 'done', ts, category, amount });
  const rows = [
    // Today: 4 Need + 1 Monthly Bills
    done(day, 'Need', 38875), done(day, 'Need', 35000), done(day, 'Need', 40000), done(day, 'Need', 30500),
    done(day, 'Monthly Bills', 171680),
    // Earlier this month
    done(at('2026-12-02'), 'Hangouts', 1991647),
    done(at('2026-12-03'), 'Wants', 3892620),
    done(at('2026-12-04'), 'Need', 1578260 - 144375),
    // Other month and skipped rows must not count
    done(at('2026-11-30'), 'Need', 999999),
    { status: 'skipped', ts: day, category: '', amount: 20000 },
  ];
  const cats = ctx.categories_();
  const text = ctx.buildDailyReport_(day, rows, cats);
  assert.strictEqual(text, [
    '📊 <b>Laporan Harian</b>',
    'Jumat, 11/12/2026',
    '',
    '💸 Total pengeluaran: <b>Rp316.055</b>',
    '',
    '🍚 Need: <b>Rp144.375</b> · 46% · 4 transaksi',
    '💳 Monthly Bills: <b>Rp171.680</b> · 54% · 1 transaksi',
    '',
    '🎯 <b>Sisa budget Desember</b> (20 hari lagi)',
    '🔴 🍻 Hangouts: lewat <b>Rp491.647</b> (133% dari Rp1.500.000)',
    '🔴 🎁 Wants: lewat <b>Rp2.892.620</b> (389% dari Rp1.000.000)',
    '🟢 🍚 Need: sisa <b>Rp1.721.740</b> (48% dari Rp3.300.000)',
    '🟢 🏋️ Wellness: sisa <b>Rp1.000.000</b> (0% dari Rp1.000.000)',
  ].join('\n'));
});
test('daily report sends a "📋 Lihat detail" button that lists the day', () => {
  const env = ready();
  post(env, { text: 'Kamu berhasil bayar Rp38.875 di Geprek' });
  const tx = logRows(env)[0];
  tap(env, 'c:' + tx.id + ':2', tx.msgId);
  env.ctx.dailyReport();
  const rep = last(env, 'sendMessage').payload;
  const btn = rep.reply_markup.inline_keyboard[0][0];
  assert.strictEqual(btn.text, '📋 Lihat detail');
  tap(env, btn.callback_data, 1);
  const detail = last(env, 'sendMessage').payload.text;
  assert.ok(detail.includes('🍚 ') && detail.includes('<b>Rp38.875</b> · Geprek'), detail);
});
test('/bulan monthly summary', () => {
  const env = ready();
  msg(env, '/add 50000 bioskop');
  const tx = logRows(env)[0];
  tap(env, 'c:' + tx.id + ':0', tx.msgId);
  msg(env, '/bulan');
  const text = last(env, 'sendMessage').payload.text;
  assert.ok(text.startsWith('🗓️ <b>Ringkasan '));
  assert.ok(text.includes('🍻 Hangouts: <b>Rp50.000</b> · 100% · 1 transaksi'));
  assert.ok(text.includes('🟢 🍻 Hangouts: sisa <b>Rp1.450.000</b> (3% dari Rp1.500.000)'));
});
test('English mode', () => {
  const env = load({ props: { LANG: 'en' } });
  env.ctx.setup();
  msg(env, '/start');
  post(env, { text: 'You spent IDR 1,000.00 at Account Transfer.' });
  assert.ok(last(env, 'sendMessage').payload.text.endsWith('\nPhone notification\nPick a category:'));
});

console.log('\nGmail backup');
test('scanGmail turns a bank email into a card and labels the thread', () => {
  const labelled = [];
  const message = {
    getPlainBody: () => 'Nama Penerima : WARTENG PERMATA\nTotal : Rp 23.000,00',
    getSubject: () => 'Internet Transaction Journal',
    getFrom: () => '"BCA" <bca@bca.co.id>',
    getDate: () => new Date(),
  };
  const gmail = {
    getUserLabelByName: () => null,
    createLabel: (n) => ({ n }),
    search: (q) => { assert.ok(q.includes('-label:expense-bot-processed')); return [{ getMessages: () => [message], addLabel: (l) => labelled.push(l) }]; },
  };
  const env = load({ gmail, props: { GMAIL_QUERY: 'from:bca.co.id' } });
  env.ctx.setup();
  msg(env, '/start');
  env.ctx.scanGmail();
  const card = last(env, 'sendMessage').payload.text;
  assert.ok(card.startsWith('🟡 <b>WARTENG PERMATA</b>\n💰 <b>Rp23.000</b>'), card);
  assert.ok(card.includes('Email BCA'));
  assert.strictEqual(labelled.length, 1);
});

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
