# 🌊 Kelp Quest (React Version)

A click-and-manage eco-simulation game where you restore ocean health by planting kelp forests!

Built with React + Vite + p5.js

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The game will open automatically in your browser at `http://localhost:3000`

## Project Structure

```
kelp-quest/
├── src/
│   ├── components/
│   │   └── KelpGame.jsx    # Main game component with p5.js
│   ├── App.jsx              # Root React component
│   ├── App.css              # Styling
│   └── main.jsx             # Entry point
├── index-react.html         # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## How to Play

1. **Plant kelp**: Click and drag on the ocean floor to plant kelp (costs 10 nutrients)
2. **Manage resources**: Watch your carbon capture, nutrients, energy, and ocean health
3. **React to events**: Click on plastic bottles, deploy otters to remove urchins, and survive heat waves
4. **Complete 5 rounds**: Each round = 2 in-game years, with new challenges

## Game Mechanics

### Resources
- **Carbon**: Your main goal - capture 100 tons by the end
- **Nutrients**: Used to plant kelp (regenerates from healthy kelp)
- **Energy**: Earned from ocean health, used for upgrades and otters
- **Ocean Health**: Decreases when kelp dies, increases when you clean plastic

### Actions
- 🪴 **Plant Kelp** (10 nutrients): Creates a new kelp forest that captures carbon
- 🦦 **Deploy Otters** (20 energy): Removes all urchins
- 🔬 **Research Upgrade** (50 energy): Permanent growth boost
- 👆 **Click Plastic**: Remove plastic bottles before they damage kelp

### Round Progression

**Round 1 - Calm Waters**
- Tutorial round
- Goal: Capture 10 tons of carbon
- 2x faster carbon capture for easier start!

**Round 2 - Plastic Drift**
- Plastic bottles drift by - click them to remove
- Goal: 25 tons carbon, maintain 80% ocean health
- 2x faster carbon capture

**Round 3 - Urchin Invasion**
- Sea urchins eat your kelp
- Deploy otters to protect your forests
- Goal: 50 tons carbon

**Round 4 - Heat Wave**
- Temperature spikes slow kelp growth
- Manage all threats simultaneously
- Goal: 75 tons carbon, 60% health

**Round 5 - The Carbon Challenge**
- All events at once
- Final push to restore the ocean
- Goal: 100 tons carbon before 10 years pass

## Tips

1. **Plant early and often** - Kelp takes time to grow and capture carbon
2. **Protect your kelp** - One plastic hit kills a kelp forest
3. **Click plastic immediately** - Don't let bottles reach your kelp
4. **Balance resources** - Don't spend all your nutrients at once
5. **Upgrade wisely** - Choose upgrades that match your play style
6. **Watch the timer** - Each round is ~60 seconds, plan accordingly

## Controls

- **Click/Drag**: Plant kelp on ocean floor
- **Click plastic**: Remove plastic bottles
- **Click buttons**: Use actions (deploy otters, research)
- **Continue button**: Advance between rounds
- **Select upgrades**: Click upgrade cards in Reef Report screen

## Winning

Capture 100 tons of carbon and maintain healthy ocean ecosystems to get the best ending!

- 🌎 100+ tons + 60%+ health = "The ocean thrives!"
- 🌊 60+ tons = "You slowed the damage..."
- 🔥 < 60 tons = "Try again to rebuild life"

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **p5.js** - Canvas rendering and game graphics
- **react-p5** - React wrapper for p5.js

## Development

To modify the game:
1. Edit `src/components/KelpGame.jsx` for game logic
2. Edit `src/App.css` for styling
3. Changes will hot-reload automatically in dev mode

Enjoy restoring the ocean! 🌊🌱
