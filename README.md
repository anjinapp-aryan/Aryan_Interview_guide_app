# 🎯 Leadership Interview Prep Kit

A polished React app to help candidates prepare for management & leadership interviews. Notes are saved automatically in your browser.

---

## 📁 Project Structure

```
leadership-prep/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          ← Main app layout + progress tracking
│   ├── QuestionCard.jsx ← Individual question with tip + notes
│   ├── questions.js     ← All questions data (easy to edit!)
│   ├── index.js         ← React entry point
│   └── index.css        ← Global styles
├── vercel.json          ← Vercel deployment config
└── package.json
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm start
# → Opens http://localhost:3000
```

---

## ☁️ Deploy to Vercel (Free)

### Option A — GitHub + Vercel (Recommended)

**Step 1: Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
# Create a new repo at github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/leadership-prep.git
git push -u origin main
```

**Step 2: Deploy on Vercel**
1. Go to [vercel.com](https://vercel.com) → Sign up free (use GitHub login)
2. Click **"Add New Project"**
3. Import your GitHub repo
4. Vercel auto-detects Create React App — just click **"Deploy"**
5. ✅ Your app is live at `https://leadership-prep.vercel.app`

Every `git push` auto-deploys — no extra steps needed.

---

### Option B — Vercel CLI (No GitHub needed)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Build the app
npm run build

# 3. Deploy
vercel

# Follow the prompts — takes ~30 seconds
```

---

## ✏️ Customizing Questions

Edit `src/questions.js` to add, remove, or modify questions:

```js
{
  category: "Your Category",
  emoji: "🎯",
  items: [
    {
      q: "Your interview question here?",
      tip: "Coaching tip for answering this question.",
      follow: "Likely follow-up question the interviewer will ask.",
    },
  ],
},
```

---

## 💾 Notes Persistence

Notes are saved automatically to **localStorage** — they persist across browser sessions on the same device. No backend or account needed.

To clear all notes: click the "Reset all notes" button at the bottom of the app.

---

## 🛠️ Built With

- [React 18](https://react.dev/)
- [Create React App](https://create-react-app.dev/)
- localStorage for note persistence
- Google Fonts (Playfair Display + Lora)
