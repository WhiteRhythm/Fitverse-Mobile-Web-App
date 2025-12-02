# Quick Start Guide - Export from Figma Make

## 🎯 Goal
Get your FitVerse app code out of Figma Make and onto your computer.

---

## Method 1: Use Figma Make's Export Feature ⭐ (EASIEST)

### Where to look for the export button:

**Check these locations in Figma Make:**

1. **Top-Right Corner**
   - Look for buttons like:
     - "Download" 
     - "Export"
     - "Download ZIP"
     - Download icon (⬇️)
     - Share icon with download option

2. **Menu Bar**
   - Click on "File" menu
   - Look for "Export" or "Download"

3. **Settings/Options**
   - Click the ⚙️ (gear/settings) icon
   - Look for "Export Project" or similar

4. **Right-Click Context Menu**
   - Try right-clicking in the file explorer area
   - Look for "Export" or "Download"

### After clicking export:

1. ✅ Save the ZIP file (probably named `fitverse.zip` or similar)
2. ✅ Extract it to a folder on your Desktop called `fitverse`
3. ✅ Open the folder - you should see files like:
   - `index.html`
   - `package.json`
   - `src/` folder
   - etc.

**Now skip to "Next Steps" below!**

---

## Method 2: Manual Copy (If no export button exists)

If you absolutely cannot find an export button, you'll need to manually copy files.

### Quick Setup:

1. **Create folder structure on your computer:**
   ```
   fitverse/
   └── src/
       ├── components/
       │   ├── ui/
       │   └── figma/
       └── styles/
   ```

2. **Copy files one by one:**
   - See `FILES-TO-COPY.md` for complete list
   - Open each file in Figma Make
   - Copy content (Ctrl+A, Ctrl+C)
   - Create same file on your computer
   - Paste content (Ctrl+V)
   - Save

3. **Priority files to copy first:**
   - `package.json` ⭐ (MOST IMPORTANT)
   - `index.html`
   - `vite.config.ts`
   - `src/main.tsx`
   - `src/App.tsx`
   - `src/styles/globals.css`
   - Everything in `src/components/`

---

## Next Steps (After getting the files)

### 1. Open Terminal in your `fitverse` folder

**Windows:**
- Open the folder in File Explorer
- Type `cmd` in the address bar
- Press Enter

**Mac:**
- Open the folder in Finder
- Right-click → "New Terminal at Folder"

### 2. Install dependencies
```bash
npm install
```
*(This downloads all required packages - takes 2-3 minutes)*

### 3. Test it works!
```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

Open that URL in your browser - your app should load! 🎉

Press `Ctrl+C` to stop the server.

---

## ❓ Troubleshooting

### "npm: command not found"
**Fix:** You need to install Node.js first
- Go to https://nodejs.org/
- Download and install LTS version
- Restart terminal and try again

### "Cannot find package.json"
**Fix:** You're in the wrong folder
- Make sure you're in the `fitverse` folder
- Type `ls` (Mac/Linux) or `dir` (Windows) to see files
- You should see `package.json` listed

### Files are missing after export
**Fix:** The export might be incomplete
- Try exporting again
- Or use Method 2 (manual copy)
- Check `FILES-TO-COPY.md` for complete file list

---

## 🚀 Ready to Deploy?

Once you've got it running locally, follow `DEPLOYMENT-GUIDE.md` to:
1. Push to GitHub
2. Deploy to Vercel
3. Get a live URL to share!

Your friends will be able to open it on their phones! 📱

---

## 📝 Summary Checklist

- [ ] Found export button in Figma Make (or used manual copy)
- [ ] Downloaded/copied all files to `fitverse` folder
- [ ] Opened terminal in `fitverse` folder
- [ ] Ran `npm install` successfully
- [ ] Ran `npm run dev` and saw the app
- [ ] Ready to follow DEPLOYMENT-GUIDE.md

**Got stuck? Check the other guide files for more details!**
