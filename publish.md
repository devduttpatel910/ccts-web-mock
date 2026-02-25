# DigiX — Free Deployment on Vercel

## 1) Push the Project to GitHub
```bash
git init
git add .
git commit -m "Initial DigiX release"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

## 2) Deploy with Vercel (Free)
1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **New Project** and import your DigiX repository.
3. Keep the default framework preset (Next.js).
4. Click **Deploy**.

Vercel will build and deploy automatically. You will receive a live URL in minutes.

## 3) Optional: Custom Domain
1. In Vercel, open your project.
2. Go to **Settings → Domains**.
3. Add your domain and follow the DNS instructions.
