// In-memory stand-ins for the Apps Script services Code.gs uses.
// Loads Code.gs into a sandbox so the real file is what gets tested.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const TZ = 'Asia/Jakarta';

function formatDate(date, tz, pattern) {
  const parts = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', weekday: 'short',
  }).formatToParts(date).forEach((p) => { parts[p.type] = p.value; });
  const wd = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[parts.weekday];
  const pad = (n) => String(n).padStart(2, '0');
  const offsetMin = Math.round((Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute) -
    Math.floor(date.getTime() / 60000) * 60000) / 60000);
  const z = (offsetMin >= 0 ? '+' : '-') + pad(Math.floor(Math.abs(offsetMin) / 60)) + pad(Math.abs(offsetMin) % 60);
  return pattern.replace(/yyyy|MM|M|dd|d|HH|H|mm|u|Z/g, (t) => ({
    yyyy: parts.year, MM: pad(parts.month), M: String(+parts.month), dd: pad(parts.day), d: String(+parts.day),
    HH: pad(parts.hour), H: String(+parts.hour), mm: pad(parts.minute), u: String(wd), Z: z,
  })[t]);
}

// ---------- Spreadsheet ----------
function colNum(letters) { return letters.split('').reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0); }

class Sheet {
  constructor(ss, name) { this.ss = ss; this.name = name; this.rows = []; this.hidden = false; this.hiddenCols = []; this.formats = {}; }
  getName() { return this.name; }
  cell(r, c) { return (this.rows[r - 1] || [])[c - 1]; }
  put(r, c, v) {
    while (this.rows.length < r) this.rows.push([]);
    const row = this.rows[r - 1];
    while (row.length < c) row.push('');
    // Mimic Sheets: text that looks like a date becomes a Date unless the column is plain text.
    if (typeof v === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(v) && this.formats[r + ':' + c] !== '@' && this.formats['col' + c] !== '@') {
      const [d, m, y] = v.split('/').map(Number);
      v = new Date(Date.UTC(y, m - 1, d, 5));
    }
    row[c - 1] = v;
  }
  getLastRow() {
    for (let r = this.rows.length; r >= 1; r--) if (this.rows[r - 1].some((v) => v !== '' && v !== undefined)) return r;
    return 0;
  }
  getLastColumn() { return Math.max(0, ...this.rows.map((r) => { let c = r.length; while (c > 0 && (r[c - 1] === '' || r[c - 1] === undefined)) c--; return c; })); }
  getRange(r, c, nr, nc) {
    if (typeof r === 'string') {
      const m = r.match(/^([A-Z]+):([A-Z]+)$/);
      return new Range(this, 1, colNum(m[1]), 5000, colNum(m[2]) - colNum(m[1]) + 1, true);
    }
    return new Range(this, r, c, nr || 1, nc || 1);
  }
  appendRow(values) { const r = this.getLastRow() + 1; values.forEach((v, i) => this.put(r, i + 1, v)); }
  shiftFormulas(atRow, isCol) {
    // Every formula on every sheet: refs to this sheet at/after atRow move by one.
    this.ss.sheets.forEach((sh) => sh.rows.forEach((row) => row.forEach((v, i) => {
      if (typeof v !== 'string' || v[0] !== '=') return;
      row[i] = v.replace(/('[^']+'!|[A-Za-z_]+!)?(\$?)([A-Z]+)(\$?)(\d+)/g, (all, sheetRef, d1, col, d2, num) => {
        const target = sheetRef ? sheetRef.replace(/'|!/g, '') : sh.name;
        if (target !== this.name) return all;
        if (isCol) { const cn = colNum(col); return cn >= atRow ? (sheetRef || '') + d1 + colLetter(cn + 1) + d2 + num : all; }
        return +num >= atRow ? (sheetRef || '') + d1 + col + d2 + (+num + 1) : all;
      });
    })));
  }
  insertRowAfter(r) { this.shiftFormulas(r + 1); const copy = (this.rows[r - 1] || []).map(() => ''); this.rows.splice(r, 0, copy); }
  insertRowBefore(r) { this.shiftFormulas(r); this.rows.splice(r - 1, 0, (this.rows[r - 1] || []).map(() => '')); }
  insertColumnBefore(c) { this.shiftFormulas(c, true); this.rows.forEach((row) => { while (row.length < c - 1) row.push(''); row.splice(c - 1, 0, ''); }); }
  setFrozenRows() { return this; }
  setColumnWidth() { return this; }
  hideColumns(c) { this.hiddenCols.push(c); return this; }
  hideSheet() { this.hidden = true; return this; }
  // Tiny evaluator: =SUM(range), =Xn, =IF(...) left as-is.
  evaluate(v) {
    if (typeof v !== 'string' || v[0] !== '=') return v;
    const sum = v.match(/^=SUM\(([A-Z]+)(\d+):([A-Z]+)(\d+)\)$/);
    if (sum) {
      let t = 0;
      for (let r = +sum[2]; r <= +sum[4]; r++) for (let c = colNum(sum[1]); c <= colNum(sum[3]); c++) {
        const x = this.evaluate(this.cell(r, c)); if (typeof x === 'number') t += x;
      }
      return t;
    }
    const ref = v.match(/^=([A-Z]+)(\d+)$/);
    if (ref) return this.evaluate(this.cell(+ref[2], colNum(ref[1])));
    return v;
  }
}

function colLetter(n) { let s = ''; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }

class Range {
  constructor(sheet, r, c, nr, nc, wholeCol) { Object.assign(this, { sheet, r, c, nr, nc, wholeCol }); }
  each(fn) { for (let i = 0; i < this.nr; i++) for (let j = 0; j < this.nc; j++) fn(this.r + i, this.c + j, i, j); }
  setValues(vals) {
    if (vals.length !== this.nr || vals.some((row) => row.length !== this.nc)) throw new Error(`setValues size mismatch on ${this.sheet.name}`);
    this.each((r, c, i, j) => this.sheet.put(r, c, vals[i][j])); return this;
  }
  setValue(v) { this.sheet.put(this.r, this.c, v); return this; }
  getValues() { const out = []; for (let i = 0; i < this.nr; i++) { const row = []; for (let j = 0; j < this.nc; j++) { const v = this.sheet.cell(this.r + i, this.c + j); row.push(v === undefined ? '' : v); } out.push(row); } return out; }
  getValue() { return this.getValues()[0][0]; }
  getDisplayValues() {
    return this.getValues().map((row) => row.map((v) => (v instanceof Date ? formatDate(v, TZ, 'M/d/yyyy') : String(this.sheet.evaluate(v)))));
  }
  setNumberFormat(f) {
    if (this.wholeCol) { for (let j = 0; j < this.nc; j++) this.sheet.formats['col' + (this.c + j)] = f; } else this.each((r, c) => { this.sheet.formats[r + ':' + c] = f; });
    return this;
  }
  setFontWeight() { return this; }
  setBackground() { return this; }
}

class Spreadsheet {
  constructor() { this.sheets = [new Sheet(this, 'Sheet1')]; this.tz = 'America/Los_Angeles'; this.locale = 'en_US'; }
  setSpreadsheetTimeZone(tz) { this.tz = tz; }
  setSpreadsheetLocale(l) { this.locale = l; }
  getSheetByName(n) { return this.sheets.find((s) => s.name === n) || null; }
  getSheets() { return this.sheets.slice(); }
  insertSheet(name, idx) { const s = new Sheet(this, name); if (idx === undefined) this.sheets.push(s); else this.sheets.splice(idx, 0, s); return s; }
  deleteSheet(s) { this.sheets = this.sheets.filter((x) => x !== s); }
}

// ---------- Load ----------
function load(opts = {}) {
  const props = Object.assign({ BOT_TOKEN: 'TEST:TOKEN', WEB_APP_URL: 'https://script.google.com/macros/s/X/exec' }, opts.props || {});
  const ss = new Spreadsheet();
  const calls = [];
  let nextMsgId = 100;
  const cache = {};
  const triggers = [];
  const ui = { answers: (opts.uiAnswers || []).slice(), alerts: [], prompts: [], menus: [] };
  const OK = 'OK';
  const ctx = {
    console: opts.quiet === false ? console : { log() {}, warn: (...a) => calls.push({ method: 'console.warn', payload: a }), error: (...a) => { calls.push({ method: 'console.error', payload: a }); } },
    Session: { getScriptTimeZone: () => TZ },
    Utilities: { formatDate, getUuid: () => '1234abcd-0000-0000-0000-00000000beef' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = v; } }) },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ss,
      openById: () => ss,
      getUi: () => ({
        ButtonSet: { OK_CANCEL: 'OK_CANCEL' },
        Button: { OK, CANCEL: 'CANCEL' },
        prompt: (title, text) => {
          ui.prompts.push({ title, text });
          const a = ui.answers.shift();
          return { getSelectedButton: () => (a === null ? 'CANCEL' : OK), getResponseText: () => a || '' };
        },
        alert: (text) => { ui.alerts.push(text); },
        createMenu: (name) => { const m = { name, items: [], addItem: (l, fn) => { m.items.push([l, fn]); return m; }, addSeparator: () => m, addToUi: () => { ui.menus.push(m); } }; return m; },
      }),
    },
    CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    HtmlService: { createHtmlOutput: (s) => ({ body: s }) },
    UrlFetchApp: {
      fetch: (url, o) => {
        const method = url.split('/').pop();
        const payload = JSON.parse(o.payload);
        calls.push({ method, payload });
        let result = true;
        if (method === 'sendMessage') result = { message_id: nextMsgId++ };
        if (method === 'getWebhookInfo') result = { url: 'x', pending_update_count: 0 };
        if (method === 'getMe') {
          if (!url.includes('/bot123456789:' + 'A'.repeat(35) + '/')) return { getContentText: () => JSON.stringify({ ok: false, description: 'Unauthorized' }) };
          result = { username: 'my_stash_bot' };
        }
        return { getContentText: () => JSON.stringify({ ok: true, result }) };
      },
    },
    ScriptApp: {
      getProjectTriggers: () => triggers,
      getService: () => ({ getUrl: () => opts.serviceUrl || null }),
      deleteTrigger: () => {},
      newTrigger: (fn) => { const b = { timeBased: () => b, atHour: () => b, nearMinute: () => b, everyDays: () => b, everyMinutes: () => b, inTimezone: () => b, create: () => { triggers.push({ getHandlerFunction: () => fn }); } }; return b; },
    },
    GmailApp: opts.gmail || null,
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'Code.gs'), 'utf8'), ctx, { filename: 'Code.gs' });
  return { ctx, ss, props, calls, triggers, cache, ui };
}

module.exports = { load, formatDate, TZ };
