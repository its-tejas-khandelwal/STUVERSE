# 🚀 StuVerse — The Student Universe

An all-in-one Next.js 14 student platform: **PYQs & notes · second-hand book marketplace · accommodation & roommate finder · Gemini-powered AI study assistant**, fully responsive, PWA-installable, with rich Three.js 3D and Framer Motion animations.

![Stack](https://img.shields.io/badge/Next.js-14-black?logo=next.js) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb) ![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8) ![Gemini](https://img.shields.io/badge/Gemini-2.5--Flash-4285F4)

---

## ✨ Features

- **3D Hero** with floating books, graduation cap and mouse-reactive distort sphere (React Three Fiber + drei).
- **Dark / Light mode** with a unique palette: Deep Midnight Purple + Neon Cyan + Vivid Magenta (dark) vs Frosted Glass over Lilac + Mint aurora (light).
- **PWA**: Custom animated "Install StuVerse" button listening to `beforeinstallprompt`, offline-ready service worker via `next-pwa`.
- **Auth**: NextAuth with Google OAuth + Email/Password (bcrypt).
- **Live Database**: MongoDB + Mongoose, real CRUD for books, accommodations and PYQs.
- **Live book data**: Open Library API integration — type an ISBN/title and auto-fill cover, author, year.
- **AI Assistant**: Floating Framer Motion chat window powered by `@google/genai` (Gemini 2.5 Flash).
- **Heavy animations**: Stagger fades, gradient backgrounds, neon glows, spring transitions everywhere.
- **Mobile-first**: Touch-friendly, collapsible navigation, resizable 3D canvas.

---

## 🧰 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) + React 18 |
| Database | MongoDB + Mongoose |
| Auth | NextAuth.js (Google + Credentials) |
| Styling | Tailwind CSS + `next-themes` |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei` |
| Animations | `framer-motion` |
| AI | `@google/genai` (Gemini 2.5 Flash) |
| PWA | `next-pwa` |

---

## ⚡ Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Copy env template & fill in your secrets
cp .env.local.example .env.local

# 3. Run dev server
npm run dev
# → http://localhost:3000
```

### Environment Variables

```env
MONGODB_URI=mongodb+srv://...
NEXTAUTH_SECRET=long_random_string   # openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GEMINI_API_KEY=...
```

---

## 🔑 How to Get Your Free Gemini API Key

1. Go to **Google AI Studio** → <https://aistudio.google.com>
2. Sign in with your Google account.
3. Click **"Get API key"** in the left-hand navigation.
4. Click **"Create API key"** → choose to create it in a new project.
5. Copy the generated key. *Gemini 2.5 Flash is on a generous Free Tier (15 requests/min, 1,000 requests/day) — perfect for StuVerse.*
6. Paste into `.env.local`:
   ```env
   GEMINI_API_KEY=your_copied_key_here
   ```

---

## 🗄 How to Set Up MongoDB Atlas (Free)

1. Go to <https://cloud.mongodb.com> and create a free account.
2. Create a new **M0 (Free) cluster**.
3. Under **Database Access**, add a new user with a strong password.
4. Under **Network Access**, click **Add IP Address** → `0.0.0.0/0` (allow from anywhere, fine for dev/Vercel).
5. Click **Connect → Drivers** on your cluster → copy the connection string.
6. Replace `<password>` with your DB user password, append `/stuverse` as the DB name.
7. Paste into `.env.local` as `MONGODB_URI`.

---

## 🔐 How to Set Up Google OAuth

1. Go to <https://console.cloud.google.com/apis/credentials>.
2. Create a new project (or pick an existing one).
3. **OAuth consent screen** → External → fill app name + your email.
4. **Credentials → Create Credentials → OAuth Client ID → Web application.**
5. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (local)
   - `https://<your-vercel-domain>/api/auth/callback/google` (production)
6. Copy Client ID + Client Secret to `.env.local`.

---

## 🚀 Full Deployment Report (Vercel)

### 1. Preparation — Push to GitHub
```bash
git init
git add .
git commit -m "Initial StuVerse deployment"
git branch -M main
git remote add origin https://github.com/<you>/stuverse.git
git push -u origin main
```

### 2. Database — MongoDB Atlas
- Follow the Atlas section above.
- Whitelist `0.0.0.0/0` so Vercel's edge functions can connect.
- Copy your `MONGODB_URI` connection string.

### 3. Hosting Platform — Import to Vercel
1. Go to <https://vercel.com> → sign in with GitHub.
2. Click **Add New → Project** → import your `stuverse` repo.
3. Framework preset is auto-detected as **Next.js**. Keep defaults.

### 4. Environment Variables (in Vercel dashboard)
Inside the project page → **Settings → Environment Variables**, add:

| Key | Value |
|---|---|
| `MONGODB_URI` | from MongoDB Atlas |
| `NEXTAUTH_SECRET` | run `openssl rand -base64 32` |
| `NEXTAUTH_URL` | your live domain, e.g. `https://stuverse.vercel.app` |
| `GOOGLE_CLIENT_ID` | from Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | from Google Cloud Console |
| `GEMINI_API_KEY` | from Google AI Studio |

> Make sure the env variables are applied to **Production, Preview, and Development** environments.

### 5. Build & Launch
1. Click **Deploy** — Vercel runs `next build` automatically.
2. First build takes ~2 minutes. When done you'll get a live URL like `https://stuverse.vercel.app`.
3. **Verify the PWA**:
   - Open the URL on Chrome (desktop or Android).
   - Look at the URL bar — you should see an **Install icon**, OR the custom **"Install StuVerse"** button bottom-left.
   - Click it — the app installs natively. Reopen it from your home screen / launcher.
4. **Verify the AI**: Click the floating chat bubble bottom-right and say *"Make me a 7-day study plan for DBMS"*.

### 6. Post-deploy Checklist
- ✅ Add your Vercel domain to Google OAuth Authorized Redirect URIs.
- ✅ Replace `public/icons/icon-192.png` and `icon-512.png` with your brand icons.
- ✅ Hit `/api/listings` once after deploy — first cold-start creates the Mongo collection.
- ✅ Test sign-up, list a book, post accommodation, chat with AI.

---

## 📂 Project Structure

```
stuverse/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.js
│   │   ├── auth/register/route.js
│   │   ├── books/search/route.js
│   │   ├── chat/route.js                  # Gemini
│   │   ├── listings/route.js
│   │   └── listings/[id]/route.js
│   ├── auth/signin/page.jsx
│   ├── auth/signup/page.jsx
│   ├── marketplace/page.jsx
│   ├── marketplace/new/page.jsx
│   ├── accommodation/page.jsx
│   ├── accommodation/new/page.jsx
│   ├── notes/page.jsx
│   ├── notes/new/page.jsx
│   ├── globals.css
│   ├── layout.jsx
│   ├── providers.jsx
│   └── page.jsx
├── components/
│   ├── AIAssistant.jsx
│   ├── Footer.jsx
│   ├── Hero3D.jsx
│   ├── InstallButton.jsx
│   ├── ListingCard.jsx
│   ├── Navbar.jsx
│   └── ThemeToggle.jsx
├── lib/
│   ├── authOptions.js
│   └── dbConnect.js
├── models/
│   ├── Listing.js
│   └── User.js
├── public/
│   ├── icons/
│   ├── manifest.json
│   └── robots.txt
├── .env.local.example
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

---

## 📝 License

MIT — free for personal & commercial use. Built with ❤️ for students everywhere.
