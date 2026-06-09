# RestaurantOS · AI COO Dashboard

A production-ready AI Chief Operating Officer for multi-branch restaurant management. Built with React, powered by a custom AI engine — no external AI API required.

## What it does

Ask natural language questions like:
- "Which branch is underperforming today?"
- "Why did sales drop yesterday?"
- "Which products should we promote?"
- "Which branches have inventory risks?"
- "Give me a full executive briefing"

The AI engine reads sales, inventory, staff schedules, and complaint data to give structured, actionable business recommendations.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Recharts |
| AI engine | Custom rule-based NLP (no API needed) |
| Data | JS constants (swap for Supabase in production) |
| Deployment | Vercel |

---

## Step-by-step: Run locally

### Prerequisites
- Node.js 18+ installed → https://nodejs.org
- Git installed → https://git-scm.com

### 1. Clone or download

```bash
git clone https://github.com/YOUR_USERNAME/restaurant-coo.git
cd restaurant-coo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm start
```

Open http://localhost:3000 — the app loads instantly, no API keys needed.

---

## Step-by-step: Deploy to Vercel (free)

### Option A — Via Vercel CLI (recommended)

```bash
# 1. Install Vercel CLI globally
npm install -g vercel

# 2. Login (creates free account if you don't have one)
vercel login

# 3. Deploy from the project root
vercel

# Follow the prompts:
#   Set up and deploy? → Yes
#   Which scope? → Your username
#   Link to existing project? → No
#   Project name? → restaurant-coo (or anything)
#   Directory? → ./ (press Enter)
#   Override settings? → No

# 4. Production deploy
vercel --prod
```

Your app is live at `https://restaurant-coo-YOUR_ID.vercel.app`

### Option B — Via GitHub + Vercel dashboard

1. Push your code to a GitHub repo:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/restaurant-coo.git
git push -u origin main
```

2. Go to https://vercel.com → "Add New Project"
3. Import your GitHub repo
4. Leave all settings as default (Vercel auto-detects Create React App)
5. Click Deploy

Done. Every `git push` auto-deploys.

---

## Project structure

```
src/
├── data/
│   └── restaurantData.js     ← All restaurant data (swap for API calls here)
├── utils/
│   └── aiEngine.js           ← AI intent detection + response generation
├── hooks/
│   └── useChat.js            ← Chat state management
├── components/
│   ├── App.jsx               ← Root layout
│   ├── Sidebar.jsx           ← KPIs, alerts, quick questions
│   ├── ChatMessage.jsx       ← Message bubbles
│   ├── WelcomeScreen.jsx     ← Initial empty state
│   ├── ResponseRenderers.jsx ← Visual response cards per intent
│   └── UIComponents.jsx      ← Shared Badge, StatCard, MiniBar
```

---

## Connect real data (production upgrade)

### 1. Install Supabase client
```bash
npm install @supabase/supabase-js
```

### 2. Create a `.env` file
```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Replace data constants in `src/data/restaurantData.js`
```js
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.REACT_APP_SUPABASE_URL, process.env.REACT_APP_SUPABASE_ANON_KEY);

export async function fetchSalesData() {
  const { data } = await supabase.from("sales").select("*").eq("date", new Date().toISOString().split("T")[0]);
  return data;
}
```

### Supabase tables to create
```sql
create table sales (branch text, date date, revenue numeric);
create table inventory (branch text, item text, level_pct int);
create table staff (branch text, date date, scheduled int, present int);
create table complaints (branch text, type text, created_at timestamptz);
```

---

## Customise for your business

1. **Change branch names** → edit `BRANCHES` in `restaurantData.js`
2. **Update KPIs** → edit the data constants in `restaurantData.js`
3. **Add new question types** → add a pattern to `INTENTS` in `aiEngine.js`, write a `build___Response()` function, add a renderer in `ResponseRenderers.jsx`
4. **Change restaurant name** → search for "Al-Bayt" across the codebase

---

## License
MIT — free to use, modify, and deploy.
