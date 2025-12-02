# FitVerse - Bangkok's Premier Gym App 🏋️

A mobile-first web application for gym management, featuring:
- 🎫 Digital membership cards with QR/NFC access
- 💪 Workout progress tracking with streak counters
- 📅 Personal trainer booking system
- 💳 Tiered subscription plans (Bronze to Platinum)
- 📊 Real-time QR code refresh with countdown

## Tech Stack
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **Lucide React** for icons
- **Recharts** for progress visualization
- **QRCode.react** for QR code generation

## Getting Started

### 📥 Step 1: Export from Figma Make

**Look for the export/download option in Figma Make:**

1. In the Figma Make interface, look for:
   - **"Download"** button (usually in top-right)
   - **"Export"** button
   - **"Download ZIP"** option
   - Or a **download icon** (⬇️)

2. Click it and save the ZIP file to your computer

3. Extract the ZIP to a folder named `fitverse`

**Can't find an export button?** See `FILES-TO-COPY.md` for manual copy instructions.

### 🛠️ Step 2: Install Dependencies

Open Terminal/Command Prompt in the `fitverse` folder and run:

```bash
npm install
```

### 🚀 Step 3: Run Locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser!

### 📦 Step 4: Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Deployment

See `DEPLOYMENT-GUIDE.md` for complete step-by-step instructions to deploy to Vercel.

Quick summary:
1. Push code to GitHub
2. Connect Vercel to your GitHub repo
3. Deploy with one click
4. Share your live URL!

## Project Structure

```
fitverse/
├── src/
│   ├── App.tsx                      # Main app component
│   ├── main.tsx                     # Entry point
│   ├── components/
│   │   ├── Dashboard.tsx            # Home with QR code & membership card
│   │   ├── Login.tsx                # Authentication screen
│   │   ├── SubscriptionPlans.tsx    # Pricing tiers
│   │   ├── PersonalTrainers.tsx     # Trainer booking
│   │   ├── ProgressTracking.tsx     # Workout stats & streaks
│   │   ├── WorkoutSchedule.tsx      # Class schedule
│   │   └── ui/                      # Reusable UI components
│   └── styles/
│       └── globals.css              # Global styles & Tailwind config
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
└── vite.config.ts                   # Vite configuration
```

## Features

### 🏠 Dashboard
- Digital membership card with QR code
- 30-second auto-refresh with countdown progress bar
- Membership tier badge (Platinum/Gold/Silver/Bronze)
- Quick access to booking and class info

### 💪 Progress Tracking
- Daily workout streak counter
- Fiery Duolingo-style progress bar
- Weekly workout hours chart
- Personal records tracking

### 👨‍🏫 Personal Trainers
- Browse available trainers
- View specialties and ratings
- Book training sessions
- Thai Baht (฿) pricing

### 📅 Schedule
- View upcoming classes
- Filter by class type
- See class capacity
- Book your spot

### 💳 Subscription Plans
- Bronze, Silver, Gold, Platinum tiers
- Thai Baht pricing
- Feature comparison
- Easy upgrade path

## Customization

### Theme Colors
Edit `src/styles/globals.css` to customize the color scheme:
- Dark theme: `bg-gray-900`
- Accent gradient: `from-blue-600 to-sky-500`

### QR Code Refresh Interval
Edit `src/components/Dashboard.tsx` line ~180:
```tsx
const QR_REFRESH_INTERVAL = 30000; // milliseconds (30 seconds)
```

## Demo Credentials
Use any email and password to log in. The app uses mock data for demonstration.

## Mobile-First Design
This app is optimized for mobile devices (390x844). For best experience:
- Use on actual mobile devices, OR
- Open in browser DevTools mobile mode (F12 → Toggle Device)

## Support
For issues or questions, see:
- `DEPLOYMENT-GUIDE.md` - Complete deployment instructions
- `FILES-TO-COPY.md` - File list for manual setup

## License
MIT

---

**Built with ❤️ for Bangkok's fitness community**
