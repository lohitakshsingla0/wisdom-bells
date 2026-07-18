# Wisdom Bells — Website (React + Vite)

Live-deployable site for Wisdom Bells Commerce Institute, Nabha.
Auto-deploys to GitHub Pages on every push to `main` (workflow included).

## Run locally
```bash
npm install
npm run dev        # open http://localhost:5173
```

## Deploy free on GitHub Pages
1. Create a new **public** repository on github.com (any name, no README).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Wisdom Bells website"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub: repo → Settings → Pages → set **Source: GitHub Actions**.
4. Wait for the Actions run to finish → site is live at
   `https://YOUR-USERNAME.github.io/YOUR-REPO/`

Every future `git push` redeploys automatically.

## Common edits
- Announcements ticker: `src/components/Ticker.jsx`
- Phone / links / address: `src/lib.js`
- Books & order flow: `src/components/Books.jsx`
- Photos: `src/assets/` (imported in components)
- Theme: `src/index.css`
