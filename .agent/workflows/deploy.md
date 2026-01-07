---
description: Deploy the portfolio to Vercel
---

# Deploy Portfolio to Vercel

This workflow guides you through deploying your React portfolio to Vercel.

## Prerequisites
- Install Vercel CLI globally: `npm install -g vercel`
- Have a Vercel account (free at vercel.com)

## Steps

// turbo-all

1. **Build the project locally to verify everything works**
```bash
npm run build
```

2. **Login to Vercel (first time only)**
```bash
vercel login
```

3. **Deploy to Vercel**
```bash
vercel
```
   - First time: Answer the setup questions (use defaults or customize)
   - Subsequent deploys: Just run `vercel` for preview or `vercel --prod` for production

4. **Deploy to production**
```bash
vercel --prod
```

## Alternative: Deploy via GitHub (Recommended for automatic deployments)

1. Push your code to a GitHub repository
2. Go to vercel.com and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings and deploy
6. Every push to main branch will auto-deploy

## Notes
- Preview URL: Generated for every deployment
- Production URL: Your main domain (auto-assigned or custom)
- Environment variables: Configure in Vercel dashboard if needed
