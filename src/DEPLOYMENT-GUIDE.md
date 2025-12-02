# FitVerse Deployment Guide - Complete Step-by-Step

## PART 1: Download Your Code from Figma Make

### Method 1: Using Figma Make Export (If Available)
1. Look for **"Download"** or **"Export"** button in Figma Make
2. Download the ZIP file
3. Extract it to a folder on your computer

### Method 2: Manual Download
If there's no export button, you'll need to manually create the files:

**Your Project Structure Should Look Like This:**
```
fitverse/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   ├── MembershipCard.tsx
│   │   ├── PersonalTrainers.tsx
│   │   ├── ProgressTracking.tsx
│   │   ├── SubscriptionPlans.tsx
│   │   ├── WorkoutSchedule.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/
│   │       └── (all UI component files)
│   └── styles/
│       └── globals.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
└── .gitignore
```

---

## PART 2: Set Up Your Project Locally

### Step 1: Install Required Software

1. **Install Node.js** (if you don't have it)
   - Go to https://nodejs.org/
   - Download and install the LTS version (20.x or later)
   - After installation, verify by opening Terminal/Command Prompt and typing:
     ```bash
     node --version
     npm --version
     ```

2. **Install Git** (if you don't have it)
   - Go to https://git-scm.com/downloads
   - Download and install for your OS
   - Verify:
     ```bash
     git --version
     ```

3. **Install VS Code** (Recommended code editor)
   - Go to https://code.visualstudio.com/
   - Download and install

### Step 2: Set Up Your Project Folder

1. Create a new folder called `fitverse` on your computer
2. Copy all your downloaded files into this folder
3. Make sure the structure matches the one shown above

### Step 3: Open Terminal in Your Project

**On Windows:**
- Open the `fitverse` folder in File Explorer
- Type `cmd` in the address bar and press Enter
- OR right-click in the folder → "Open in Terminal"

**On Mac:**
- Open the `fitverse` folder in Finder
- Right-click → "New Terminal at Folder"
- OR drag the folder to Terminal icon

**On Linux:**
- Navigate to the folder
- Right-click → "Open Terminal Here"

### Step 4: Install Dependencies

In the terminal, type:
```bash
npm install
```

This will download all required packages. It may take 2-3 minutes.

### Step 5: Test Locally (Optional but Recommended)

Run this command:
```bash
npm run dev
```

You should see something like:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open http://localhost:5173/ in your browser to see your app!

Press `Ctrl+C` in terminal to stop the server.

---

## PART 3: Push to GitHub

### Step 1: Create a GitHub Account
1. Go to https://github.com
2. Click "Sign up"
3. Follow the steps to create a free account

### Step 2: Create a New Repository on GitHub
1. Click the **"+"** icon in the top right → **"New repository"**
2. Repository name: `fitverse`
3. Description: `FitVerse - Bangkok's Premier Gym App`
4. Make it **Public** (so Vercel can access it)
5. **DO NOT** check "Add a README file" (we already have files)
6. Click **"Create repository"**

### Step 3: Connect Your Local Project to GitHub

After creating the repository, GitHub will show you commands. Use these:

1. In your terminal (still in the `fitverse` folder), run:

```bash
git init
git add .
git commit -m "Initial commit - FitVerse app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/fitverse.git
git push -u origin main
```

**Replace `YOUR-USERNAME` with your actual GitHub username!**

### Step 4: Verify Upload
1. Refresh your GitHub repository page
2. You should see all your files uploaded!

---

## PART 4: Deploy to Vercel

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (easiest option)
4. Authorize Vercel to access your GitHub account

### Step 2: Import Your Project
1. On Vercel dashboard, click **"Add New..."** → **"Project"**
2. You'll see a list of your GitHub repositories
3. Find **"fitverse"** and click **"Import"**

### Step 3: Configure Project Settings
Vercel will auto-detect settings. You should see:
- **Framework Preset:** Vite
- **Root Directory:** ./
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

**Important:** Click **"Environment Variables"** and add:
- No environment variables needed for now (unless you add Supabase later)

Click **"Deploy"**

### Step 4: Wait for Deployment
- Vercel will build and deploy your app (takes 1-2 minutes)
- You'll see a progress screen
- Once complete, you'll see: 🎉 **"Congratulations!"**

### Step 5: Get Your Live URL
1. You'll see a URL like: `https://fitverse-xxx.vercel.app`
2. Click it to view your live app!
3. Click **"Visit"** to open it

### Step 6: Customize Your URL (Optional)
1. Go to **"Settings"** → **"Domains"**
2. You can change `fitverse-xxx` to just `fitverse` if available
3. Or add a custom domain if you own one

---

## PART 5: Share Your Mobile App!

### Option 1: Share the Direct Link
Just send the Vercel URL to anyone:
```
https://fitverse.vercel.app
```

They can open it on:
- **Mobile phones** (best experience!)
- **Desktop browsers** (use DevTools mobile mode: F12 → Toggle Device Toolbar)

### Option 2: Create a QR Code for Easy Mobile Access
1. Go to https://qr-code-generator.com/
2. Paste your Vercel URL
3. Generate QR code
4. Share the QR code image
5. People can scan it with their phone camera!

---

## PART 6: Making Updates Later

When you want to update your app:

1. **Make changes** to your files locally
2. **Test locally**: `npm run dev`
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "Description of your changes"
   git push
   ```
4. **Vercel auto-deploys!** Your changes will be live in 1-2 minutes

---

## Troubleshooting

### Problem: "npm: command not found"
**Solution:** You need to install Node.js (see Part 2, Step 1)

### Problem: "git: command not found"
**Solution:** You need to install Git (see Part 2, Step 1)

### Problem: Build fails on Vercel
**Solution:** 
1. Check the build logs in Vercel dashboard
2. Make sure all files are uploaded to GitHub
3. Check that `package.json` has all dependencies

### Problem: App doesn't look right on mobile
**Solution:** 
1. The app is already mobile-first and should work!
2. Clear your browser cache
3. Check that `index.html` has the viewport meta tag

---

## Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **GitHub Docs:** https://docs.github.com
- **Vite Docs:** https://vitejs.dev

---

## Summary Checklist

- [ ] Downloaded all code from Figma Make
- [ ] Installed Node.js and Git
- [ ] Set up project folder with correct structure
- [ ] Ran `npm install`
- [ ] Tested locally with `npm run dev`
- [ ] Created GitHub account and repository
- [ ] Pushed code to GitHub
- [ ] Created Vercel account
- [ ] Deployed to Vercel
- [ ] Tested live URL on mobile
- [ ] Shared URL with others!

**Congratulations! Your FitVerse app is now live! 🎉**
