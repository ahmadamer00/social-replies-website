# Deployment Guide — Social Replies

## Prerequisites
- Node.js 18+ installed locally
- A GitHub account
- A Vercel account (free tier works)
- Domain `socialreplies.app` registered at Namecheap
- A Formspree account (for the contact form)

---

## Step 0 — Before you deploy

### Replace the Formspree ID
Open `src/components/ContactForm.tsx` and replace `YOUR_FORMSPREE_ID` on the fetch URL
with your real Formspree form ID (e.g. `xpwzabcd`):

```ts
// line 14
const res = await fetch("https://formspree.io/f/xpwzabcd", {
```

Create a Formspree form at https://formspree.io — use `ahmadalrefai270@gmail.com`
as the recipient email.

---

## Step 1 — Push to GitHub

```bash
# From the project root (C:\social-replies-website)
git init
git add .
git commit -m "feat: initial Social Replies website"
git branch -M main

# Create a new repo on GitHub (https://github.com/new)
# Then add the remote and push:
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/social-replies-website.git
git push -u origin main
```

---

## Step 2 — Connect to Vercel

1. Go to https://vercel.com/new
2. Click **Import Git Repository** and select `social-replies-website`
3. Framework preset will auto-detect **Next.js** — leave all defaults
4. Click **Deploy**

Vercel will build and deploy in ~60 seconds. You'll get a preview URL like
`social-replies-website.vercel.app` — use this to verify everything looks correct.

### Environment variables
No environment variables are required for the base site. If you add server-side
API keys in future (e.g. Anthropic API key), add them under
**Vercel Dashboard → Project → Settings → Environment Variables**.

---

## Step 3 — Add custom domain on Vercel

1. In the Vercel dashboard, go to your project → **Settings → Domains**
2. Enter `socialreplies.app` and click **Add**
3. Also add `www.socialreplies.app` and set it to redirect to `socialreplies.app`
4. Vercel will show you the DNS records to configure (see Step 4)

---

## Step 4 — Update DNS at Namecheap

Log in to Namecheap → select `socialreplies.app` → **Manage → Advanced DNS**.

Add the following records (Vercel provides the exact values in Step 3):

| Type  | Host | Value                      | TTL        |
|-------|------|----------------------------|------------|
| A     | @    | `76.76.21.21`              | Automatic  |
| CNAME | www  | `cname.vercel-dns.com`     | Automatic  |

> **Note:** Vercel may show a different A record IP — always use the value
> Vercel displays, not the one above.

DNS propagation takes 5–30 minutes. Once propagated, Vercel automatically
provisions a free TLS certificate via Let's Encrypt.

---

## Step 5 — Verify deployment

Visit these URLs and confirm each page loads correctly:

- [ ] `https://socialreplies.app` — Landing page
- [ ] `https://socialreplies.app/pricing` — Pricing page
- [ ] `https://socialreplies.app/contact` — Contact form
- [ ] `https://socialreplies.app/privacy-policy` — Privacy policy
- [ ] `https://socialreplies.app/terms-of-service` — Terms of service
- [ ] Mobile view at 375px on all pages
- [ ] Contact form submits and shows success state
- [ ] Navbar hamburger menu opens/closes on mobile

---

## Ongoing deploys

Every `git push` to `main` triggers an automatic Vercel redeploy.
Pull requests get isolated preview URLs automatically.
