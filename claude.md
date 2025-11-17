🌊 Game Title: “Kelp Quest”

Genre: Click-and-manage eco-sim
Platform: Browser (JS/p5.js)
Session Length: ~5–10 minutes total
Rounds: 5 (each = 2 in-game years)

🎮 Core Gameplay Loop

Player plants kelp by clicking or dragging on the ocean floor.

Kelp grows automatically, slowly increasing carbon captured and ocean health.

Random events disrupt growth. Player must react quickly.

Player earns resources (nutrients, energy, time) based on health and carbon.

Between rounds, player can upgrade kelp or unlock new actions.

Goal: Reach the global carbon target before 10 in-game years (end of Round 5).

🌱 Round-by-Round Breakdown
Round 1 – Calm Waters

Tutorial feel.

Learn to plant kelp and watch it grow.

No negative events yet.

Goal: Capture 10 tons of carbon.

Unlock: “Clean Plastic” action.

Visuals: Soft blue water, slow waves, calm music.
Duration: 1 minute real-time.

Round 2 – Plastic Drift

Introduce first threat.

Plastic bottles drift by every few seconds.

Player must click plastic before it hits kelp (or one kelp dies).

Goal: Capture 25 tons of carbon, maintain ≥80% ocean health.

Unlock: “Deploy Sea Otters.”

Visuals: Floating trash pieces; kelp visibly dying if hit.
New Sound: Light alarm “bloop” when plastic appears.

Round 3 – Urchin Invasion

Introduce predators.

🦀 Sea urchins appear and eat nearby kelp over time.

Player can deploy otters (costs energy) to remove them.

Goal: Capture 50 tons of carbon.

Unlock: “Research Upgrade.”

Visuals: More dynamic ocean; kelp sway faster.
Events: Urchins crawl along seafloor—cute but menacing.

Round 4 – Heat Wave

Introduce environmental pressure.

🌡️ Temperature rises periodically.

During heat waves, kelp grows 40% slower unless upgraded.

Must manage otters and plastics simultaneously.

Goal: Capture 75 tons of carbon, ocean health ≥60%.

Visuals: Water becomes hazy/orange; kelp growth visibly slows.
Sound: Whoosh of warm current + ambient tension tone.

Round 5 – The Carbon Challenge

Final boss round.

All events happen together: plastic drift, urchins, and temperature spikes.

Player must rapidly balance actions.

Goal: Capture 100 tons carbon before 10 years pass.

Visuals: Vibrant underwater world — schools of fish, corals bloom when healthy.
Music: Triumphant eco-orchestral theme.

⚙️ Player Actions
Action	Cost	Effect	Cooldown
🪴 Plant Kelp	10 nutrients	Adds new kelp patch	1s
🧴 Clean Plastic	2 seconds (time)	Removes 1 drifting plastic	—
🦦 Deploy Sea Otters	20 energy	Removes all nearby urchins	5s
🔬 Research Upgrade	50 energy	+25% kelp growth, +10% carbon capture rate	Permanent
🧩 Resources

Nutrients: Gained slowly from kelp photosynthesis.

Energy: Earned from total ocean health.

Time: The balancing mechanic — used up when reacting to events.

🧠 Progression System

After each round, player gets a “Reef Report” screen:

🌿 Total carbon captured

💧 Ocean health

🐠 Biodiversity level (number of kelp, otters, fish)

🧪 Upgrade options (choose 1 of 3 random research cards)

🏁 Endgame Summary Screen

When 10 years pass (end of Round 5):

Total carbon captured (tons)

Ocean Health Score (0–100)

Biodiversity Index (species count)

Message based on performance:

🌎 “The ocean thrives — your kelp forests restore balance.”

🌊 “You slowed the damage, but the seas still struggle.”

🔥 “The ocean overheated. Try again to rebuild life.”

🎨 Visual Style (Google Doodle Aesthetic)

Soft pastel palette, thick outlines, minimal UI.

Bouncy animations on clicks.

Characters with personality (kelp waves, otters wink).

Events indicated with small, fun icons (plastic = 🧴, heat = 🔥).

💻 Implementation (JavaScript / p5.js Sketch Outline)
let kelps = [];
let carbon = 0, nutrients = 100, energy = 0, year = 1;
let events = [];
let oceanHealth = 100;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(150, 200, 255);
  drawOcean();
  updateKelp();
  handleEvents();
  displayHUD();
}

function mouseDragged() {
  if (nutrients >= 10) {
    kelps.push(new Kelp(mouseX, mouseY));
    nutrients -= 10;
  }
}


💡 In-Game Conversion (Simplified for Play)

Since you want fast, fun rounds (each ≈ 2 in-game years), the real numbers would be far too slow. You can compress time and scale:

Real World	In-Game Equivalent
1 hectare of kelp forest	1 kelp patch
1 year	~15–20 seconds of real-time
1 kelp patch captures ~1 ton CO₂ per year	~0.05–0.1 ton per second of game time

So to reach 10 tons of carbon, you’d need roughly:

1 kelp patch × 100–200 seconds (≈2–3 minutes)

or 10 kelp patches × 10–20 seconds if planted early and growing in parallel.

That feels right for a tutorial round — enough to show growth, but not drag.

🕹️ Suggested Game Balance

For Round 1 (capture 10 tons):

Each kelp grows every second and adds +0.05 ton carbon.

With 3–5 kelp planted, player reaches 10 tons in ~30–45 seconds.

Later rounds increase target and add interference events.

