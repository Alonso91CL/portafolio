# Make.com Scenario Setup Guide — Chat CV Assistant

If the blueprint JSON import fails, follow this guide to build the scenario manually.

## Overview

The scenario receives messages from the portfolio chat, processes them with Gemini AI, and follows a multi-step scheduling flow:

1. **Pre-chat**: Frontend collects user name + email before any message
2. **Greeting**: On first call (`__init__`), Gemini generates a personalized greeting
3. **Q&A**: Normal conversation uses `intent: "reply"`
4. **Schedule request**: User requests a time → AI validates business hours (Mon-Fri 9-18, 30-min blocks) → `intent: "schedule"`
5. **Availability check**: Make searches Google Calendar for the 30-min window
   - **Free**: Responds PROPOSING the time (asks user to confirm), `action: "propose"`
   - **Busy**: Responds with conflict message, `action: "alternatives"`
6. **Confirmation**: User confirms → AI returns `intent: "confirm"` → Make re-checks → creates event in Detail mode → responds with confirmation

## Webhook Payload

The frontend sends this payload structure:

```json
{
  "message": "user text or __init__ for greeting",
  "sessionId": "session_xxx",
  "userName": "Juan",
  "userEmail": "juan@email.com",
  "userPhone": "+569...",
  "lastAction": null,
  "lastProposedDate": null,
  "lastProposedTime": null
}
```

## Modules Needed

### 1. Webhook — Custom Webhook
- Add module: **Webhooks > Custom Webhook**
- Click **Create a webhook**
- After creating, call the webhook URL with a sample payload to auto-detect:
  ```json
  {
    "message": "__init__",
    "sessionId": "test_123",
    "userName": "Juan",
    "userEmail": "juan@email.com",
    "userPhone": "",
    "lastAction": null,
    "lastProposedDate": null,
    "lastProposedTime": null
  }
  ```
- Copy the webhook URL — this goes into your `PUBLIC_CHAT_WEBHOOK_URL` env variable
> **Important**: All fields are **top-level** (not under `data`). Use `{{1.userName}}`, `{{1.lastAction}}`, etc.

### 2. Google Gemini AI — Simple Text Prompt
- Add module: **Google Gemini AI > Simple Text Prompt** (no API key needed)
- Model: `gemini-2.5-flash`
- You can also map `userName`, `userEmail`, `lastAction`, `lastProposedDate`, `lastProposedTime` into the prompt text. The prompt file already references them via `{{1.fieldName}}`.

**Prompt file** (copy from `.docs/gemini-prompt.txt`):
```
Eres un asistente virtual especializado que representa a Germán Alonso Figueroa Fernández...
```
> The full prompt is maintained in `.docs/gemini-prompt.txt`. Copy its content when setting up.

### 3. JSON — Parse JSON
- Add module: **JSON > Parse JSON**
- Data structure: `intent` (text), `message` (text), `structuredData` (collection) with sub-fields: `name`, `email`, `phone`, `summary`, `reason`, `proposedDate`, `proposedTime`
- Map `JSON string` → `{{2.result}}`

### 4. Router 1 — Intent Router
- Add module: **Flow Control > Router**
- Routes (in order):

**Route 1 — Greeting** (filter: `{{3.intent}}` = `greeting`)
- Inside: **Webhooks > Webhook Response**
  - Body: `{"reply": "{{3.message}}", "action": "greeting", "sessionId": "{{1.sessionId}}"}`

**Route 2 — Reply** (filter: `{{3.intent}}` = `reply`)
- Inside: **Webhooks > Webhook Response**
  - Body: `{"reply": "{{3.message}}", "action": "reply", "sessionId": "{{1.sessionId}}"}`

**Route 3 — Schedule** (filter: `{{3.intent}}` = `schedule`)
- Inside, add these modules in order:

#### 4a. Google Calendar > Search Events (id 8)
- Calendar ID: `german.figueroa.f@gmail.com`
- Time Min: `{{parseDate(3.structuredData.proposedDate + "T" + 3.structuredData.proposedTime + ":00"; "YYYY-MM-DDTHH:mm:ss"; "America/Santiago")}}`
- Time Max: `{{addMinutes(parseDate(3.structuredData.proposedDate + "T" + 3.structuredData.proposedTime + ":00"; "YYYY-MM-DDTHH:mm:ss"; "America/Santiago"); 30)}}`
- Single Events: `true`, Max results: `1`

#### 4b. Router 2 — Available / Busy (id 9)
- After Search Events, add another Router:

**Route 3a — Available** (filter: `{{8.total}}` = `0`)
1. **Webhooks > Webhook Response** — PROPOSE time, do NOT create event yet
   - Body: `{"reply": "{{3.message}}", "action": "propose", "sessionId": "{{1.sessionId}}", "proposedDate": "{{3.structuredData.proposedDate}}", "proposedTime": "{{3.structuredData.proposedTime}}"}`

**Route 3b — Busy** (filter: `{{8.total}}` > `0`)
1. **Webhooks > Webhook Response** — suggest alternatives
   - Body: `{"reply": "Lo siento, el {{3.structuredData.proposedDate}} a las {{3.structuredData.proposedTime}} ya está ocupado. ¿Podrías proponer otro horario? (Lunes a viernes, 9:00-18:00 Chile, bloques de 30 min)", "action": "alternatives", "sessionId": "{{1.sessionId}}"}`

**Route 4 — Confirm** (filter: `{{3.intent}}` = `confirm`)
- Inside, add these modules in order:

#### 4c. Google Calendar > Search Events (id 12 — re-check availability)
- Same configuration as 4a. Calendar ID, Time Min, Time Max with the same expressions.
- Single Events: `true`, Max results: `1`

#### 4d. Router 3 — Still Available / Now Busy (id 13)

**Route 4a — Still available** (filter: `{{12.total}}` = `0`)
1. **Google Calendar > Create an Event** (Mode: **Detail**)
   - Summary: `Reunión con {{3.structuredData.name}} - {{3.structuredData.summary}}`
   - Start: `{{parseDate(3.structuredData.proposedDate + "T" + 3.structuredData.proposedTime + ":00"; "YYYY-MM-DDTHH:mm:ss"; "America/Santiago")}}`
   - End: `{{addMinutes(parseDate(3.structuredData.proposedDate + "T" + 3.structuredData.proposedTime + ":00"; "YYYY-MM-DDTHH:mm:ss"; "America/Santiago"); 30)}}`
   - Description: `Nombre: {{3.structuredData.name}}\nEmail: {{3.structuredData.email}}\nTeléfono: {{3.structuredData.phone}}\nMotivo: {{3.structuredData.summary}}\nDetalle: {{3.structuredData.reason}}`
2. **Webhooks > Webhook Response** — confirm creation
   - Body: `{"reply": "{{3.message}}", "action": "scheduled", "sessionId": "{{1.sessionId}}", "meeting": {"summary": "{{6.summary}}", "start": "{{6.start}}", "end": "{{6.end}}"}}`

**Route 4b — Now busy** (filter: `{{12.total}}` > `0`)
1. **Webhooks > Webhook Response** — sorry, now taken
   - Body: `{"reply": "Lo siento, el horario {{3.structuredData.proposedDate}} a las {{3.structuredData.proposedTime}} ya fue tomado mientras confirmabas. ¿Podrías proponer otro horario?", "action": "conflict", "sessionId": "{{1.sessionId}}"}`

## Complete flow

```
Webhook (1) → Gemini (2) → Parse JSON (3) → Router 1 (4)
  ├── "greeting" → Webhook Response (11)
  ├── "reply" → Webhook Response (5)
  ├── "schedule" → Search Events (8) → Router 2 (9)
  │     ├── available ({{8.total}}=0): Webhook Response (14) → PROPOSE
  │     └── busy ({{8.total}}>0): Webhook Response (10) → alternatives
  └── "confirm" → Search Events (12) → Router 3 (13)
        ├── available ({{12.total}}=0): Create Event (6) → Webhook Response (7)
        └── busy ({{12.total}}>0): Webhook Response (15) → conflict
```

## Module ID reference

| id | Module | Purpose |
|----|--------|---------|
| 1 | Custom Webhook | Receives chat messages + user info |
| 2 | Gemini AI | Processes message, returns JSON intent |
| 3 | Parse JSON | Parses Gemini JSON output |
| 4 | Router 1 | Routes by intent (greeting/reply/schedule/confirm) |
| 11 | Webhook Response | Personalized greeting |
| 5 | Webhook Response | Normal Q&A reply |
| 8 | Search Events | Checks calendar availability |
| 9 | Router 2 | Routes schedule result (free vs busy) |
| 14 | Webhook Response | Proposes time to user (action: propose) |
| 10 | Webhook Response | Reports conflict, suggests alternatives |
| 12 | Search Events | Re-checks availability on confirm |
| 13 | Router 3 | Routes confirm result (still free vs now busy) |
| 6 | Create Event | Creates event in Detail mode |
| 7 | Webhook Response | Confirms event creation |
| 15 | Webhook Response | Reports slot taken during confirmation |

## Testing

1. Copy the webhook URL
2. In `.env`: `PUBLIC_CHAT_WEBHOOK_URL=https://hook.us2.make.com/...`
3. Full flow test:
   ```json
   {
     "message": "__init__",
     "sessionId": "test_123",
     "userName": "Juan",
     "userEmail": "juan@email.com",
     "userPhone": "",
     "lastAction": null,
     "lastProposedDate": null,
     "lastProposedTime": null
   }
   ```
   → Expects personalized greeting with `action: "greeting"`

   ```json
   {
     "message": "Quiero agendar una reunión el viernes a las 15:00",
     "sessionId": "test_123",
     "userName": "Juan",
     "userEmail": "juan@email.com",
     "userPhone": "",
     "lastAction": null,
     "lastProposedDate": null,
     "lastProposedTime": null
   }
   ```
   → AI validates Mon-Fri 9-18, returns `intent: "schedule"` → Make checks → if free, responds proposing

4. Expected flow:
   - `__init__`: Personalized greeting via `intent: "greeting"`
   - Schedule request: AI validates business hours → `intent: "schedule"` if valid
   - Make searches calendar → proposes time (action: "propose") or suggests alternatives ("alternatives")
   - User confirms: AI returns `intent: "confirm"` → Make re-checks → creates event or reports conflict

## Troubleshooting

- **Blueprint import fails**: Build manually using this guide
- **`{{8.total}}` / `{{12.total}}` filter not working**: Check the actual collection field name in Make's output panel after Search Events
- **Google Calendar modules need connection**: Authenticate when adding the modules
- **Router not routing**: Filter must be on the **first** module inside each route's flow
- **Event created without asking**: Make sure the schedule route (id 8→9→14/10) does NOT have Create Event; it only proposes. Creation is in confirm route (id 12→13→6→7)
- **Session mismatch**: Always use `{{1.sessionId}}` (top-level), NOT `{{1.data.sessionId}}`
