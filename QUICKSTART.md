# 🌊 Kelp Quest - Quick Start Guide

## What's New?

✅ **Faster Carbon Capture** - Rounds 1-2 now have 2x faster carbon capture for easier early gameplay!
✅ **React NPM Project** - Converted to a modern React + Vite project for better development experience
✅ **No Clean Plastic Button** - Must click plastic bottles directly to remove them (more interactive!)

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The game will automatically open in your browser at `http://localhost:3000`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
kelp-quest/
├── src/
│   ├── components/
│   │   └── KelpGame.jsx     # Main game component (p5.js sketch)
│   ├── App.jsx               # Root React component
│   ├── App.css               # Styling
│   └── main.jsx              # Entry point
├── index-react.html          # HTML template for Vite
├── index.html                # Original standalone version (still works!)
├── game.js                   # Original standalone version (still works!)
├── package.json              # NPM dependencies
├── vite.config.js            # Vite configuration
└── README-REACT.md           # Full documentation

```

## Two Versions Available

### 1. React Version (Recommended for Development)
- **Run with**: `npm run dev`
- **Benefits**: Hot reload, modern build tools, easier to extend
- **Uses**: `src/components/KelpGame.jsx`

### 2. Standalone Version (Simple & Portable)
- **Run with**: Open `index.html` in browser
- **Benefits**: No build step, works offline, single HTML file
- **Uses**: `game.js`

Both versions have the same features and gameplay!

## Key Changes

### 1. Carbon Capture Speed ⚡
- **Rounds 1-2**: 2x faster carbon capture
- **Rounds 3-5**: Normal speed
- Makes the tutorial phase more rewarding!

### 2. Plastic Removal 🧴
- **Removed**: Clean Plastic button
- **New**: Click directly on plastic bottles to remove them
- **Hint**: Yellow tooltip appears when plastic is present
- **Visibility**: Plastic now has a glow effect for easier clicking

### 3. React Architecture 🏗️
- Uses p5.js instance mode with React hooks
- Canvas managed via `useRef` and `useEffect`
- Clean component lifecycle management
- All game logic encapsulated in the sketch function

## Development Tips

### Hot Reload
Changes to `src/components/KelpGame.jsx` will hot-reload automatically

### Debugging
Open browser DevTools to see console logs and inspect game state

### Customization
Edit `src/components/KelpGame.jsx` to modify:
- Game balance (line 30-31: roundTargets)
- Resource rates (line 82-83: carbon capture)
- Event timing (line 465-491: handleRoundEvents)
- Visual styling (line 387-434: drawWobblyRect, drawButton)

## Troubleshooting

### Port Already in Use
```bash
# Vite will automatically use the next available port
# Or specify a custom port in vite.config.js
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Canvas Not Showing
- Check browser console for errors
- Ensure p5.js is properly installed: `npm list p5`
- Try refreshing the page

## Next Steps

1. **Play the game** - Test the new carbon capture speed!
2. **Customize** - Edit colors, add new upgrades, or create new rounds
3. **Deploy** - Build and host on Netlify, Vercel, or GitHub Pages

Enjoy restoring the ocean! 🌊🌱
