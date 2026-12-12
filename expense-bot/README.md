# Expense Stash

Pay for parking. Three seconds later Telegram asks: 🍻 Hangouts, 🎁 Wants, 🍚 Need, 💳 Monthly Bills or 🏋️ Wellness? Tap one. It's in your Google Sheet.

Rebuilt from [this Threads post](https://www.threads.com/@sergiuserik/post/Dg1LkyGEijV), frame by frame from its 72-second video. Runs free inside your own Google account. No server.

```
payment notification on your phone ─┐
bank email in Gmail (backup) ───────┼─> Apps Script web app ─> Telegram card ─> you tap ─> Google Sheet
/add 25rb kopi ─────────────────────┘
```

## What it does

| In the video | Here |
| --- | --- |
| 🟡 card the moment a payment notification lands | ✅ amount, time, source, 5 category buttons + red 🚫 Skip |
| Reply to the card to rename it (`"Account Transfer" → Transfer tes`) | ✅ also fixes the spreadsheet row if already logged |
| Email arrives later, same card shows `Notifikasi HP + Transfer myBCA` | ✅ phone + email within 30 min = one transaction, never two |
| 🟢 `Geprek ✅ 🍚 Need · Rp38.875 · 11/12` after tapping | ✅ |
| ⚪ `Di-skip` | ✅ nothing written to the sheet |
| `/add` for cash | ✅ `/add 25000 nasi goreng`, `/add 25rb kopi`, or just type `15000 parkir` |
| 📊 Laporan Harian at 23:59 with budget left per category, 🔴 over / 🟢 under | ✅ plus 🟡 at 80% of budget |
| 📋 Lihat detail | ✅ every transaction of that day |
| Month tabs, one row per day, TOTAL, EXPENSES block | ✅ |
| `Aturan Kategori`, `Statistik`, `_bot` tabs | ✅ categories + budgets live in `Aturan Kategori`, edit them there |

Extras: `/laporan` (today's report on demand), `/bulan` (month so far), English mode, Gmail scanning for when the phone misses a notification.

## Setup (about 15 minutes)

### 1. Make the bot

1. Open Telegram, message **@BotFather**, send `/newbot`.
2. Pick a name and a username. Copy the token it gives you (`123456:ABC-...`). Keep it secret.

### 2. Make the spreadsheet

1. Create a new Google Sheet, for example `Expenses List 2026`.
2. **File > Settings > Locale: Indonesia**, Time zone: `(GMT+07:00) Jakarta`. This makes amounts show as `Rp1.000`.
3. **Extensions > Apps Script**. Delete what's in `Code.gs`, paste all of [`Code.gs`](Code.gs). Save.
4. **Project Settings** (gear icon):
   - Time zone: `(GMT+07:00) Jakarta`
   - Script Properties, add `BOT_TOKEN` = the token from BotFather
5. Back in the editor, pick `setup` in the function dropdown and click **Run**. Approve the permissions (it asks for Sheets, Gmail and external requests; Gmail is only used if you turn on step 6).

Your sheet now has `Aturan Kategori`, `Statistik`, this month's tab, and a hidden `_bot` log.

### 3. Put it online

1. **Deploy > New deployment**. Type: **Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy.
2. Copy the Web app URL (`https://script.google.com/macros/s/.../exec`).
3. Script Properties, add `WEB_APP_URL` = that URL.
4. Run `connectTelegram`. The log prints your **phone URL** (the web app URL plus `?k=` and a secret). You need it in step 5. Treat it like a password: anyone with it can add transactions.
5. Open your bot in Telegram and send `/start`. The first chat to do this owns the bot. Everyone else gets ignored.

Test it: run `testNotification` in the editor. A `🟡 Account Transfer · Rp1.000` card should appear in Telegram.

### 4. Connect your phone

**iPhone (iOS 27 or later).** Shortcuts got a Notification trigger in iOS 27.

1. Shortcuts > **Automation** > **+** > **Notification**.
2. Choose the app: myBCA. Set it to **Run Immediately**.
3. New blank automation. Add **Get Contents of URL**:
   - URL: your phone URL from step 3
   - Method: **POST**
   - Request Body: **JSON**, add field `text` = the notification's **Body** (the variable Shortcuts offers from the trigger), and `title` = the notification **Title**
4. Repeat for GoPay, DANA, ShopeePay, OVO, any app that pings you when money leaves.

Apple's forums report this trigger sometimes skips a notification without any error. That's why step 6 exists.

**Android.** Easier, Android lets apps read notifications directly. Install **MacroDroid**, give it Notification Access, then:

- Trigger: **Notification Received**, pick your bank and wallet apps
- Action: **HTTP Request**, POST to your phone URL, body `{"text":"[notification]","title":"[app_name]"}`, content type `application/json`

**Anything else that can make a web request** works too. Send `POST` with JSON `{"text": "You spent IDR 1,000.00 at Indomaret."}`, or open `PHONE_URL&text=...` with a GET.

### 5. Daily report

`connectTelegram` already installed it. It arrives between about 23:35 and 23:59 (Google runs timers within a 15-minute window). Change the hour in `installTriggers()` if you want it earlier.

### 6. Gmail backup (optional, recommended on iPhone)

Bank emails catch whatever the phone missed. If both arrive, they merge into one card.

1. Find the sender of your bank's transaction emails in Gmail.
2. Script Properties, add `GMAIL_QUERY`, for example `from:(bca.co.id OR gojek.com OR dana.id)`. Check the real sender addresses in your inbox first.
3. Optional: `EMAIL_SOURCE_LABEL` = `Transfer myBCA` to make the card say exactly that.
4. Run `connectTelegram` again to install the 5-minute Gmail timer.

## Using it

| Do this | Get this |
| --- | --- |
| Tap a category | Row added under today in this month's tab |
| Reply to a card with text | Renamed, in Telegram and in the sheet |
| `/add 25000 nasi goreng` | Manual card (works with `25rb`, `25k`, `1,5jt`, `Rp 25.000`) |
| `/laporan` | Today's report now |
| `/bulan` | This month so far, with budget left |

Change categories, emojis and budgets in the **Aturan Kategori** tab, up to 12 categories. Leave a budget empty for categories you don't want tracked against a limit (like Monthly Bills in the video). Buttons and reports update on the next card. A category added mid-month gets its own column in the current tab the first time you use it.

## Script Properties

| Name | Required | What it does |
| --- | --- | --- |
| `BOT_TOKEN` | yes | From @BotFather |
| `WEB_APP_URL` | yes | Your web app URL |
| `WEBHOOK_SECRET` | auto | Created by `setup` |
| `OWNER_CHAT_ID` | auto | Set by your first `/start`. Delete it to hand the bot to another chat |
| `LANG` | no | `id` (default, same text as the video) or `en` |
| `GMAIL_QUERY` | no | Turns on Gmail scanning |
| `EMAIL_SOURCE_LABEL` | no | Source text for email transactions |
| `MERGE_WINDOW_MIN` | no | Minutes to treat phone + email as one payment. Default 30 |
| `SPREADSHEET_ID` | no | Only if you made the script standalone instead of from the sheet |

## Changing the code later

Save, then **Deploy > Manage deployments > pencil > Version: New version > Deploy**. The URL stays the same. Skip this and Telegram keeps talking to the old version.

## When something breaks

- **No card shows up.** Run `testNotification`. If that works, the phone isn't reaching the URL: check the `?k=` part is there. If it doesn't, open **Executions** in the Apps Script sidebar for the error.
- **Buttons do nothing.** Run `connectTelegram` again, then check the log line with `getWebhookInfo`: `last_error_message` tells you what Telegram saw.
- **Telegram says the bot is linked to another account.** Someone else sent `/start` first. Delete `OWNER_CHAT_ID` in Script Properties and send `/start` again.
- **Buttons aren't blue and red.** Button colors need a Telegram app from February 2026 or newer. Older apps show them grey. Everything still works.

## How it differs from the video

The video blurred some of the sheet, so a few calls were mine:

- Month tabs are named `Desember 2026`, not `Desember`, so next January doesn't land in this January's tab.
- One amount column per category. The video's amount columns were blurred out.
- `TOTAL (CONVERTED)` for foreign currency is left out.
- The creator's personal tabs (`Want Bank`, `CC`, `Bill and...`) aren't copied.
- The bot's name is yours to pick in BotFather. The one in the video is the creator's.

## Tests

```
node tests/run.js
```

30 tests run the real `Code.gs` against fake Sheets, Telegram and Gmail, including the video's daily report numbers, matched line by line.
