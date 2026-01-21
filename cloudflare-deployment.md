
# Deploying X Downloader to Cloudflare Pages

To host this application for free on Cloudflare Pages, follow these steps:

## 1. Prepare for Deployment
I have already:
- Installed `@cloudflare/next-on-pages`.
- Configured API routes to use the `edge` runtime (required for Cloudflare).
- Added a `pages:build` script to your `package.json`.

## 2. Push to GitHub
If you haven't already, push your code to a GitHub repository:
```bash
git init
git add .
git commit -m "Initialize X Downloader"
git branch -M main
git remote add origin https://github.com/yourusername/xdownload.git
git push -u origin main
```

## 3. Connect to Cloudflare Pages
1. Log in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your GitHub repository.
4. Use the following **Build Settings**:
   - **Framework preset**: `None` (or `Next.js`).
   - **Build command**: `npm run pages:build`.
   - **Build output directory**: `.vercel/output`.
5. Under **Environment variables**, add:
   - `NODE_VERSION`: `20` (or higher).

## 4. Local Build Check (Optional)
You can verify the build works locally before pushing:
```bash
npm run pages:build
```

Your app will be live on a `*.pages.dev` subdomain (or your custom domain) for free!
