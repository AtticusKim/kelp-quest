import React, { useEffect, useRef } from 'react';
import p5 from 'p5';

const KelpGame = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const sketch = (p) => {
      // Game State
      let gameState = 'playing';
      let currentRound = 1;
      let roundStartTime = 0;
      let roundDuration = 60;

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

      // Classes
      class Kelp {
        constructor(x, y) {
          this.x = x;
          this.y = y;
          this.growth = 0;
          this.maxGrowth = 100;
          this.age = 0;
          this.sway = p.random(p.TWO_PI);
          this.alive = true;
        }

        update() {
          if (!this.alive) return;

          this.age += p.deltaTime / 1000;
          this.sway += 0.02;

          let growthRate = 0.5 * kelpGrowthMultiplier;
          if (heatWaveActive) {
            growthRate *= 0.6;
          }

          if (this.growth < this.maxGrowth) {
            this.growth += growthRate * (p.deltaTime / 1000);
          }

          // Carbon capture (faster in early rounds)
          if (this.growth > 20) {
            let roundMultiplier = currentRound <= 2 ? 2.0 : 1.0;
            carbon += 0.05 * carbonCaptureMultiplier * roundMultiplier * (p.deltaTime / 1000);
            nutrients += 0.02 * (p.deltaTime / 1000);
          }

          if (p.frameCount % 60 === 0) {
            energy += oceanHealth / 100;
          }
        }

        display() {
          if (!this.alive) return;

          p.push();
          p.translate(this.x, this.y);

          let swayOffset = p.sin(this.sway) * 5;
          p.strokeWeight(3);
          p.stroke(34, 139, 34);
          p.noFill();

          let height = p.map(this.growth, 0, this.maxGrowth, 10, 80);

          p.beginShape();
          for (let i = 0; i <= 10; i++) {
            let t = i / 10;
            let yPos = -height * t;
            let xOffset = p.sin(this.sway + t * p.PI) * 8;
            p.curveVertex(xOffset + swayOffset * t, yPos);
          }
          p.endShape();

          p.fill(34, 139, 34);
          p.noStroke();
          for (let i = 0; i < height / 15; i++) {
            let leafY = -15 * i;
            let leafX = p.sin(this.sway + i) * 6;
            p.ellipse(leafX + swayOffset, leafY, 8, 12);
          }

          p.pop();
        }

        die() {
          this.alive = false;
          oceanHealth = p.max(0, oceanHealth - 5);
        }
      }

      class Plastic {
        constructor() {
          this.x = -50;
          this.y = p.random(100, 400);
          this.speed = p.random(1, 2);
          this.size = p.random(15, 25);
          this.rotation = p.random(p.TWO_PI);
          this.type = p.random() > 0.5 ? 'bottle' : 'bag';
          this.removed = false;
        }

        update() {
          if (this.removed) return;

          this.x += this.speed;
          this.rotation += 0.02;

          for (let kelp of kelps) {
            if (kelp.alive && p.dist(this.x, this.y, kelp.x, kelp.y) < 30) {
              kelp.die();
              this.removed = true;
              createImpactParticles(this.x, this.y);
            }
          }
        }

        display() {
          if (this.removed) return;

          p.push();
          p.translate(this.x, this.y);
          p.rotate(this.rotation);

          p.fill(255, 100, 100, 80);
          p.noStroke();
          if (this.type === 'bottle') {
            p.rect(-this.size/2 - 3, -this.size/2 - 3, this.size + 6, this.size * 1.5 + 6, 7);
          } else {
            p.ellipse(0, 0, this.size * 1.4, this.size * 1.2);
          }

          p.fill(255, 150, 150, 230);
          p.stroke(220, 100, 100);
          p.strokeWeight(3);

          if (this.type === 'bottle') {
            p.rect(-this.size/2, -this.size/2, this.size, this.size * 1.5, 5);
          } else {
            p.ellipse(0, 0, this.size * 1.2, this.size);
          }

          p.pop();
        }

        isOffScreen() {
          return this.x > p.width + 50 || this.removed;
        }

        clickedOn(mx, my) {
          return !this.removed && p.dist(mx, my, this.x, this.y) < this.size;
        }

        remove() {
          this.removed = true;
          createSuccessParticles(this.x, this.y);
          oceanHealth = p.min(100, oceanHealth + 2);
        }
      }

      class Urchin {
        constructor() {
          this.x = p.random(100, p.width - 100);
          this.y = p.height - 60;
          this.targetKelp = null;
          this.eating = false;
          this.size = 20;
          this.removed = false;
        }

        update() {
          if (this.removed) return;

          if (!this.targetKelp || !this.targetKelp.alive) {
            let nearest = null;
            let nearestDist = Infinity;

            for (let kelp of kelps) {
              if (kelp.alive) {
                let d = p.dist(this.x, this.y, kelp.x, kelp.y);
                if (d < nearestDist) {
                  nearestDist = d;
                  nearest = kelp;
                }
              }
            }

            this.targetKelp = nearest;
          }

          if (this.targetKelp && this.targetKelp.alive) {
            let angle = p.atan2(this.targetKelp.y - this.y, this.targetKelp.x - this.x);
            this.x += p.cos(angle) * 0.5;
            this.y += p.sin(angle) * 0.5;

            if (p.dist(this.x, this.y, this.targetKelp.x, this.targetKelp.y) < 25) {
              if (p.frameCount % 120 === 0) {
                this.targetKelp.die();
                this.targetKelp = null;
              }
            }
          }
        }

        display() {
          if (this.removed) return;

          p.push();
          p.translate(this.x, this.y);

          p.fill(100, 50, 100);
          p.stroke(80, 40, 80);
          p.strokeWeight(2);
          p.ellipse(0, 0, this.size, this.size);

          p.stroke(80, 40, 80);
          p.strokeWeight(2);
          for (let i = 0; i < 12; i++) {
            let angle = (i / 12) * p.TWO_PI;
            let x1 = p.cos(angle) * (this.size / 2);
            let y1 = p.sin(angle) * (this.size / 2);
            let x2 = p.cos(angle) * (this.size / 2 + 8);
            let y2 = p.sin(angle) * (this.size / 2 + 8);
            p.line(x1, y1, x2, y2);
          }

          p.pop();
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

          if (!this.targetUrchin || this.targetUrchin.removed) {
            let nearest = null;
            let nearestDist = Infinity;

            for (let urchin of urchins) {
              if (!urchin.removed) {
                let d = p.dist(this.x, this.y, urchin.x, urchin.y);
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

          if (this.targetUrchin && !this.targetUrchin.removed) {
            let angle = p.atan2(this.targetUrchin.y - this.y, this.targetUrchin.x - this.x);
            this.x += p.cos(angle) * this.speed;
            this.y += p.sin(angle) * this.speed;

            if (p.dist(this.x, this.y, this.targetUrchin.x, this.targetUrchin.y) < 30) {
              this.targetUrchin.remove();
              this.targetUrchin = null;
            }
          }
        }

        display() {
          if (this.done) return;

          p.push();
          p.translate(this.x, this.y);

          p.fill(139, 90, 43);
          p.stroke(100, 60, 30);
          p.strokeWeight(2);
          p.ellipse(0, 0, 35, 25);

          p.ellipse(-15, -5, 20, 20);

          p.fill(0);
          p.noStroke();
          p.ellipse(-18, -8, 4, 4);
          p.ellipse(-12, -8, 4, 4);

          p.fill(255, 150, 150);
          p.ellipse(-15, -2, 3, 3);

          p.pop();
        }
      }

      class Particle {
        constructor(x, y, col) {
          this.x = x;
          this.y = y;
          this.vx = p.random(-2, 2);
          this.vy = p.random(-2, 2);
          this.life = 255;
          this.color = col;
        }

        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.life -= 5;
        }

        display() {
          p.push();
          p.noStroke();
          p.fill(p.red(this.color), p.green(this.color), p.blue(this.color), this.life);
          p.ellipse(this.x, this.y, 6, 6);
          p.pop();
        }

        isDead() {
          return this.life <= 0;
        }
      }

      // Particle Effects
      function createSuccessParticles(x, y) {
        for (let i = 0; i < 10; i++) {
          particles.push(new Particle(x, y, p.color(150, 255, 150)));
        }
      }

      function createImpactParticles(x, y) {
        for (let i = 0; i < 10; i++) {
          particles.push(new Particle(x, y, p.color(255, 100, 100)));
        }
      }

      // Helper Functions
      function setGradient(x, y, w, h, c1, c2) {
        p.noFill();
        for (let i = y; i <= y + h; i++) {
          let inter = p.map(i, y, y + h, 0, 1);
          let c = p.lerpColor(c1, c2, inter);
          p.stroke(c);
          p.line(x, i, x + w, i);
        }
      }

      function drawWobblyRect(x, y, w, h, cornerRadius) {
        p.beginShape();

        let wobble = 2;
        let seed = x + y;

        p.vertex(x + cornerRadius + p.sin(seed) * wobble, y + p.cos(seed) * wobble);

        p.vertex(x + w - cornerRadius + p.sin(seed + 1) * wobble, y + p.cos(seed + 1) * wobble);
        p.bezierVertex(
          x + w + p.sin(seed + 1.5) * wobble, y + p.cos(seed + 1.5) * wobble,
          x + w + p.sin(seed + 2) * wobble, y + p.cos(seed + 2) * wobble,
          x + w + p.sin(seed + 2.5) * wobble, y + cornerRadius + p.cos(seed + 2.5) * wobble
        );

        p.vertex(x + w + p.sin(seed + 3) * wobble, y + h - cornerRadius + p.cos(seed + 3) * wobble);
        p.bezierVertex(
          x + w + p.sin(seed + 3.5) * wobble, y + h + p.cos(seed + 3.5) * wobble,
          x + w - cornerRadius + p.sin(seed + 4) * wobble, y + h + p.cos(seed + 4) * wobble,
          x + w - cornerRadius + p.sin(seed + 4.5) * wobble, y + h + p.cos(seed + 4.5) * wobble
        );

        p.vertex(x + cornerRadius + p.sin(seed + 5) * wobble, y + h + p.cos(seed + 5) * wobble);
        p.bezierVertex(
          x + p.sin(seed + 5.5) * wobble, y + h + p.cos(seed + 5.5) * wobble,
          x + p.sin(seed + 6) * wobble, y + h - cornerRadius + p.cos(seed + 6) * wobble,
          x + p.sin(seed + 6.5) * wobble, y + h - cornerRadius + p.cos(seed + 6.5) * wobble
        );

        p.vertex(x + p.sin(seed + 7) * wobble, y + cornerRadius + p.cos(seed + 7) * wobble);
        p.bezierVertex(
          x + p.sin(seed + 7.5) * wobble, y + p.cos(seed + 7.5) * wobble,
          x + cornerRadius + p.sin(seed + 8) * wobble, y + p.cos(seed + 8) * wobble,
          x + cornerRadius + p.sin(seed) * wobble, y + p.cos(seed) * wobble
        );

        p.endShape(p.CLOSE);
      }

      function drawButton(x, y, w, h, label, enabled) {
        p.push();
        if (enabled) {
          p.fill(140, 220, 140);
          p.stroke(90, 180, 90);
        } else {
          p.fill(180, 180, 180);
          p.stroke(140, 140, 140);
        }
        p.strokeWeight(3);

        drawWobblyRect(x, y, w, h, 12);

        p.fill(enabled ? 40 : 120);
        p.noStroke();
        p.textSize(13);
        p.textAlign(p.CENTER, p.CENTER);
        p.text(label, x + w/2, y + h/2);
        p.pop();
      }

      function isInRect(x, y, rx, ry, rw, rh) {
        return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;
      }

      // Game State Management
      function handleRoundEvents() {
        let elapsed = (p.millis() - roundStartTime) / 1000;

        if (currentRound >= 2 && hasCleanPlastic) {
          if (elapsed - lastPlasticSpawn > p.random(3, 5)) {
            plastics.push(new Plastic());
            lastPlasticSpawn = elapsed;
          }
        }

        if (currentRound >= 3 && hasOtters) {
          if (elapsed - lastUrchinSpawn > p.random(8, 12)) {
            urchins.push(new Urchin());
            lastUrchinSpawn = elapsed;
          }
        }

        if (currentRound >= 4) {
          if (!heatWaveActive && p.random() < 0.002) {
            heatWaveActive = true;
            heatWaveTimer = 0;
          }

          if (heatWaveActive) {
            heatWaveTimer += p.deltaTime / 1000;
            if (heatWaveTimer > 10) {
              heatWaveActive = false;
            }
          }
        }
      }

      function displayHUD() {
        p.push();
        p.fill(255, 255, 255, 240);
        p.stroke(80, 120, 180);
        p.strokeWeight(3);
        drawWobblyRect(10, 10, 250, 140, 15);
        p.pop();

        p.noStroke();
        p.fill(0);
        p.textSize(14);
        p.textAlign(p.LEFT);
        p.text(`Round ${currentRound} - Year ${year.toFixed(1)}/10`, 20, 30);
        p.text(`Carbon: ${carbon.toFixed(1)}/${currentTarget} tons`, 20, 50);
        p.text(`Ocean Health: ${oceanHealth.toFixed(0)}%`, 20, 70);
        p.text(`Nutrients: ${nutrients.toFixed(0)}`, 20, 90);
        p.text(`Energy: ${energy.toFixed(0)}`, 20, 110);
        p.text(`Kelp Forests: ${kelps.filter(k => k.alive).length}`, 20, 130);

        let buttonY = 170;
        let buttonOffset = 0;

        drawButton(10, buttonY + buttonOffset, 180, 35, '🪴 Plant Kelp (10 nut)', nutrients >= 10);
        buttonOffset += 45;

        if (hasOtters && urchins.length > 0) {
          let canDeploy = energy >= 20 && otterCooldown <= 0;
          let label = otterCooldown > 0 ?
            `🦦 Otters (${otterCooldown.toFixed(0)}s)` :
            '🦦 Deploy Otters (20 E)';
          drawButton(10, buttonY + buttonOffset, 180, 35, label, canDeploy);
          buttonOffset += 45;
        }

        if (currentRound >= 3 && !hasResearch) {
          drawButton(10, buttonY + buttonOffset, 180, 35, '🔬 Research (50 E)', energy >= 50);
        }

        if (hasCleanPlastic && plastics.length > 0) {
          p.push();
          p.fill(255, 255, 180, 220);
          p.stroke(255, 200, 100);
          p.strokeWeight(3);
          drawWobblyRect(10, buttonY + buttonOffset + 10, 180, 45, 15);
          p.fill(80, 60, 0);
          p.noStroke();
          p.textSize(12);
          p.textAlign(p.CENTER, p.CENTER);
          p.text('👆 Click plastic\nbottles to remove!', 100, buttonY + buttonOffset + 33);
          p.pop();
        }

        if (heatWaveActive) {
          p.push();
          p.fill(255, 120, 60, 180);
          p.stroke(255, 200, 100);
          p.strokeWeight(4);
          drawWobblyRect(p.width / 2 - 250, p.height / 2 - 35, 500, 70, 20);
          p.fill(255, 255, 255);
          p.noStroke();
          p.textSize(26);
          p.textAlign(p.CENTER, p.CENTER);
          p.text('🌡️ HEAT WAVE! Growth Slowed!', p.width / 2, p.height / 2);
          p.pop();
        }
      }

      function drawGameplay() {
        setGradient(0, 0, p.width, p.height,
          heatWaveActive ? p.color(255, 200, 150) : p.color(100, 180, 255),
          p.color(30, 60, 120)
        );

        p.fill(139, 119, 101);
        p.noStroke();
        p.rect(0, p.height - 50, p.width, 50);

        for (let i = 0; i < 100; i++) {
          p.fill(160, 140, 120, 100);
          p.ellipse(p.random(p.width), p.random(p.height - 50, p.height), p.random(2, 5), p.random(2, 5));
        }

        let elapsed = (p.millis() - roundStartTime) / 1000;
        year = (currentRound - 1) * 2 + (elapsed / roundDuration) * 2;

        for (let kelp of kelps) {
          kelp.update();
          kelp.display();
        }

        for (let i = plastics.length - 1; i >= 0; i--) {
          plastics[i].update();
          plastics[i].display();
          if (plastics[i].isOffScreen()) {
            plastics.splice(i, 1);
          }
        }

        for (let i = urchins.length - 1; i >= 0; i--) {
          urchins[i].update();
          urchins[i].display();
          if (urchins[i].removed) {
            urchins.splice(i, 1);
          }
        }

        for (let i = otters.length - 1; i >= 0; i--) {
          otters[i].update();
          otters[i].display();
          if (otters[i].done) {
            otters.splice(i, 1);
          }
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          particles[i].update();
          particles[i].display();
          if (particles[i].isDead()) {
            particles.splice(i, 1);
          }
        }

        handleRoundEvents();

        if (otterCooldown > 0) {
          otterCooldown -= p.deltaTime / 1000;
        }

        displayHUD();

        if (carbon >= currentTarget || elapsed >= roundDuration) {
          advanceRound();
        }

        if (p.frameCount % 300 === 0) {
          oceanHealth = p.max(0, oceanHealth - 1);
        }
      }

      function drawReefReport() {
        p.background(20, 40, 60);

        p.fill(255);
        p.textSize(32);
        p.textAlign(p.CENTER);
        p.text('🪸 Reef Report', p.width / 2, 80);

        p.textSize(18);
        p.textAlign(p.LEFT);
        p.text(`Round ${currentRound - 1} Complete!`, 100, 140);
        p.text(`Total Carbon Captured: ${carbon.toFixed(1)} tons`, 100, 180);
        p.text(`Ocean Health: ${oceanHealth.toFixed(0)}%`, 100, 210);
        p.text(`Kelp Forests: ${kelps.filter(k => k.alive).length}`, 100, 240);
        p.text(`Biodiversity Index: ${totalBiodiversity}`, 100, 270);

        if (upgradeOptions.length > 0) {
          p.textSize(20);
          p.textAlign(p.CENTER);
          p.text('Choose an Upgrade:', p.width / 2, 330);

          for (let i = 0; i < upgradeOptions.length; i++) {
            let x = 120 + i * 200;
            let y = 380;

            p.push();
            if (selectedUpgrade === i) {
              p.fill(120, 220, 120);
              p.stroke(80, 180, 80);
            } else {
              p.fill(100, 140, 200);
              p.stroke(70, 100, 150);
            }
            p.strokeWeight(4);
            drawWobblyRect(x, y, 180, 100, 15);
            p.pop();

            p.fill(255);
            p.noStroke();
            p.textSize(15);
            p.textAlign(p.CENTER, p.TOP);
            p.text(upgradeOptions[i].name, x + 90, y + 20);

            p.textSize(12);
            p.textAlign(p.CENTER, p.TOP);
            let words = upgradeOptions[i].description.split(' ');
            let line = '';
            let yOffset = y + 50;
            for (let word of words) {
              let testLine = line + word + ' ';
              if (p.textWidth(testLine) > 150 && line.length > 0) {
                p.text(line, x + 90, yOffset);
                line = word + ' ';
                yOffset += 16;
              } else {
                line = testLine;
              }
            }
            p.text(line, x + 90, yOffset);
          }

          p.push();
          p.fill(120, 220, 120);
          p.stroke(255, 255, 200);
          p.strokeWeight(4);
          drawWobblyRect(p.width / 2 - 75, 520, 150, 40, 10);
          p.fill(255);
          p.noStroke();
          p.textSize(18);
          p.textAlign(p.CENTER, p.CENTER);
          p.text('Continue →', p.width / 2, 540);
          p.pop();
        } else {
          p.push();
          p.fill(120, 220, 120);
          p.stroke(255, 255, 200);
          p.strokeWeight(4);
          drawWobblyRect(p.width / 2 - 75, 400, 150, 40, 10);
          p.fill(255);
          p.noStroke();
          p.textSize(18);
          p.textAlign(p.CENTER, p.CENTER);
          p.text('Continue →', p.width / 2, 420);
          p.pop();
        }
      }

      function drawEndgame() {
        p.background(20, 40, 60);

        p.fill(255);
        p.textSize(40);
        p.textAlign(p.CENTER);
        p.text('🌊 Kelp Quest Complete!', p.width / 2, 80);

        p.textSize(20);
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

        p.text(emoji, p.width / 2, 150);
        p.textSize(18);
        p.text(message, p.width / 2, 220);

        p.textSize(16);
        p.textAlign(p.LEFT);
        p.text(`Final Carbon Captured: ${carbon.toFixed(1)} tons`, 200, 280);
        p.text(`Final Ocean Health: ${oceanHealth.toFixed(0)}%`, 200, 310);
        p.text(`Kelp Forests Created: ${kelps.length}`, 200, 340);
        p.text(`Biodiversity Index: ${totalBiodiversity}`, 200, 370);

        p.push();
        p.fill(120, 220, 120);
        p.stroke(255, 255, 200);
        p.strokeWeight(4);
        drawWobblyRect(p.width / 2 - 75, 450, 150, 40, 10);
        p.fill(255);
        p.noStroke();
        p.textSize(18);
        p.textAlign(p.CENTER, p.CENTER);
        p.text('Play Again ↻', p.width / 2, 470);
        p.pop();
      }

      function advanceRound() {
        gameState = 'reefReport';
        totalBiodiversity = kelps.filter(k => k.alive).length + otters.length;

        upgradeOptions = [];

        if (currentRound === 1) {
          upgradeOptions.push({
            name: '🧴 Clean Plastic',
            description: 'Remove drifting plastic before it harms kelp',
            type: 'cleanPlastic'
          });
        } else if (currentRound === 2) {
          upgradeOptions.push({
            name: '🦦 Sea Otters',
            description: 'Deploy otters to remove urchins',
            type: 'otters'
          });
        } else if (currentRound >= 3) {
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

          for (let i = 0; i < 3 && options.length > 0; i++) {
            let idx = p.floor(p.random(options.length));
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
          oceanHealth = p.min(100, oceanHealth + 20);
        }
      }

      function continueToNextRound() {
        currentRound++;

        if (currentRound > 5) {
          gameState = 'endgame';
        } else {
          gameState = 'playing';
          currentTarget = roundTargets[currentRound - 1];
          roundStartTime = p.millis();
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
        roundStartTime = p.millis();
        gameState = 'playing';
      }

      function handleGameplayClick() {
        let buttonY = 170;
        let buttonOffset = 0;

        if (isInRect(p.mouseX, p.mouseY, 10, buttonY + buttonOffset, 180, 35) && nutrients >= 10) {
          kelps.push(new Kelp(p.width / 2, p.height - 100));
          nutrients -= 10;
          return;
        }
        buttonOffset += 45;

        if (hasOtters && urchins.length > 0) {
          if (isInRect(p.mouseX, p.mouseY, 10, buttonY + buttonOffset, 180, 35)) {
            if (energy >= 20 && otterCooldown <= 0) {
              otters.push(new Otter(p.width / 2, p.height / 2));
              energy -= 20;
              otterCooldown = 5;
              return;
            }
          }
          buttonOffset += 45;
        }

        if (currentRound >= 3 && !hasResearch) {
          if (isInRect(p.mouseX, p.mouseY, 10, buttonY + buttonOffset, 180, 35)) {
            if (energy >= 50) {
              energy -= 50;
              hasResearch = true;
              kelpGrowthMultiplier = 1.25;
              carbonCaptureMultiplier = 1.1;
              return;
            }
          }
        }

        if (hasCleanPlastic) {
          for (let plastic of plastics) {
            if (plastic.clickedOn(p.mouseX, p.mouseY)) {
              plastic.remove();
              break;
            }
          }
        }
      }

      function handleReefReportClick() {
        if (upgradeOptions.length > 0) {
          for (let i = 0; i < upgradeOptions.length; i++) {
            let x = 120 + i * 200;
            let y = 380;
            if (isInRect(p.mouseX, p.mouseY, x, y, 180, 100)) {
              selectedUpgrade = i;
            }
          }

          if (isInRect(p.mouseX, p.mouseY, p.width / 2 - 75, 520, 150, 40)) {
            if (selectedUpgrade !== null) {
              applyUpgrade(upgradeOptions[selectedUpgrade]);
              continueToNextRound();
            }
          }
        } else {
          if (isInRect(p.mouseX, p.mouseY, p.width / 2 - 75, 400, 150, 40)) {
            continueToNextRound();
          }
        }
      }

      function handleEndgameClick() {
        if (isInRect(p.mouseX, p.mouseY, p.width / 2 - 75, 450, 150, 40)) {
          restartGame();
        }
      }

      // p5.js lifecycle methods
      p.setup = () => {
        p.createCanvas(800, 600);
        roundStartTime = p.millis();
        currentTarget = roundTargets[currentRound - 1];
      };

      p.draw = () => {
        if (gameState === 'playing') {
          drawGameplay();
        } else if (gameState === 'reefReport') {
          drawReefReport();
        } else if (gameState === 'endgame') {
          drawEndgame();
        }
      };

      p.mouseDragged = () => {
        if (gameState !== 'playing') return;

        if (nutrients >= 10 && p.mouseY > 100 && p.mouseY < p.height - 50) {
          kelps.push(new Kelp(p.mouseX, p.constrain(p.mouseY, 100, p.height - 50)));
          nutrients -= 10;
        }
      };

      p.mouseClicked = () => {
        if (gameState === 'playing') {
          handleGameplayClick();
        } else if (gameState === 'reefReport') {
          handleReefReportClick();
        } else if (gameState === 'endgame') {
          handleEndgameClick();
        }
      };
    };

    const p5Instance = new p5(sketch, canvasRef.current);

    return () => {
      p5Instance.remove();
    };
  }, []);

  return <div ref={canvasRef}></div>;
};

export default KelpGame;
