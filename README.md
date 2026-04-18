<<<<<<< HEAD
# GreyHair.in — Complete Setup & Deployment Guide

Science-backed grey hair reversal platform.
Stack: Next.js (frontend) · Node/Express (backend) · MongoDB (database)

---

## FOLDER STRUCTURE

```
greyhair/
├── frontend/               ← Next.js app
│   ├── pages/
│   │   ├── index.js        ← Homepage (SEO + all sections)
│   │   ├── book.js         ← Appointment booking (3-step form)
│   │   ├── login.js        ← Login + Signup
│   │   ├── dashboard.js    ← Admin panel
│   │   ├── _app.js
│   │   └── _document.js
│   ├── styles/
│   │   ├── globals.css
│   │   └── Home.module.css
│   ├── public/
│   │   ├── sitemap.xml     ← Submit to Google Search Console
│   │   └── robots.txt
│   ├── package.json
│   ├── next.config.js
│   ├── vercel.json         ← Vercel deployment config
│   └── .env.local.example
│
└── backend/                ← Express API
    ├── models/
    │   ├── User.js         ← Email + phone auth, roles
    │   └── Appointment.js  ← Full booking schema
    ├── routes/
    │   ├── auth.js         ← /api/auth/register, /login, /me
    │   ├── appointments.js ← /api/appointments (CRUD)
    │   └── admin.js        ← /api/admin/users, /stats
    ├── middleware/
    │   └── auth.js         ← JWT verify, admin guard
    ├── scripts/
    │   └── seedAdmin.js    ← Creates first admin account
    ├── server.js
    ├── package.json
    ├── render.yaml         ← Render.com deployment config
    └── .env.example
```

---

## STEP 1 — INSTALL PREREQUISITES

Make sure you have:
- Node.js v18+ → https://nodejs.org
- MongoDB (local) → https://www.mongodb.com/try/download/community
  OR skip local MongoDB and use MongoDB Atlas free tier (recommended)
- Git → https://git-scm.com

---

## STEP 2 — SET UP THE BACKEND

```bash
cd greyhair/backend
npm install
```

Create your environment file:
```bash
cp .env.example .env
```

Open `.env` and set:
```
MONGO_URI=mongodb://localhost:27017/greyhair
JWT_SECRET=any_long_random_string_here
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@greyhair.in
ADMIN_PASSWORD=YourStrongPassword123
ADMIN_NAME=Abhishek G
```

Create the first admin account:
```bash
npm run seed:admin
```

Start the backend server:
```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
```

Test it: open http://localhost:5000/health → should return `{"status":"ok"}`

---

## STEP 3 — SET UP THE FRONTEND

```bash
cd greyhair/frontend
npm install
```

Create your environment file:
```bash
cp .env.local.example .env.local
```

The default value is:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

Open http://localhost:3000 — your site is running!

---

## STEP 4 — TEST EVERYTHING

1. Homepage → http://localhost:3000
2. Book appointment → http://localhost:3000/book
3. Login as admin → http://localhost:3000/login
   - Email: admin@greyhair.in
   - Password: (what you set in .env)
4. Admin dashboard → http://localhost:3000/dashboard
   - See all appointments and users

---

## STEP 5 — DEPLOY TO PRODUCTION

### BACKEND → Render.com (Free)

1. Go to https://render.com → Sign up free
2. Click "New" → "Web Service"
3. Connect your GitHub repo
4. Select the `backend` folder as root
5. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `Node`
6. Add environment variables in Render dashboard:
   - `MONGO_URI` → your Atlas connection string (see below)
   - `JWT_SECRET` → a long random string
   - `FRONTEND_URL` → https://greyhair.in
   - `NODE_ENV` → production
7. Deploy → note your URL e.g. `https://greyhair-api.onrender.com`

### MONGODB ATLAS (Free Cloud DB)

1. Go to https://cloud.mongodb.com → Sign up free
2. Create a free cluster (M0)
3. Create a database user (username + password)
4. Whitelist all IPs: `0.0.0.0/0`
5. Click "Connect" → "Drivers" → copy the connection string
6. Replace `<password>` with your DB user password
7. Paste this as `MONGO_URI` in Render

### FRONTEND → Vercel (Free)

1. Go to https://vercel.com → Sign up free
2. Import your GitHub repo
3. Set root directory to `frontend`
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL` → your Render backend URL
5. Deploy → Vercel gives you a `*.vercel.app` URL
6. Add your custom domain `greyhair.in` in Vercel settings

---

## STEP 6 — CONNECT YOUR DOMAIN

1. Go to your domain registrar (GoDaddy / Namecheap / etc.)
2. Set DNS records:
   - A Record: `@` → Vercel's IP (shown in Vercel domain settings)
   - CNAME: `www` → `cname.vercel-dns.com`
   - CNAME: `api` → your Render URL (for api.greyhair.in)
3. Wait 15–60 mins for DNS propagation

---

## STEP 7 — SEO SETUP (CRITICAL)

### Google Search Console

1. Go to https://search.google.com/search-console
2. Add property → Domain → `greyhair.in`
3. Verify ownership (add TXT record to DNS)
4. Submit sitemap: `https://greyhair.in/sitemap.xml`
5. Request indexing on homepage

### Google Analytics (Optional)

1. Go to https://analytics.google.com
2. Create GA4 property
3. Copy your Measurement ID (G-XXXXXXXXXX)
4. Add to `_document.js` in the `<Head>` section:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## API REFERENCE

### Auth
| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | /api/auth/register | name, email, phone, password | None |
| POST | /api/auth/login | email, password | None |
| GET | /api/auth/me | — | Bearer token |

### Appointments
| Method | Endpoint | Body | Auth |
|--------|----------|------|------|
| POST | /api/appointments | name, email, phone, age, greyLevel, date, time | Optional |
| GET | /api/appointments | — | Bearer token |
| PATCH | /api/appointments/:id | status, doctorNotes | Admin only |
| DELETE | /api/appointments/:id | — | Admin only |

### Admin
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | /api/admin/users | Admin only |
| GET | /api/admin/stats | Admin only |
| PATCH | /api/admin/users/:id/role | Admin only |

---

## COMMON ISSUES

**"Cannot connect to MongoDB"**
→ Make sure MongoDB is running locally: `mongod`
→ Or check your Atlas connection string in `.env`

**"CORS error in browser"**
→ Check `FRONTEND_URL` in backend `.env` matches your frontend URL exactly

**"401 Unauthorized on dashboard"**
→ Run `npm run seed:admin` again
→ Log out and log back in — JWT may have expired

**"Site not indexed on Google"**
→ Submit sitemap in Search Console
→ Check robots.txt is accessible at greyhair.in/robots.txt
→ Google indexing can take 3–14 days after submission

---

## KEYWORDS THIS SITE TARGETS

Primary (homepage H1/H2):
- how to reverse grey hair
- how to stop grey hair
- how to prevent grey hair
- can grey hair be reversed
- how to stop premature greying of hair

Secondary (problem/solution sections):
- grey hair causes
- premature grey hair reasons
- grey hair treatment India
- how to make grey hair black naturally

FAQ targets (structured data for AI search):
- Can grey hair be reversed?
- What causes premature grey hair?
- How to stop grey hair naturally?

---

## CONTACT

Founder: Abhishek G
Phone: 8970521088
Location: Indiranagar, Bengaluru
Domain: https://greyhair.in
=======
# Grey-hair
Full-stack hair care platform with booking, admin dashboard, and AI support
>>>>>>> 6edf57d698d9d6762e4afec650f39fc6e460f408
