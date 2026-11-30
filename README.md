# CraftSite — Real-Time Minecraft Event Showcase, Timer & Schedule

A responsive, Minecraft-themed web application featuring a real-time public dashboard (`/`) and a Firebase-protected Admin Panel (`/admin`). Every update made in `/admin` syncs immediately to all connected visitors via Cloud Firestore listeners.

---

## Features

- **Authentic Minecraft Visuals**: `Press Start 2P` + `VT323` pixel typography, beveled inventory GUI windows, stone-to-hover-green 3D buttons, dirt/grass horizon, drifting pixel clouds, day/night sky lever (sun vs. moon & twinkling stars), torch-flicker headings, block-breaking click particles, and optional toggleable ambient Web Audio pixel music.
- **Desktop & Mobile Layout**:
  - **Desktop**: Single rounded outer shell split into a **65% left column** (Image Showcase on top, Live Redstone Countdown Timer below) and a **35% full-height right column** (Book-and-Quill Quest Schedule).
  - **Mobile**: Stacks cleanly in order: **Image Showcase → Timer → Itinerary**.
- **Image Showcase**: Auto-playing carousel with pixel arrows, square dot indicators, `block-dissolve` or `fade` transitions, per-image captions, lazy-loaded images, and click-to-fullscreen lightbox.
- **Live 24-Hour Redstone Countdown**: Redstone-lamp glowing `HH:MM:SS` digits, emptying green Minecraft XP bar, database-synced `endTimestamp`, and a **TNT explosion + `TIME'S UP!`** animation at `00:00:00`.
- **Book & Quill Itinerary**: Vertical schedule timeline with Minecraft item icons, automatic clock-based highlighting (or admin override) for **Happening Now** (glowing border) and **Completed** (faded + checkmark).
- **Protected Admin Panel (`/admin`)**:
  - Firebase Email/Password authentication + in-dashboard **Change Password** form
  - Multi-image drag-and-drop upload to Firebase Storage, inline caption/alt editing, drag-to-reorder, delete, and preview
  - Full timer control (HH/MM/SS duration, Start, Pause, Resume, Reset, `-1h`/`-15m`/`-5m`/`-1m`/`+1m`/`+5m`/`+15m`/`+1h`, exact end date & time)
  - Schedule CRUD with visual icon picker and drag-to-reorder
  - Minecraft **"Achievement Get!"** toast notifications

---

## Step-by-Step Firebase Setup

### 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Add project**.
2. Name your project (for example, `craftsite-live`) and finish the wizard.

### 2. Enable Authentication & Create the Admin User
1. In your Firebase project sidebar, open **Build → Authentication** and click **Get started**.
2. Under **Sign-in method**, enable **Email/Password** and click **Save**.
3. Open the **Users** tab and click **Add user**:
   - **Email**: `admin@craftsite.com`
   - **Password**: `Creeper@2026!`
4. Copy the **User UID** shown in the Users table (you will paste this into the security rules in Step 5).
   > **Tip:** Once signed into `/admin`, you can change this password anytime under **Account & Settings → Change Admin Password**.

### 3. Enable Cloud Firestore & Cloud Storage
1. Open **Build → Firestore Database**, click **Create database**, choose **Start in production mode**, and pick your nearest region.
2. Open **Build → Storage**, click **Get started**, choose **Start in production mode**, and finish setup.

### 4. Register a Web App & Add Config
1. Go to **Project Settings** (gear icon) → **General** → **Your apps** → click the **Web (`</>`)** icon.
2. Register the app and copy the `firebaseConfig` values.
3. In this project root, copy `.env.example` to `.env.local` and paste your values:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
   VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef123456
   ```

### 5. Deploy Security Rules (Public Read, Admin-UID-Only Write)
1. Open `firestore.rules` and `storage.rules` in the project root.
2. Replace `YOUR_ADMIN_UID` with the exact UID you copied in Step 2:
   ```text
   return request.auth != null && request.auth.uid == "YOUR_ADMIN_UID";
   ```
3. Publish the rules either by pasting them into the Firebase Console (**Firestore → Rules** and **Storage → Rules**) or via the Firebase CLI:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy --only firestore:rules,storage
   ```

---

## Local Development

```bash
npm install
npm run dev
```

- Public view: `http://localhost:5173/`
- Admin panel: `http://localhost:5173/admin`

> **Note:** Until `.env.local` is configured, the public page runs in **Preview Mode** using built-in sample slides and quests so you can inspect the theme immediately.

---

## Free Deployment Options

### Option A: Deploy to Firebase Hosting (Free Spark Plan)
```bash
npm run build
firebase deploy
```
`firebase.json` is already configured with `dist` as the public folder and SPA rewrites so `/admin` works on page refresh.

### Option B: Deploy to Vercel (Free Hobby Plan)
1. Push your repository to GitHub (`.env.local` is gitignored).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. In **Project Settings → Environment Variables**, add all six `VITE_FIREBASE_*` keys from `.env.local`.
4. Deploy! `vercel.json` already routes `/admin` cleanly to `index.html`.
