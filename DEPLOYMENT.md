# 📦 StuVerse — Deployment Report

> A complete, step-by-step playbook to take StuVerse from zero to a public PWA.

## Phase 1 — Local Verification

```bash
npm install
cp .env.local.example .env.local
# fill in the values
npm run dev
```

Visit `http://localhost:3000`. Tick off:

- [ ] Hero 3D scene loads (floating books, graduation cap, neon sphere).
- [ ] Theme toggle switches Dark ↔ Light without flash.
- [ ] You can sign up via Email/Password and via Google.
- [ ] `/marketplace/new` lets you list a book (Open Library ISBN autofill works).
- [ ] `/accommodation/new` posts a stay listing with amenities.
- [ ] The Gemini chat (bottom-right) replies meaningfully.
- [ ] The browser shows an install icon in the URL bar (PWA detected).

## Phase 2 — Push to GitHub

```bash
git init && git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<you>/stuverse.git
git push -u origin main
```

## Phase 3 — Provision Cloud Services

### 3.1 MongoDB Atlas
1. <https://cloud.mongodb.com> → free M0 cluster.
2. **Database Access** → add user.
3. **Network Access** → `0.0.0.0/0`.
4. **Connect → Drivers** → copy URI → replace `<password>` and add `/stuverse`.

### 3.2 Google OAuth
1. <https://console.cloud.google.com/apis/credentials>
2. Create OAuth client (Web app).
3. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://<your-vercel-domain>/api/auth/callback/google`
4. Copy Client ID + Secret.

### 3.3 Gemini API Key
1. <https://aistudio.google.com> → **Get API key** → **Create API key**.
2. Copy the key.

## Phase 4 — Vercel Deployment

1. <https://vercel.com> → **Add New → Project** → import GitHub repo.
2. Framework preset = **Next.js** (auto). Keep defaults.
3. **Environment Variables** (Production + Preview + Development):

   | Variable | Where to get |
   |---|---|
   | `MONGODB_URI` | MongoDB Atlas connection string |
   | `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
   | `NEXTAUTH_URL` | `https://<your-app>.vercel.app` |
   | `GOOGLE_CLIENT_ID` | Google Cloud Console |
   | `GOOGLE_CLIENT_SECRET` | Google Cloud Console |
   | `GEMINI_API_KEY` | Google AI Studio |

4. Click **Deploy** — Vercel runs `next build` and ships in ~2 minutes.

## Phase 5 — Post-Launch Verification

| Check | How |
|---|---|
| Site loads | Visit your Vercel URL |
| Auth | Sign in with Google + email |
| DB write | Create a marketplace listing → refresh page |
| Open Library | Type "9780262033848" in the ISBN field → cover auto-loads |
| Gemini AI | Ask the chat: *"Make a 7-day study plan for Operating Systems"* |
| PWA Install | Chrome URL bar shows install icon, or use the floating "Install StuVerse" button |
| Lighthouse | Run audit → PWA score should be ≥ 90 |

## Phase 6 — Optional Hardening

- Add a custom domain in Vercel → **Settings → Domains**.
- Enable **Vercel Analytics** for free traffic insights.
- Tighten MongoDB IP allowlist to Vercel's static IPs (Pro plan only).
- Add rate limiting to `/api/chat` to protect your Gemini quota.
- Replace placeholder PWA icons with branded ones at 192×192 and 512×512.
