# OrgDirSL — Organization Directory Platform

A web platform for discovering trusted organizational websites, inspired by the iOS App Store / Google Play Store layout.

## Quick Start

### Development (two terminals)

**Terminal 1 — Backend:**
```bash
cd server
cp .env.example .env          # edit JWT_SECRET for production
npm install
npm run seed                  # creates DB + default admin
npm run dev                   # starts on port 5000
```

**Terminal 2 — Frontend:**
```bash
cd orgdir
npm install
npm start                     # starts on port 3000, proxies /api → 5000
```

Open http://localhost:3000

### Admin Login
- URL: http://localhost:3000/admin
- Username: `admin`
- Password: `admin123`

---

## Production (single server)

```bash
cd orgdir && npm run build    # build React into orgdir/build/
cd ../server
NODE_ENV=production npm start # serves API + static files on port 5000
```

---

## Docker

```bash
docker build -t orgdirsl .
docker run -p 8080:8080 -e JWT_SECRET=your_secret orgdirsl
```

---

## Deploy to Render / Railway

### Render
1. Create a **Web Service**, connect this repo
2. **Root directory:** `server`
3. **Build command:** `cd ../orgdir && npm install && npm run build && cd ../server && npm install && node seed.js`
4. **Start command:** `node index.js`
5. Set env vars: `NODE_ENV=production`, `JWT_SECRET=<strong_secret>`, `PORT=10000`

### Railway
1. Connect repo → New Project → Deploy from GitHub
2. Add env vars: `NODE_ENV=production`, `JWT_SECRET=<strong_secret>`
3. Set start command: same as Render

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | — | Health check |
| GET | `/api/organizations` | — | List orgs (supports ?q, ?category, ?location, ?sort, ?verified, ?featured) |
| GET | `/api/organizations/featured` | — | Featured orgs |
| GET | `/api/organizations/locations` | — | Distinct locations |
| GET | `/api/organizations/:id` | — | Single org |
| POST | `/api/organizations` | ✅ Admin | Create org |
| PUT | `/api/organizations/:id` | ✅ Admin | Update org |
| PATCH | `/api/organizations/:id/verify` | ✅ Admin | Toggle verified |
| DELETE | `/api/organizations/:id` | ✅ Admin | Delete org |
| GET | `/api/categories` | — | All categories with counts |
| GET | `/api/categories/:id` | — | Single category |
| GET | `/api/reviews/:orgId` | — | Reviews for org |
| POST | `/api/reviews/:orgId` | — | Submit review |
| DELETE | `/api/reviews/:id` | ✅ Admin | Delete review |
| POST | `/api/auth/login` | — | Admin login → JWT |
| POST | `/api/auth/change-password` | ✅ Admin | Change password |
| GET | `/api/stats` | — | Platform statistics |

---

## Project Structure

```
├── orgdir/          # React frontend (TypeScript)
│   └── src/
│       ├── api/     # API client
│       ├── components/
│       ├── hooks/
│       └── pages/
├── server/          # Express backend
│   ├── routes/      # organizations, categories, reviews, auth, stats
│   ├── middleware/  # JWT auth
│   ├── db.js        # SQLite schema
│   ├── seed.js      # Initial data + admin user
│   └── index.js     # Entry point
├── Dockerfile
└── README.md
```
