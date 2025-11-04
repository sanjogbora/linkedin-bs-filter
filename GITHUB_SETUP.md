# GitHub Setup & Publishing Guide

## Part 1: Push to GitHub

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Fill in:
   - **Repository name**: `linkedin-bs-filter`
   - **Description**: `AI-powered Chrome extension to cut through LinkedIn fluff with instant summaries`
   - **Visibility**: ✅ Public (recommended for Chrome Web Store)
   - **Initialize**: ❌ Don't add README, .gitignore, or license (we already have them)
4. Click **"Create repository"**

### Step 2: Push Your Code

Open PowerShell in your extension folder and run these commands:

```powershell
# Navigate to your extension folder
cd "C:\Users\sanjo\Documents\linkedin bogus extension"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: LinkedIn BS Filter extension"

# Add your GitHub repository as remote
# Replace YOUR-USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR-USERNAME/linkedin-bs-filter.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Update Privacy Policy Links

After pushing to GitHub:

1. Open `privacy-policy.html`
2. Replace `[YOUR-USERNAME]` with your actual GitHub username (2 places)
3. Replace `your-email@example.com` with your actual email
4. Commit and push:
   ```powershell
   git add privacy-policy.html
   git commit -m "Update privacy policy with actual links"
   git push
   ```

### Step 4: Host Privacy Policy

**Option A: GitHub Pages (Recommended - Free)**

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Source", select: **main** branch, **/ (root)** folder
4. Click **Save**
5. Wait 1-2 minutes
6. Your privacy policy will be at:
   ```
   https://YOUR-USERNAME.github.io/linkedin-bs-filter/privacy-policy.html
   ```

**Option B: Netlify (Alternative - Free)**

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up/login
3. Drag and drop your extension folder
4. Get your URL: `https://your-site.netlify.app/privacy-policy.html`

---

## Part 2: Create ZIP for Chrome Web Store

### What to Include in ZIP:

✅ **Include:**
- `manifest.json`
- `background.js`
- `content.js`
- `popup.html`
- `popup.js`
- `styles.css`
- `icons/` folder (with all icons)
- `README.md`

❌ **Exclude:**
- `.git/` folder
- `.gitignore`
- `PUBLISHING_GUIDE.md`
- `GITHUB_SETUP.md`
- `privacy-policy.html` (hosted separately)
- Any test files or screenshots

### Create the ZIP:

**Method 1: PowerShell Script (Recommended)**

Create a file called `create-zip.ps1` in your extension folder:

```powershell
# Create a temporary directory
$tempDir = "linkedin-bs-filter-release"
New-Item -ItemType Directory -Force -Path $tempDir

# Copy only the necessary files
Copy-Item "manifest.json" -Destination $tempDir
Copy-Item "background.js" -Destination $tempDir
Copy-Item "content.js" -Destination $tempDir
Copy-Item "popup.html" -Destination $tempDir
Copy-Item "popup.js" -Destination $tempDir
Copy-Item "styles.css" -Destination $tempDir
Copy-Item "README.md" -Destination $tempDir
Copy-Item "icons" -Destination $tempDir -Recurse

# Create ZIP
Compress-Archive -Path "$tempDir\*" -DestinationPath "linkedin-bs-filter-v1.0.0.zip" -Force

# Clean up
Remove-Item -Recurse -Force $tempDir

Write-Host "✅ ZIP created: linkedin-bs-filter-v1.0.0.zip"
```

Run it:
```powershell
.\create-zip.ps1
```

**Method 2: Manual (Windows)**

1. Create a new folder called `linkedin-bs-filter-release`
2. Copy these files into it:
   - `manifest.json`
   - `background.js`
   - `content.js`
   - `popup.html`
   - `popup.js`
   - `styles.css`
   - `README.md`
   - `icons/` folder
3. Select all files in the folder
4. Right-click → **Send to** → **Compressed (zipped) folder**
5. Rename to `linkedin-bs-filter-v1.0.0.zip`

### Verify Your ZIP:

1. Extract the ZIP to a test folder
2. Go to `chrome://extensions/`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the extracted folder
6. Test the extension on LinkedIn

If it works, your ZIP is ready for Chrome Web Store! ✅

---

## Part 3: Chrome Web Store Submission

### Before Submitting:

1. ✅ GitHub repository is public
2. ✅ Privacy policy is hosted (GitHub Pages or Netlify)
3. ✅ ZIP file is created and tested
4. ✅ Screenshots are ready (take 3-5 screenshots)
5. ✅ Icons are included in ZIP

### Update manifest.json:

Make sure your `manifest.json` has the correct homepage URL:

```json
{
  "homepage_url": "https://github.com/YOUR-USERNAME/linkedin-bs-filter"
}
```

### Screenshots to Take:

1. **Extension popup** - showing API key setup
2. **LinkedIn feed** - with AI summaries visible
3. **Summary example** - close-up of a good summary
4. **Before/After** - original post vs summary
5. **Show Original button** - demonstrating the toggle

Size: 1280x800 or 640x400 pixels

### Submit to Chrome Web Store:

1. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. Click **"New Item"**
3. Upload your ZIP file
4. Fill in store listing:
   - **Name**: LinkedIn BS Filter - AI Summaries
   - **Summary**: Cut through LinkedIn fluff with AI-powered summaries
   - **Description**: (use the one from PUBLISHING_GUIDE.md)
   - **Category**: Productivity
   - **Language**: English
   - **Privacy Policy URL**: `https://YOUR-USERNAME.github.io/linkedin-bs-filter/privacy-policy.html`
5. Upload screenshots and icons
6. Justify permissions (see PUBLISHING_GUIDE.md)
7. Click **Submit for Review**

### After Submission:

- Review typically takes 1-3 business days
- You'll get an email when approved/rejected
- If rejected, fix issues and resubmit
- Once approved, it goes live immediately!

---

## Part 4: After Publishing

### Update README with Store Link:

Once approved, add the Chrome Web Store badge to your README:

```markdown
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/YOUR-EXTENSION-ID)](https://chrome.google.com/webstore/detail/YOUR-EXTENSION-ID)
```

### Promote Your Extension:

- Share on LinkedIn (ironically!)
- Post on Reddit (r/chrome, r/productivity)
- Tweet about it
- Add to Product Hunt

### Handle Updates:

When you make changes:

1. Update `version` in `manifest.json` (e.g., `1.0.0` → `1.0.1`)
2. Commit and push to GitHub
3. Create new ZIP
4. Upload to Chrome Web Store
5. Submit for review

---

## Quick Command Reference

```powershell
# Initial setup
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/linkedin-bs-filter.git
git push -u origin main

# Future updates
git add .
git commit -m "Description of changes"
git push

# Create release ZIP
.\create-zip.ps1

# Check git status
git status

# View commit history
git log --oneline
```

---

## Troubleshooting

### "Permission denied" when pushing to GitHub:
- Use GitHub Personal Access Token instead of password
- Go to GitHub Settings → Developer settings → Personal access tokens
- Generate new token with `repo` scope
- Use token as password when prompted

### ZIP file too large:
- Make sure you're not including `.git` folder
- Remove any test files or screenshots
- Icons should be optimized PNG files

### Extension not loading from ZIP:
- Extract and test with "Load unpacked" first
- Check manifest.json for syntax errors
- Ensure all file paths are correct

---

## Resources

- [GitHub Pages Documentation](https://pages.github.com/)
- [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- [Git Basics](https://git-scm.com/book/en/v2/Getting-Started-Git-Basics)

Good luck! 🚀
