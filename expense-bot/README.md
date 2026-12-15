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

## Setup (about 10 minutes)

Do steps 2 to 4 on a computer. The Apps Script editor is miserable on a phone.

### 1. Make the bot

1. Open Telegram, message **@BotFather**, send `/newbot`.
2. Pick a name and a username. Copy the token it gives you (`123456789:AAH...`). Keep it secret.

### 2. Paste the code into a spreadsheet

1. Open a Google Sheet. Use `Expenses List 2026` if it's already in your Drive, or create a new one.
2. **Extensions > Apps Script**. Delete everything in `Code.gs`, paste all of [`Code.gs`](Code.gs). Press **Ctrl+S**.
3. Go back to the spreadsheet tab and **reload the page**. A **🤖 Expense Bot** menu appears next to Help.

### 3. Menu 1: set up the bot

1. **🤖 Expense Bot > 1. Pasang bot**.
2. Google asks for permission the first time: **Continue > pick your account > Advanced > Go to ... (unsafe) > Allow**. "Unsafe" only means Google hasn't reviewed a script you wrote yourself. It runs in your account and talks to Telegram, nothing else.
3. Click **1. Pasang bot** again (the first click was used up by the permission screen). Paste the BotFather token.

The script checks the token with Telegram, builds every tab, and sets the sheet to Jakarta time and Rupiah formatting.

### 4. Menu 2: put it online

1. In the Apps Script tab: **Deploy > New deployment > ⚙ > Web app**. Execute as: **Me**. Who has access: **Anyone**. Click **Deploy** and copy the Web app URL.
2. Back in the sheet: **🤖 Expense Bot > 2. Hubungkan ke Telegram**. Paste the URL, or leave it empty if the box already shows it.

### 5. On your Android phone

1. Open your bot in Telegram and send `/start`. The first chat to do this owns the bot. Everyone else gets ignored.
2. The bot replies with the **Android guide, your private link already filled in**. Tap the link to copy it.
3. Follow the guide (about 5 minutes):
   - Install **MacroDroid** from the Play Store
   - **Trigger:** Notification Received, ticking your bank and wallet apps (myBCA, GoPay, DANA, ShopeePay, OVO)
   - **Action:** HTTP Request, POST to your link, body type `text/plain`, body = the **Notification text** magic text
   - Allow Notification access
   - Set MacroDroid's battery setting to **Unrestricted**. Xiaomi, Oppo, Vivo and Samsung kill background apps aggressively. Without this, cards stop arriving after a day or two.
4. Pay for something small. A 🟡 card shows up. Tap a category. Check the sheet.

Lost the guide? Send `/android` to the bot.

MacroDroid's free plan allows 5 macros. This uses one.

### iPhone instead (iOS 27 or later)

Send `/start`, then build a Shortcuts automation:

1. **Automation > + > Notification**, pick the app, **Run Immediately**.
2. Action **Get Contents of URL**: your private link (from `/android`), Method **POST**, Request Body **JSON**, field `text` = the notification's **Body**.
3. Repeat for each bank and wallet app.

Apple's forums report this trigger sometimes skips a notification without any error, so also turn on the Gmail backup below.

### Anything else

Anything that can make a web request works: `POST` plain text or JSON `{"text": "You spent IDR 1,000.00 at Indomaret."}` to your private link.

### Daily report

Installed by menu 2. It arrives between about 23:35 and 23:59 (Google runs timers within a 15-minute window).

### Gmail backup (optional)

Bank emails catch whatever the phone missed. If both arrive, they merge into one card.

1. Apps Script > **Project Settings > Script Properties**, add `GMAIL_QUERY`, for example `from:(bca.co.id OR gojek.com OR dana.id)`. Check the real sender addresses in your inbox first.
2. Optional: `EMAIL_SOURCE_LABEL` = `Transfer myBCA` to make the card say exactly that.
3. Run menu 2 again to install the 5-minute Gmail timer.

### What gets ignored

- **Money coming in:** "Kamu menerima Rp100.000"
- **OTP codes:** "Kode OTP ... Jangan berikan"
- **Ads:** "Diskon Rp50.000!". A real payment that mentions a voucher still gets through, because it also says "berhasil" or "pembayaran".

Anything else that slips through: tap 🚫 Skip.

## Using it

| Do this | Get this |
| --- | --- |
| Tap a category | Row added under today in this month's tab |
| Reply to a card with text | Renamed, in Telegram and in the sheet |
| `/add 25000 nasi goreng` | Manual card (works with `25rb`, `25k`, `1,5jt`, `Rp 25.000`) |
| `/laporan` | Today's report now |
| `/android` | The Android setup guide again |
| `/bulan` | This month so far, with budget left |

Change categories, emojis and budgets in the **Aturan Kategori** tab, up to 12 categories. Leave a budget empty for categories you don't want tracked against a limit (like Monthly Bills in the video). Buttons and reports update on the next card. A category added mid-month gets its own column in the current tab the first time you use it.

## Script Properties (advanced)

The menu fills in everything you need. These are for tweaking.

| Name | Required | What it does |
| --- | --- | --- |
| `BOT_TOKEN` | auto | Saved by menu 1 |
| `WEB_APP_URL` | auto | Saved by menu 2 |
| `WEBHOOK_SECRET` | auto | Created by `setup` |
| `OWNER_CHAT_ID` | auto | Set by your first `/start`. Delete it to hand the bot to another chat |
| `LANG` | no | `id` (default, same text as the video) or `en`. The menu has a switch |
| `TIMEZONE` | no | Default `Asia/Jakarta` |
| `KEEP_LOCALE` | no | Set to `1` to stop menu 1 from switching the sheet to Indonesian number format |
| `GMAIL_QUERY` | no | Turns on Gmail scanning |
| `EMAIL_SOURCE_LABEL` | no | Source text for email transactions |
| `MERGE_WINDOW_MIN` | no | Minutes to treat phone + email as one payment. Default 30 |
| `SPREADSHEET_ID` | no | Only if you made the script standalone instead of from the sheet |

## Changing the code later

Save, then **Deploy > Manage deployments > pencil > Version: New version > Deploy**. The URL stays the same. Skip this and Telegram keeps talking to the old version.

## When something breaks

- **No card shows up.** Use **🤖 Expense Bot > Kirim transaksi tes**. If that card arrives, the phone isn't reaching the link: in MacroDroid, long-press the macro > **Test macro**, and check the `?k=` part of the URL survived the copy. If the test card doesn't arrive, open **Executions** in the Apps Script sidebar for the error.
- **Cards stop after a day.** Android killed MacroDroid. Set its battery setting to Unrestricted and turn off any "auto-optimise" or "deep sleep" for it.
- **The menu doesn't show.** Reload the spreadsheet. Still nothing: in Apps Script, pick `onOpen` and click Run once.
- **Buttons do nothing.** Run `connectTelegram` again, then check the log line with `getWebhookInfo`: `last_error_message` tells you what Telegram saw.
- **Telegram says the bot is linked to another account.** Someone else sent `/start` first. Delete `OWNER_CHAT_ID` in Script Properties and send `/start` again.
- **Amounts show as 1,000 instead of Rp1.000.** Menu 1 sets the sheet to Indonesian format. Run it again, or File > Settings > Locale: Indonesia.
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

38 tests run the real `Code.gs` against fake Sheets, Telegram and Gmail, including the video's daily report numbers, matched line by line.
