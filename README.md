# FreightLens — FMCSA Carrier Lookup Platform

A free carrier lookup site built on FMCSA's QCMobile API.

## Files
```
carrier-site/
├── index.html                  ← Homepage / search
├── carrier.html                ← Carrier profile / results
├── netlify.toml                ← Netlify config
└── netlify/
    └── functions/
        └── lookup.js           ← API proxy (hides your key)
```

---

## Deploy in 5 Steps

### 1. Get your FMCSA API Key
- Go to: https://mobile.fmcsa.dot.gov/QCDevsite/docs/getStarted
- Sign in with Login.gov → My WebKeys → Get a new WebKey

### 2. Push to GitHub
- Create a free account at github.com
- Create a new repository (e.g. "freightlens")
- Upload all files from this folder to the repo

### 3. Connect to Netlify
- Go to netlify.com → Sign up free
- Click "Add new site" → "Import an existing project"
- Choose your GitHub repo
- Click Deploy

### 4. Add Your API Key
- In Netlify dashboard → Site Settings → Environment Variables
- Add: Key = `FMCSA_API_KEY`, Value = your webKey from step 1
- Redeploy the site (Deploys tab → Trigger deploy)

### 5. Done!
Your site is live. Test it by searching a DOT number like `3791729`

---

## How It Works

```
User searches → carrier.html calls /api/lookup
             → Netlify routes to netlify/functions/lookup.js
             → lookup.js adds your API key and calls FMCSA
             → Returns clean JSON to your frontend
             → carrier.html renders the profile
```

Your API key never touches the browser — it stays safe in Netlify's servers.

---

## FMCSA API Endpoints Used
- `GET /carriers/:dotNumber` — full carrier record
- `GET /carriers/:dotNumber/authority` — operating authority details
- `GET /carriers/:dotNumber/cargo-carried` — cargo types
- `GET /carriers/:dotNumber/operation-classification` — operation types
- `GET /carriers/name/:name` — search by company name
- `GET /carriers/docket-number/:mc` — lookup by MC number

All free. No rate limits documented by FMCSA.

---

## Customization Tips
- Change the name "FreightLens" in both HTML files
- Change colors in the `:root` CSS variables in both files
- Add Google Analytics by pasting the GA script tag before `</head>`
- Add ads (Google AdSense) in the stat-strip section of index.html
