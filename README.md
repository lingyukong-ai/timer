# Timer App

A beautiful, brutalist-style timer application built with Next.js, React, and shadcn/ui components.

## Features

- ⏱️ **Stopwatch Functionality**: Count up from 00:00:00
- ▶️ **Start/Pause/Reset**: Full control over the timer
- 🎨 **Brutalist Design**: Bold, clean interface with strong shadows and borders
- 📱 **Responsive**: Works on desktop and mobile devices
- ⚡ **Built with Modern Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the timer-app directory:
```bash
cd vibe-coded-apps/timer-app
```

2. Install dependencies (already done):
```bash
npm install
```

### Running the App

**Development mode:**
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

**Production build:**
```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16 (with App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Language**: TypeScript

## Project Structure

```
timer-app/
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── timer.tsx         # Timer component
│   └── ui/
│       └── button.tsx    # Button component
├── lib/
│   └── utils.ts          # Utility functions
└── package.json          # Dependencies
```

## Component Details

### Timer Component (`components/timer.tsx`)

The timer component features:
- Hours, minutes, and seconds display
- Start/pause toggle functionality
- Reset button to clear the timer
- Brutalist design with custom shadows and borders
- Responsive layout for mobile and desktop

## Customization

The timer uses Tailwind CSS and shadcn/ui theming. You can customize colors and styles by modifying:
- `app/globals.css` - CSS variables and theme colors
- `tailwind.config.js` - Tailwind configuration
- `components.json` - shadcn/ui component configuration

## License

This project was created using v0.dev and is available for personal and commercial use.

## Credits

- Timer design and component generated from [v0.dev](https://v0.dev)
- Built with [shadcn/ui](https://ui.shadcn.com/)
- Powered by [Next.js](https://nextjs.org/)
