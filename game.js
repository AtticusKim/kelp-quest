// ========================================
// 🌊 KELP QUEST - Main Game File
// ========================================

// Game State
let gameState = 'playing'; // 'playing', 'reefReport', 'endgame'
let currentRound = 1;
let roundStartTime = 0;
let roundDuration = 60; // seconds per round

// Resources
let carbon = 0;
let nutrients = 100;
let energy = 0;
let oceanHealth = 100;
let year = 0;

// Game Objects
let kelps = [];
let plastics = [];
let urchins = [];
let otters = [];
let particles = [];

// Round Config
let roundTargets = [10, 25, 50, 75, 100];
let currentTarget = 10;

// Upgrades
let kelpGrowthMultiplier = 1.0;
let carbonCaptureMultiplier = 1.0;
let hasCleanPlastic = false;
let hasOtters = false;
let hasResearch = false;

// Event Timers
let lastPlasticSpawn = 0;
let lastUrchinSpawn = 0;
let heatWaveActive = false;
let heatWaveTimer = 0;
let otterCooldown = 0;

// UI
let selectedUpgrade = null;
let upgradeOptions = [];
let totalBiodiversity = 0;

// ========================================
// Core Classes
// ========================================

class Kelp {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.growth = 0;
        this.maxGrowth = 100;
        this.age = 0;
        this.sway = random(TWO_PI);
        this.color = color(34, 139, 34);
        this.alive = true;
    }

    update() {
        if (!this.alive) return;

        this.age += deltaTime / 1000;
        this.sway += 0.02;

        // Growth rate affected by heat waves and upgrades
        let growthRate = 0.5 * kelpGrowthMultiplier;
        if (heatWaveActive) {
            growthRate *= 0.6;
        }

        if (this.growth < this.maxGrowth) {
            this.growth += growthRate * (deltaTime / 1000);
        }

        // Carbon capture (faster in early rounds)
        if (this.growth > 20) {
            let roundMultiplier = currentRound <= 2 ? 2.0 : 1.0; // 2x faster in rounds 1-2
            carbon += 0.05 * carbonCaptureMultiplier * roundMultiplier * (deltaTime / 1000);
            nutrients += 0.02 * (deltaTime / 1000);
        }

        // Energy from health
        if (frameCount % 60 === 0) {
            energy += oceanHealth / 100;
        }
    }

    display() {
        if (!this.alive) return;

        push();
        translate(this.x, this.y);

        let swayOffset = sin(this.sway) * 5;

        // Draw kelp frond
        strokeWeight(3);
        stroke(this.color);
        noFill();

        let height = map(this.growth, 0, this.maxGrowth, 10, 80);

        beginShape();
        for (let i = 0; i <= 10; i++) {
            let t = i / 10;
            let yPos = -height * t;
            let xOffset = sin(this.sway + t * PI) * 8;
            curveVertex(xOffset + swayOffset * t, yPos);
        }
        endShape();

        // Draw leaves
        fill(this.color);
        noStroke();
        for (let i = 0; i < height / 15; i++) {
            let leafY = -15 * i;
            let leafX = sin(this.sway + i) * 6;
            ellipse(leafX + swayOffset, leafY, 8, 12);
        }

        pop();
    }

    die() {
        this.alive = false;
        oceanHealth = max(0, oceanHealth - 5);
    }
}

class Plastic {
    constructor() {
        this.x = -50;
        this.y = random(100, 400);
        this.speed = random(1, 2);
        this.size = random(15, 25);
        this.rotation = random(TWO_PI);
        this.type = random() > 0.5 ? 'bottle' : 'bag';
        this.removed = false;
    }

    update() {
        if (this.removed) return;

        this.x += this.speed;
        this.rotation += 0.02;

        // Check collision with kelp
        for (let kelp of kelps) {
            if (kelp.alive && dist(this.x, this.y, kelp.x, kelp.y) < 30) {
                kelp.die();
                this.removed = true;
                createImpactParticles(this.x, this.y);
            }
        }
    }

    display() {
        if (this.removed) return;

        push();
        translate(this.x, this.y);
        rotate(this.rotation);

        // Draw glow/shadow for visibility
        fill(255, 100, 100, 80);
        noStroke();
        if (this.type === 'bottle') {
            rect(-this.size/2 - 3, -this.size/2 - 3, this.size + 6, this.size * 1.5 + 6, 7);
        } else {
            ellipse(0, 0, this.size * 1.4, this.size * 1.2);
        }

        // Draw plastic
        fill(255, 150, 150, 230);
        stroke(220, 100, 100);
        strokeWeight(3);

        if (this.type === 'bottle') {
            rect(-this.size/2, -this.size/2, this.size, this.size * 1.5, 5);
        } else {
            ellipse(0, 0, this.size * 1.2, this.size);
        }

        pop();
    }

    isOffScreen() {
        return this.x > width + 50 || this.removed;
    }

    clickedOn(mx, my) {
        return !this.removed && dist(mx, my, this.x, this.y) < this.size;
    }

    remove() {
        this.removed = true;
        createSuccessParticles(this.x, this.y);
        oceanHealth = min(100, oceanHealth + 2);
    }
}

class Urchin {
    constructor() {
        this.x = random(100, width - 100);
        this.y = height - 60;
        this.targetKelp = null;
        this.eating = false;
        this.size = 20;
        this.removed = false;
    }

    update() {
        if (this.removed) return;

        // Find nearest kelp
        if (!this.targetKelp || !this.targetKelp.alive) {
            let nearest = null;
            let nearestDist = Infinity;

            for (let kelp of kelps) {
                if (kelp.alive) {
                    let d = dist(this.x, this.y, kelp.x, kelp.y);
                    if (d < nearestDist) {
                        nearestDist = d;
                        nearest = kelp;
                    }
                }
            }

            this.targetKelp = nearest;
        }

        // Move toward kelp
        if (this.targetKelp && this.targetKelp.alive) {
            let angle = atan2(this.targetKelp.y - this.y, this.targetKelp.x - this.x);
            this.x += cos(angle) * 0.5;
            this.y += sin(angle) * 0.5;

            // Eat kelp
            if (dist(this.x, this.y, this.targetKelp.x, this.targetKelp.y) < 25) {
                if (frameCount % 120 === 0) {
                    this.targetKelp.die();
                    this.targetKelp = null;
                }
            }
        }
    }

    display() {
        if (this.removed) return;

        push();
        translate(this.x, this.y);

        // Draw urchin body
        fill(100, 50, 100);
        stroke(80, 40, 80);
        strokeWeight(2);
        ellipse(0, 0, this.size, this.size);

        // Draw spines
        stroke(80, 40, 80);
        strokeWeight(2);
        for (let i = 0; i < 12; i++) {
            let angle = (i / 12) * TWO_PI;
            let x1 = cos(angle) * (this.size / 2);
            let y1 = sin(angle) * (this.size / 2);
            let x2 = cos(angle) * (this.size / 2 + 8);
            let y2 = sin(angle) * (this.size / 2 + 8);
            line(x1, y1, x2, y2);
        }

        pop();
    }

    remove() {
        this.removed = true;
        createSuccessParticles(this.x, this.y);
    }
}

class Otter {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.targetUrchin = null;
        this.speed = 3;
        this.done = false;
    }

    update() {
        if (this.done) return;

        // Find nearest urchin
        if (!this.targetUrchin || this.targetUrchin.removed) {
            let nearest = null;
            let nearestDist = Infinity;

            for (let urchin of urchins) {
                if (!urchin.removed) {
                    let d = dist(this.x, this.y, urchin.x, urchin.y);
                    if (d < nearestDist) {
                        nearestDist = d;
                        nearest = urchin;
                    }
                }
            }

            this.targetUrchin = nearest;

            if (!this.targetUrchin) {
                this.done = true;
            }
        }

        // Move toward urchin
        if (this.targetUrchin && !this.targetUrchin.removed) {
            let angle = atan2(this.targetUrchin.y - this.y, this.targetUrchin.x - this.x);
            this.x += cos(angle) * this.speed;
            this.y += sin(angle) * this.speed;

            // Catch urchin
            if (dist(this.x, this.y, this.targetUrchin.x, this.targetUrchin.y) < 30) {
                this.targetUrchin.remove();
                this.targetUrchin = null;
            }
        }
    }

    display() {
        if (this.done) return;

        push();
        translate(this.x, this.y);

        // Draw otter body
        fill(139, 90, 43);
        stroke(100, 60, 30);
        strokeWeight(2);
        ellipse(0, 0, 35, 25);

        // Draw head
        ellipse(-15, -5, 20, 20);

        // Draw eyes
        fill(0);
        noStroke();
        ellipse(-18, -8, 4, 4);
        ellipse(-12, -8, 4, 4);

        // Draw nose
        fill(255, 150, 150);
        ellipse(-15, -2, 3, 3);

        pop();
    }
}

class Particle {
    constructor(x, y, col) {
        this.x = x;
        this.y = y;
        this.vx = random(-2, 2);
        this.vy = random(-2, 2);
        this.life = 255;
        this.color = col;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= 5;
    }

    display() {
        push();
        noStroke();
        fill(red(this.color), green(this.color), blue(this.color), this.life);
        ellipse(this.x, this.y, 6, 6);
        pop();
    }

    isDead() {
        return this.life <= 0;
    }
}

// ========================================
// Particle Effects
// ========================================

function createSuccessParticles(x, y) {
    for (let i = 0; i < 10; i++) {
        particles.push(new Particle(x, y, color(150, 255, 150)));
    }
}

function createImpactParticles(x, y) {
    for (let i = 0; i < 10; i++) {
        particles.push(new Particle(x, y, color(255, 100, 100)));
    }
}

// ========================================
// p5.js Setup
// ========================================

function setup() {
    createCanvas(800, 600);
    roundStartTime = millis();
    currentTarget = roundTargets[currentRound - 1];
}

// ========================================
// p5.js Draw Loop
// ========================================

function draw() {
    if (gameState === 'playing') {
        drawGameplay();
    } else if (gameState === 'reefReport') {
        drawReefReport();
    } else if (gameState === 'endgame') {
        drawEndgame();
    }
}

function drawGameplay() {
    // Background gradient (ocean)
    setGradient(0, 0, width, height,
        heatWaveActive ? color(255, 200, 150) : color(100, 180, 255),
        color(30, 60, 120)
    );

    // Draw ocean floor
    fill(139, 119, 101);
    noStroke();
    rect(0, height - 50, width, 50);

    // Add sand texture
    for (let i = 0; i < 100; i++) {
        fill(160, 140, 120, 100);
        ellipse(random(width), random(height - 50, height), random(2, 5), random(2, 5));
    }

    // Update game timer
    let elapsed = (millis() - roundStartTime) / 1000;
    year = (currentRound - 1) * 2 + (elapsed / roundDuration) * 2;

    // Update and display kelps
    for (let kelp of kelps) {
        kelp.update();
        kelp.display();
    }

    // Update and display plastics
    for (let i = plastics.length - 1; i >= 0; i--) {
        plastics[i].update();
        plastics[i].display();
        if (plastics[i].isOffScreen()) {
            plastics.splice(i, 1);
        }
    }

    // Update and display urchins
    for (let i = urchins.length - 1; i >= 0; i--) {
        urchins[i].update();
        urchins[i].display();
        if (urchins[i].removed) {
            urchins.splice(i, 1);
        }
    }

    // Update and display otters
    for (let i = otters.length - 1; i >= 0; i--) {
        otters[i].update();
        otters[i].display();
        if (otters[i].done) {
            otters.splice(i, 1);
        }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].display();
        if (particles[i].isDead()) {
            particles.splice(i, 1);
        }
    }

    // Spawn events based on round
    handleRoundEvents();

    // Update cooldowns
    if (otterCooldown > 0) {
        otterCooldown -= deltaTime / 1000;
    }

    // Display HUD
    displayHUD();

    // Check round completion
    if (carbon >= currentTarget || elapsed >= roundDuration) {
        advanceRound();
    }

    // Decay ocean health slowly
    if (frameCount % 300 === 0) {
        oceanHealth = max(0, oceanHealth - 1);
    }
}

function handleRoundEvents() {
    let elapsed = (millis() - roundStartTime) / 1000;

    // Round 2+: Plastic drift
    if (currentRound >= 2 && hasCleanPlastic) {
        if (elapsed - lastPlasticSpawn > random(3, 5)) {
            plastics.push(new Plastic());
            lastPlasticSpawn = elapsed;
        }
    }

    // Round 3+: Urchin invasion
    if (currentRound >= 3 && hasOtters) {
        if (elapsed - lastUrchinSpawn > random(8, 12)) {
            urchins.push(new Urchin());
            lastUrchinSpawn = elapsed;
        }
    }

    // Round 4+: Heat waves
    if (currentRound >= 4) {
        if (!heatWaveActive && random() < 0.002) {
            heatWaveActive = true;
            heatWaveTimer = 0;
        }

        if (heatWaveActive) {
            heatWaveTimer += deltaTime / 1000;
            if (heatWaveTimer > 10) {
                heatWaveActive = false;
            }
        }
    }
}

function displayHUD() {
    // HUD Background with doodly style
    push();
    fill(255, 255, 255, 240);
    stroke(80, 120, 180);
    strokeWeight(3);
    drawWobblyRect(10, 10, 250, 140, 15);
    pop();

    // Text
    noStroke();
    fill(0);
    textSize(14);
    textAlign(LEFT);
    text(`Round ${currentRound} - Year ${year.toFixed(1)}/10`, 20, 30);
    text(`Carbon: ${carbon.toFixed(1)}/${currentTarget} tons`, 20, 50);
    text(`Ocean Health: ${oceanHealth.toFixed(0)}%`, 20, 70);
    text(`Nutrients: ${nutrients.toFixed(0)}`, 20, 90);
    text(`Energy: ${energy.toFixed(0)}`, 20, 110);
    text(`Kelp Forests: ${kelps.filter(k => k.alive).length}`, 20, 130);

    // Action buttons
    let buttonY = 170;
    let buttonOffset = 0;

    // Plant Kelp Button
    drawButton(10, buttonY + buttonOffset, 180, 35, '🪴 Plant Kelp (10 nut)', nutrients >= 10);
    buttonOffset += 45;

    // Deploy Otters Button
    if (hasOtters && urchins.length > 0) {
        let canDeploy = energy >= 20 && otterCooldown <= 0;
        let label = otterCooldown > 0 ?
            `🦦 Otters (${otterCooldown.toFixed(0)}s)` :
            '🦦 Deploy Otters (20 E)';
        drawButton(10, buttonY + buttonOffset, 180, 35, label, canDeploy);
        buttonOffset += 45;
    }

    // Research Button
    if (currentRound >= 3 && !hasResearch) {
        drawButton(10, buttonY + buttonOffset, 180, 35, '🔬 Research (50 E)', energy >= 50);
    }

    // Instruction for plastic
    if (hasCleanPlastic && plastics.length > 0) {
        push();
        fill(255, 255, 180, 220);
        stroke(255, 200, 100);
        strokeWeight(3);
        drawWobblyRect(10, buttonY + buttonOffset + 10, 180, 45, 15);
        fill(80, 60, 0);
        noStroke();
        textSize(12);
        textAlign(CENTER, CENTER);
        text('👆 Click plastic\nbottles to remove!', 100, buttonY + buttonOffset + 33);
        pop();
    }

    // Heat Wave Warning
    if (heatWaveActive) {
        push();
        fill(255, 120, 60, 180);
        stroke(255, 200, 100);
        strokeWeight(4);
        drawWobblyRect(width / 2 - 250, height / 2 - 35, 500, 70, 20);
        fill(255, 255, 255);
        noStroke();
        textSize(26);
        textAlign(CENTER, CENTER);
        text('🌡️ HEAT WAVE! Growth Slowed!', width / 2, height / 2);
        pop();
    }
}

function drawButton(x, y, w, h, label, enabled) {
    push();
    if (enabled) {
        fill(140, 220, 140);
        stroke(90, 180, 90);
    } else {
        fill(180, 180, 180);
        stroke(140, 140, 140);
    }
    strokeWeight(3);

    // Draw with slight hand-drawn wobble
    drawWobblyRect(x, y, w, h, 12);

    fill(enabled ? 40 : 120);
    noStroke();
    textSize(13);
    textAlign(CENTER, CENTER);
    text(label, x + w/2, y + h/2);
    pop();
}

function drawReefReport() {
    background(20, 40, 60);

    fill(255);
    textSize(32);
    textAlign(CENTER);
    text('🪸 Reef Report', width / 2, 80);

    textSize(18);
    textAlign(LEFT);
    text(`Round ${currentRound - 1} Complete!`, 100, 140);
    text(`Total Carbon Captured: ${carbon.toFixed(1)} tons`, 100, 180);
    text(`Ocean Health: ${oceanHealth.toFixed(0)}%`, 100, 210);
    text(`Kelp Forests: ${kelps.filter(k => k.alive).length}`, 100, 240);
    text(`Biodiversity Index: ${totalBiodiversity}`, 100, 270);

    // Show upgrades
    if (upgradeOptions.length > 0) {
        textSize(20);
        textAlign(CENTER);
        text('Choose an Upgrade:', width / 2, 330);

        for (let i = 0; i < upgradeOptions.length; i++) {
            let x = 120 + i * 200;
            let y = 380;

            // Draw card with hand-drawn style
            push();
            if (selectedUpgrade === i) {
                fill(120, 220, 120);
                stroke(80, 180, 80);
            } else {
                fill(100, 140, 200);
                stroke(70, 100, 150);
            }
            strokeWeight(4);
            drawWobblyRect(x, y, 180, 100, 15);
            pop();

            // Draw text
            fill(255);
            noStroke();
            textSize(15);
            textAlign(CENTER, TOP);
            text(upgradeOptions[i].name, x + 90, y + 20);

            textSize(12);
            textAlign(CENTER, TOP);
            // Word wrap the description
            let words = upgradeOptions[i].description.split(' ');
            let line = '';
            let yOffset = y + 50;
            for (let word of words) {
                let testLine = line + word + ' ';
                let testWidth = textWidth(testLine);
                if (testWidth > 150 && line.length > 0) {
                    text(line, x + 90, yOffset);
                    line = word + ' ';
                    yOffset += 16;
                } else {
                    line = testLine;
                }
            }
            text(line, x + 90, yOffset);
        }

        // Continue button
        push();
        fill(120, 220, 120);
        stroke(255, 255, 200);
        strokeWeight(4);
        drawWobblyRect(width / 2 - 75, 520, 150, 40, 10);
        fill(255);
        noStroke();
        textSize(18);
        textAlign(CENTER, CENTER);
        text('Continue →', width / 2, 540);
        pop();
    } else {
        // Just continue button
        push();
        fill(120, 220, 120);
        stroke(255, 255, 200);
        strokeWeight(4);
        drawWobblyRect(width / 2 - 75, 400, 150, 40, 10);
        fill(255);
        noStroke();
        textSize(18);
        textAlign(CENTER, CENTER);
        text('Continue →', width / 2, 420);
        pop();
    }
}

function drawEndgame() {
    background(20, 40, 60);

    fill(255);
    textSize(40);
    textAlign(CENTER);
    text('🌊 Kelp Quest Complete!', width / 2, 80);

    textSize(20);
    let message = '';
    let emoji = '';

    if (carbon >= 100 && oceanHealth >= 60) {
        emoji = '🌎';
        message = 'The ocean thrives — your kelp forests restore balance!';
    } else if (carbon >= 60) {
        emoji = '🌊';
        message = 'You slowed the damage, but the seas still struggle.';
    } else {
        emoji = '🔥';
        message = 'The ocean overheated. Try again to rebuild life.';
    }

    text(emoji, width / 2, 150);
    textSize(18);
    text(message, width / 2, 220);

    textSize(16);
    textAlign(LEFT);
    text(`Final Carbon Captured: ${carbon.toFixed(1)} tons`, 200, 280);
    text(`Final Ocean Health: ${oceanHealth.toFixed(0)}%`, 200, 310);
    text(`Kelp Forests Created: ${kelps.length}`, 200, 340);
    text(`Biodiversity Index: ${totalBiodiversity}`, 200, 370);

    // Restart button
    push();
    fill(120, 220, 120);
    stroke(255, 255, 200);
    strokeWeight(4);
    drawWobblyRect(width / 2 - 75, 450, 150, 40, 10);
    fill(255);
    noStroke();
    textSize(18);
    textAlign(CENTER, CENTER);
    text('Play Again ↻', width / 2, 470);
    pop();
}

// ========================================
// Input Handlers
// ========================================

function mouseDragged() {
    if (gameState !== 'playing') return;

    if (nutrients >= 10 && mouseY > 100 && mouseY < height - 50) {
        // Plant kelp
        kelps.push(new Kelp(mouseX, constrain(mouseY, 100, height - 50)));
        nutrients -= 10;
    }
}

function mouseClicked() {
    if (gameState === 'playing') {
        handleGameplayClick();
    } else if (gameState === 'reefReport') {
        handleReefReportClick();
    } else if (gameState === 'endgame') {
        handleEndgameClick();
    }
}

function handleGameplayClick() {
    let buttonY = 170;
    let buttonOffset = 0;

    // Plant Kelp button
    if (isInRect(mouseX, mouseY, 10, buttonY + buttonOffset, 180, 35) && nutrients >= 10) {
        kelps.push(new Kelp(width / 2, height - 100));
        nutrients -= 10;
        return; // Exit early so we don't trigger other clicks
    }
    buttonOffset += 45;

    // Deploy Otters button
    if (hasOtters && urchins.length > 0) {
        if (isInRect(mouseX, mouseY, 10, buttonY + buttonOffset, 180, 35)) {
            if (energy >= 20 && otterCooldown <= 0) {
                otters.push(new Otter(width / 2, height / 2));
                energy -= 20;
                otterCooldown = 5;
                return;
            }
        }
        buttonOffset += 45;
    }

    // Research button
    if (currentRound >= 3 && !hasResearch) {
        if (isInRect(mouseX, mouseY, 10, buttonY + buttonOffset, 180, 35)) {
            if (energy >= 50) {
                energy -= 50;
                hasResearch = true;
                kelpGrowthMultiplier = 1.25;
                carbonCaptureMultiplier = 1.1;
                return;
            }
        }
    }

    // Click on plastic to remove
    if (hasCleanPlastic) {
        for (let plastic of plastics) {
            if (plastic.clickedOn(mouseX, mouseY)) {
                plastic.remove();
                break;
            }
        }
    }
}

function handleReefReportClick() {
    if (upgradeOptions.length > 0) {
        // Check upgrade selection
        for (let i = 0; i < upgradeOptions.length; i++) {
            let x = 120 + i * 200;
            let y = 380;
            if (isInRect(mouseX, mouseY, x, y, 180, 100)) {
                selectedUpgrade = i;
            }
        }

        // Continue button
        if (isInRect(mouseX, mouseY, width / 2 - 75, 520, 150, 40)) {
            if (selectedUpgrade !== null) {
                applyUpgrade(upgradeOptions[selectedUpgrade]);
                continueToNextRound();
            }
        }
    } else {
        // Continue button (no upgrades)
        if (isInRect(mouseX, mouseY, width / 2 - 75, 400, 150, 40)) {
            continueToNextRound();
        }
    }
}

function handleEndgameClick() {
    if (isInRect(mouseX, mouseY, width / 2 - 75, 450, 150, 40)) {
        restartGame();
    }
}

function isInRect(x, y, rx, ry, rw, rh) {
    return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;
}

// ========================================
// Game State Management
// ========================================

function advanceRound() {
    gameState = 'reefReport';

    // Calculate biodiversity
    totalBiodiversity = kelps.filter(k => k.alive).length + otters.length;

    // Generate upgrades
    upgradeOptions = [];

    if (currentRound === 1) {
        // Unlock Clean Plastic
        upgradeOptions.push({
            name: '🧴 Clean Plastic',
            description: 'Remove drifting plastic before it harms kelp',
            type: 'cleanPlastic'
        });
    } else if (currentRound === 2) {
        // Unlock Sea Otters
        upgradeOptions.push({
            name: '🦦 Sea Otters',
            description: 'Deploy otters to remove urchins',
            type: 'otters'
        });
    } else if (currentRound >= 3) {
        // Random upgrades
        let options = [
            {
                name: '🌱 Fast Growth',
                description: '+25% kelp growth rate',
                type: 'growth'
            },
            {
                name: '💨 Carbon Boost',
                description: '+20% carbon capture',
                type: 'carbon'
            },
            {
                name: '💚 Health Regen',
                description: 'Restore 20 ocean health',
                type: 'health'
            }
        ];

        // Pick 3 random
        for (let i = 0; i < 3 && options.length > 0; i++) {
            let idx = floor(random(options.length));
            upgradeOptions.push(options[idx]);
            options.splice(idx, 1);
        }
    }

    selectedUpgrade = null;
}

function applyUpgrade(upgrade) {
    if (upgrade.type === 'cleanPlastic') {
        hasCleanPlastic = true;
    } else if (upgrade.type === 'otters') {
        hasOtters = true;
    } else if (upgrade.type === 'growth') {
        kelpGrowthMultiplier += 0.25;
    } else if (upgrade.type === 'carbon') {
        carbonCaptureMultiplier += 0.2;
    } else if (upgrade.type === 'health') {
        oceanHealth = min(100, oceanHealth + 20);
    }
}

function continueToNextRound() {
    currentRound++;

    if (currentRound > 5) {
        gameState = 'endgame';
    } else {
        gameState = 'playing';
        currentTarget = roundTargets[currentRound - 1];
        roundStartTime = millis();
        lastPlasticSpawn = 0;
        lastUrchinSpawn = 0;
    }
}

function restartGame() {
    currentRound = 1;
    carbon = 0;
    nutrients = 100;
    energy = 0;
    oceanHealth = 100;
    year = 0;
    kelps = [];
    plastics = [];
    urchins = [];
    otters = [];
    particles = [];
    kelpGrowthMultiplier = 1.0;
    carbonCaptureMultiplier = 1.0;
    hasCleanPlastic = false;
    hasOtters = false;
    hasResearch = false;
    currentTarget = roundTargets[0];
    roundStartTime = millis();
    gameState = 'playing';
}

// ========================================
// Helper Functions
// ========================================

function setGradient(x, y, w, h, c1, c2) {
    noFill();
    for (let i = y; i <= y + h; i++) {
        let inter = map(i, y, y + h, 0, 1);
        let c = lerpColor(c1, c2, inter);
        stroke(c);
        line(x, i, x + w, i);
    }
}

function drawWobblyRect(x, y, w, h, cornerRadius) {
    // Draw a hand-drawn style rectangle with slight wobble
    beginShape();

    // Create points with slight random offsets for hand-drawn effect
    let wobble = 2;
    let seed = x + y; // Use position as seed for consistent wobble

    // Top left corner
    vertex(x + cornerRadius + sin(seed) * wobble, y + cos(seed) * wobble);

    // Top right corner
    vertex(x + w - cornerRadius + sin(seed + 1) * wobble, y + cos(seed + 1) * wobble);
    bezierVertex(
        x + w + sin(seed + 1.5) * wobble, y + cos(seed + 1.5) * wobble,
        x + w + sin(seed + 2) * wobble, y + cos(seed + 2) * wobble,
        x + w + sin(seed + 2.5) * wobble, y + cornerRadius + cos(seed + 2.5) * wobble
    );

    // Bottom right corner
    vertex(x + w + sin(seed + 3) * wobble, y + h - cornerRadius + cos(seed + 3) * wobble);
    bezierVertex(
        x + w + sin(seed + 3.5) * wobble, y + h + cos(seed + 3.5) * wobble,
        x + w - cornerRadius + sin(seed + 4) * wobble, y + h + cos(seed + 4) * wobble,
        x + w - cornerRadius + sin(seed + 4.5) * wobble, y + h + cos(seed + 4.5) * wobble
    );

    // Bottom left corner
    vertex(x + cornerRadius + sin(seed + 5) * wobble, y + h + cos(seed + 5) * wobble);
    bezierVertex(
        x + sin(seed + 5.5) * wobble, y + h + cos(seed + 5.5) * wobble,
        x + sin(seed + 6) * wobble, y + h - cornerRadius + cos(seed + 6) * wobble,
        x + sin(seed + 6.5) * wobble, y + h - cornerRadius + cos(seed + 6.5) * wobble
    );

    // Back to top left
    vertex(x + sin(seed + 7) * wobble, y + cornerRadius + cos(seed + 7) * wobble);
    bezierVertex(
        x + sin(seed + 7.5) * wobble, y + cos(seed + 7.5) * wobble,
        x + cornerRadius + sin(seed + 8) * wobble, y + cos(seed + 8) * wobble,
        x + cornerRadius + sin(seed) * wobble, y + cos(seed) * wobble
    );

    endShape(CLOSE);
}
