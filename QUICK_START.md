# 🚀 Quick Start Guide

## Step 1: Push to GitHub (5 minutes)

Open PowerShell in this folder and run:

```powershell
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: LinkedIn BS Filter extension"

# Create GitHub repo first at: https://github.com/new
# Then add it as remote (replace YOUR-USERNAME):
git remote add origin https://github.com/YOUR-USERNAME/linkedin-bs-filter.git

# Push
git branch -M main
git push -u origin main
```

## Step 2: Host Privacy Policy (2 minutes)

1. Go to your GitHub repo → **Settings** → **Pages**
2. Source: **main** branch, **/ (root)** folder
3. Click **Save**
4. Wait 1-2 minutes
5. Your privacy policy will be at:
   ```
   https://YOUR-USERNAME.github.io/linkedin-bs-filter/privacy-policy.html
   ```

## Step 3: Update Privacy Policy (1 minute)

1. Open `privacy-policy.html`
2. Replace `[YOUR-USERNAME]` with your GitHub username (2 places)
3. Replace `your-email@example.com` with your email
4. Save and push:
   ```powershell
   git add privacy-policy.html
   git commit -m "Update privacy policy links"
   git push
   ```

## Step 4: Create ZIP (30 seconds)

Run the PowerShell script:

```powershell
.\create-zip.ps1
```

This creates: `linkedin-bs-filter-v1.0.0.zip`

## Step 5: Take Screenshots (5 minutes)

Take 3-5 screenshots (1280x800 or 640x400):
1. Extension popup with API key
2. LinkedIn feed with summaries
3. Close-up of a summary
4. Before/after comparison
5. "Show Original" toggle

## Step 6: Submit to Chrome Web Store (10 minutes)

1. Go to: https://chrome.google.com/webstore/devconsole
2. Pay $5 developer fee (one-time)
3. Click **"New Item"**
4. Upload your ZIP file
5. Fill in details:
   - **Name**: LinkedIn BS Filter - AI Summaries
   - **Category**: Productivity
   - **Privacy Policy**: Your GitHub Pages URL
6. Upload screenshots
7. Click **Submit for Review**

## Done! 🎉

Wait 1-3 days for approval. You'll get an email when it's live!

---

## Need Help?

- Full guide: See `GITHUB_SETUP.md`
- Publishing details: See `PUBLISHING_GUIDE.md`
- Issues: Check the troubleshooting sections

## Quick Commands

```powershell
# Create ZIP
.\create-zip.ps1

# Push updates
git add .
git commit -m "Your message"
git push

# Check status
git status
```
