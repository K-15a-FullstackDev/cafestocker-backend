# CafeStocker — Backend

Inventory API for small cafes: track items, set low-stock thresholds, and send SMS alerts when quantities drop.  
**Stack:** Node.js (Express), MySQL, Twilio SMS, Dotenv, CORS.

## Features

- CRUD for inventory items (name, SKU, quantity, threshold, unit)
- Low-stock SMS alerts via **Twilio** when `quantity <= threshold`
- Simple health check endpoint for uptime monitors
- MySQL connection pool with `mysql2/promise`
- Minimal dependencies (Express, CORS, Dotenv) to reflect 2020 style

## Tech

- **Runtime:** Node.js (Express)
- **DB:** MySQL (ClearDB on Heroku compatible)
- **SMS:** Twilio (trial works with verified numbers)
- **Env:** `.env` (dotenv)
- **Dev:** nodemon

---

## 📁 Project Structure

cafestocker-backend/
├─ server.js
├─ .env # env vars
├─ .gitignore
├─ package.json
└─ src/
├─ db/
│ └─ pool.js # MySQL pool (mysql2/promise)
├─ routes/
│ ├─ test.js # /test/db-ping
│ └─ items.js # /items CRUD
└─ services/
└─ alerts.js # Twilio SMS sender
