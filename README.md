# Year Countdown App

A beautiful React app that tracks days remaining in the year with notifications and visual calendar.

## Project Structure

```
year-countdown-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── MainCountdown.js
│   │   ├── MainCountdown.css
│   │   ├── StatsGrid.js
│   │   ├── StatsGrid.css
│   │   ├── StatCard.js
│   │   ├── StatCard.css
│   │   ├── CalendarView.js
│   │   ├── CalendarView.css
│   │   ├── NotificationPanel.js
│   │   ├── NotificationPanel.css
│   │   ├── InstallPrompt.js
│   │   └── InstallPrompt.css
│   ├── hooks/
│   │   ├── useYearStats.js
│   │   ├── useNotifications.js
│   │   └── useInstallPrompt.js
│   ├── styles/
│   │   └── App.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Components

- **Header** - Displays year badge and title
- **MainCountdown** - Shows days left with progress bar
- **StatsGrid** - Container for stat cards
- **StatCard** - Reusable card for displaying stats
- **CalendarView** - Visual calendar grid
- **NotificationPanel** - Notification settings
- **InstallPrompt** - iOS installation prompt

## Custom Hooks

- **useYearStats** - Calculates year statistics
- **useNotifications** - Handles notification logic
- **useInstallPrompt** - Detects iOS install state

## Setup Instructions

### For CodeSandbox (Easiest):

1. Go to codesandbox.io
2. Click "Create Sandbox"
3. Select "React"
4. Upload all files maintaining the folder structure
5. The app will run automatically

### For Local Development:

1. Make sure you have Node.js installed
2. Navigate to the project directory
3. Run: `npm install`
4. Run: `npm start`
5. Open http://localhost:3000

### For iPhone:

1. Deploy to Netlify, Vercel, or CodeSandbox
2. Open the URL on your iPhone in Safari
3. Tap Share → Add to Home Screen
4. Enable notifications when prompted

## Features

- ✅ Real-time countdown
- ✅ Progress visualization
- ✅ Visual calendar grid
- ✅ Daily notifications (9 AM)
- ✅ PWA support for iPhone
- ✅ Responsive design
- ✅ Beautiful animations

## Technologies

- React 18
- CSS3 with animations
- Web Notifications API
- Custom hooks for logic separation
- Component-based architecture
