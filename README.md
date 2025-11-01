Sweet Shop Management System MVP

A full-stack TDD kata app for managing sweets inventory: User auth (JWT), CRUD for sweets (Node/Express/SQLite backend), SPA dashboard with purchase/restock (React frontend). Core features: Register/login, view/add/update/delete sweets, purchase (stock decreases, out-of-stock disable).

 Tech Stack
- Backend: Node.js + Express + SQLite (file-based DB) + JWT/Bcrypt for auth.
- Frontend: React (Create React App) + Axios for API calls + React Router.
- Testing: Jest + Supertest (backend API endpoints).
- TDD Process: Red-Green-Refactor commits (e.g., failing tests first, minimal code to pass).

Setup & Run Locally
1. Clone repo: `git clone https://github.com/Marthalamahithreddy/Sweet-Shop-Management-System-.git`
2. Backend:
   - `cd backend`
   - `npm install`
   - Add `.env`: `JWT_SECRET=your_secret_key` (any random string).
   - `npm start` 
3. Frontend (in new terminal):
   - `cd frontend`
   - `npm install`
   - `npm start` (runs ,proxies to backend).
4. Seed test data (run once in backend folder): `node -e "const db = require('./db'); db.run('INSERT OR IGNORE INTO sweets (name, category, price, quantity) VALUES (\"Gummy Bears\", \"Candy\", 1.5, 10), (\"Chocolate Bar\", \"Snack\", 2.0, 5)');"`
5. Open browser: localhost:3000 → Register (e.g., test@test.com/password) → Dashboard → Purchase sweets (stock updates!).

 Tests
Backend: Run `npm test` in backend folder. Coverage: ~70% (unit tests for auth/register, add sweet, purchase).
PASS  backend/api.test.js
 should register user (200ms)
 should add sweet with token (150ms)
Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
