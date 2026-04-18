# Imperial Loom — Vercel Deployment

## Folder Structure (Vercel Standard)

```
imperial-loom/
├── index.html          ← Homepage (Vercel serves this automatically)
├── vercel.json         ← Vercel config
└── public/
    ├── styles.css      ← All CSS styles
    └── app.js          ← All JavaScript
```

## Deploy Steps

1. Unzip this folder
2. Go to https://vercel.com → Sign up / Log in
3. Click **"Add New Project"**
4. Select **"Browse"** and upload the unzipped `imperial-loom` folder  
   *(or drag & drop the entire folder)*
5. Click **Deploy** — live in ~30 seconds at `imperial-loom.vercel.app`

## Add Custom Domain (Optional)
Vercel Dashboard → Project → Settings → Domains → Add `imperialloom.in`
