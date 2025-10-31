'use client';

import React, { useEffect, useRef, useState } from 'react';

// Ghibli-inspired Phaser game component for PlanetRise
export const GhibliGameComponent: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const gameRef = useRef<any>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const initGame = async () => {
      // Dynamic import Phaser to avoid SSR issues
      const PhaserModule = await import('phaser');
      const Phaser = PhaserModule.default;

      // Loading Scene - Totoro waiting at bus stop style
      class LoadingScene extends Phaser.Scene {
        private loadingText!: Phaser.GameObjects.Text;
        private totoro!: Phaser.GameObjects.Image;
        private raindrops!: Phaser.GameObjects.Group;

        constructor() {
          super({ key: 'LoadingScene' });
        }

        preload() {
          // Create loading text with Ghibli style
          this.loadingText = this.add.text(400, 400, 'Loading PlanetRise...', {
            fontSize: '24px',
            color: '#228B22',
            fontFamily: 'Comic Sans MS, cursive',
            stroke: '#FFF8DC',
            strokeThickness: 4
          }).setOrigin(0.5);

          // Create simple Totoro sprite placeholder
          const graphics = this.add.graphics();
          graphics.fillStyle(666666);
          graphics.fillCircle(400, 300, 40);
          graphics.generateTexture('totoro', 80, 80);
          graphics.destroy();

          this.totoro = this.add.image(400, 300, 'totoro');

          // Create floating animation for Totoro
          this.tweens.add({
            targets: this.totoro,
            y: '-=10',
            duration: 2000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
          });

          // Simulate loading progress
          this.load.on('progress', (progress: number) => {
            this.loadingText.setText(`Loading PlanetRise... ${Math.round(progress * 100)}%`);
          });
        }

        create() {
          // Transition to main scene
          this.time.delayedCall(1000, () => {
            this.scene.start('PlanetScene');
          });
        }
      }

      // Main Planet Scene - Ghibli-inspired planet with spirits
      class PlanetScene extends Phaser.Scene {
        private planet!: Phaser.GameObjects.Image;
        private spirits!: Phaser.GameObjects.Group;
        private carbonCredits: number = 0;
        private background!: Phaser.GameObjects.Image;
        private clouds!: Phaser.GameObjects.Group;

        constructor() {
          super({ key: 'PlanetScene' });
        }

        preload() {
          // Create planet texture
          this.createPlanetTexture();

          // Create spirit textures
          this.createSpiritTextures();

          // Create cloud textures
          this.createCloudTextures();
        }

        createPlanetTexture() {
          const graphics = this.add.graphics();

          // Planet base with gradient effect
          const gradient = graphics.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, '#87CEEB');
          gradient.addColorStop(0.5, '#228B22');
          gradient.addColorStop(1, '#8FBC8F');

          graphics.fillStyle(gradient);
          graphics.fillCircle(100, 100, 80);

          // Add some land masses
          graphics.fillStyle('#228B22');
          graphics.fillCircle(80, 90, 20);
          graphics.fillCircle(120, 110, 15);
          graphics.fillCircle(100, 130, 25);

          // Add atmosphere glow
          graphics.lineStyle(4, '#E6E6FA', 0.3);
          graphics.strokeCircle(100, 100, 85);

          graphics.generateTexture('planet', 200, 200);
          graphics.destroy();
        }

        createSpiritTextures() {
          // Forest spirit (Kodama-style)
          const graphics = this.add.graphics();

          // Spirit body
          graphics.fillStyle('#F0E68C');
          graphics.fillCircle(20, 20, 15);

          // Eyes
          graphics.fillStyle('#000000');
          graphics.fillCircle(15, 18, 2);
          graphics.fillCircle(25, 18, 2);

          // Glow effect
          graphics.lineStyle(2, '#FFF8DC', 0.5);
          graphics.strokeCircle(20, 20, 17);

          graphics.generateTexture('forest-spirit', 40, 40);
          graphics.destroy();

          // Water spirit
          const waterGraphics = this.add.graphics();

          waterGraphics.fillStyle('#4682B4');
          waterGraphics.fillCircle(20, 20, 12);

          waterGraphics.fillStyle('#87CEEB');
          waterGraphics.fillCircle(20, 20, 8);

          waterGraphics.lineStyle(2, '#87CEEB', 0.7);
          waterGraphics.strokeCircle(20, 20, 14);

          waterGraphics.generateTexture('water-spirit', 40, 40);
          waterGraphics.destroy();
        }

        createCloudTextures() {
          const graphics = this.add.graphics();

          graphics.fillStyle('#FFFFFF');
          graphics.fillCircle(30, 25, 15);
          graphics.fillCircle(45, 25, 18);
          graphics.fillCircle(60, 25, 12);
          graphics.fillCircle(38, 35, 20);
          graphics.fillCircle(52, 35, 15);

          graphics.generateTexture('cloud', 90, 60);
          graphics.destroy();
        }

        create() {
          // Create gradient background
          const bgGraphics = this.add.graphics();
          const bgGradient = bgGraphics.createLinearGradient(0, 0, 0, 600);
          bgGradient.addColorStop(0, '#87CEEB');
          bgGradient.addColorStop(0.7, '#FFF8DC');
          bgGradient.addColorStop(1, '#F0E68C');

          bgGraphics.fillStyle(bgGradient);
          bgGraphics.fillRect(0, 0, 800, 600);

          // Add floating clouds
          this.clouds = this.add.group();
          for (let i = 0; i < 3; i++) {
            const cloud = this.add.image(
              150 + i * 250,
              50 + Math.random() * 100,
              'cloud'
            ).setAlpha(0.7);

            // Animate clouds floating
            this.tweens.add({
              targets: cloud,
              x: '+=50',
              duration: 8000 + Math.random() * 4000,
              ease: 'Sine.easeInOut',
              yoyo: true,
              repeat: -1
            });

            this.clouds.add(cloud);
          }

          // Create main planet
          this.planet = this.add.image(400, 300, 'planet')
            .setInteractive()
            .setScale(1.5);

          // Add breathing animation to planet
          this.createBreathingAnimation(this.planet);

          // Create floating spirits around the planet
          this.spirits = this.add.group();
          this.createFloatingSpirits();

          // Add interactions
          this.planet.on('pointerdown', () => this.retireCarbon());
          this.planet.on('pointerover', () => this.planet.setTint(0xFFFFCC));
          this.planet.on('pointerout', () => this.planet.clearTint());

          // Add UI text
          this.add.text(400, 550, 'Click the planet to retire carbon credits!', {
            fontSize: '18px',
            color: '#228B22',
            fontFamily: 'Comic Sans MS, cursive',
            align: 'center'
          }).setOrigin(0.5);

          // Carbon credits counter
          this.add.text(100, 50, `Carbon Credits Retired: ${this.carbonCredits}`, {
            fontSize: '20px',
            color: '#228B22',
            fontFamily: 'Comic Sans MS, cursive',
            backgroundColor: '#FFF8DC',
            padding: { x: 10, y: 5 }
          }).setOrigin(0, 0);

          // Instructions
          this.add.text(700, 50, 'Tap spirits to learn more!', {
            fontSize: '16px',
            color: '#228B22',
            fontFamily: 'Comic Sans MS, cursive',
            align: 'right'
          }).setOrigin(1, 0);
        }

        createBreathingAnimation(target: Phaser.GameObjects.Image) {
          this.tweens.add({
            targets: target,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 3000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
          });
        }

        createFloatingSpirits() {
          const spiritTypes = ['forest-spirit', 'water-spirit'];

          for (let i = 0; i < 6; i++) {
            const spiritType = spiritTypes[i % spiritTypes.length];
            const spirit = this.add.image(
              200 + Math.random() * 400,
              150 + Math.random() * 300,
              spiritType
            ).setInteractive();

            // Floating animation
            this.tweens.add({
              targets: spirit,
              y: '-=15',
              duration: 2000 + Math.random() * 1000,
              ease: 'Sine.easeInOut',
              yoyo: true,
              repeat: -1,
              delay: Math.random() * 2000
            });

            // Gentle rotation
            this.tweens.add({
              targets: spirit,
              angle: 5,
              duration: 3000 + Math.random() * 2000,
              ease: 'Sine.easeInOut',
              yoyo: true,
              repeat: -1
            });

            // Add glow pulse
            this.tweens.add({
              targets: spirit,
              alpha: 0.7,
              duration: 1500 + Math.random() * 1000,
              ease: 'Sine.easeInOut',
              yoyo: true,
              repeat: -1
            });

            spirit.on('pointerdown', () => this.showSpiritDetails(spirit));
            spirit.on('pointerover', () => spirit.setTint(0xFFFFCC));
            spirit.on('pointerout', () => spirit.clearTint());

            this.spirits.add(spirit);
          }
        }

        retireCarbon() {
          this.carbonCredits += 100;
          this.createMagicalParticles(400, 300);
          this.updatePlanetGrowth();
        }

        createMagicalParticles(x: number, y: number) {
          // Create sparkle particles
          for (let i = 0; i < 12; i++) {
            const particle = this.add.circle(x, y, 3, 0xFFD700);

            this.tweens.add({
              targets: particle,
              x: x + (Math.random() - 0.5) * 200,
              y: y + (Math.random() - 0.5) * 200,
              alpha: 0,
              scale: 0,
              duration: 1500,
              ease: 'Quad.easeOut',
              onComplete: () => particle.destroy()
            });
          }

          // Add some flower petals
          const petalColors = [0xFFB6C1, 0xF0E68C, 0xE6E6FA];
          for (let i = 0; i < 8; i++) {
            const petal = this.add.circle(x, y, 5, petalColors[Math.floor(Math.random() * petalColors.length)]);

            this.tweens.add({
              targets: petal,
              x: x + (Math.random() - 0.5) * 150,
              y: y + 100 + Math.random() * 100,
              angle: Math.random() * 360,
              alpha: 0,
              duration: 2000,
              ease: 'Quad.easeOut',
              onComplete: () => petal.destroy()
            });
          }
        }

        updatePlanetGrowth() {
          // Add a new spirit when carbon is retired
          const spiritTypes = ['forest-spirit', 'water-spirit'];
          const newSpirit = this.add.image(
            300 + Math.random() * 200,
            200 + Math.random() * 200,
            spiritTypes[Math.floor(Math.random() * spiritTypes.length)]
          ).setInteractive();

          // Entry animation
          newSpirit.setScale(0);
          this.tweens.add({
            targets: newSpirit,
            scale: 1,
            duration: 500,
            ease: 'Back.easeOut',
            onComplete: () => {
              // Start floating animations after entry
              this.tweens.add({
                targets: newSpirit,
                y: '-=15',
                duration: 2000 + Math.random() * 1000,
                ease: 'Sine.easeInOut',
                yoyo: true,
                repeat: -1
              });
            }
          });

          newSpirit.on('pointerdown', () => this.showSpiritDetails(newSpirit));
          newSpirit.on('pointerover', () => newSpirit.setTint(0xFFFFCC));
          newSpirit.on('pointerout', () => newSpirit.clearTint());

          this.spirits.add(newSpirit);
        }

        showSpiritDetails(spirit: Phaser.GameObjects.Image) {
          // Create a cute message bubble
          const bubble = this.add.graphics();
          bubble.fillStyle('#FFF8DC');
          bubble.fillRoundedRect(spirit.x - 80, spirit.y - 60, 160, 40, 10);
          bubble.lineStyle(2, '#228B22');
          bubble.strokeRoundedRect(spirit.x - 80, spirit.y - 60, 160, 40, 10);

          // Triangle pointing to spirit
          bubble.fillStyle('#FFF8DC');
          bubble.fillTriangle(spirit.x - 10, spirit.y - 20, spirit.x + 10, spirit.y - 20, spirit.x, spirit.y);
          bubble.lineStyle(2, '#228B22');
          bubble.strokeTriangle(spirit.x - 10, spirit.y - 20, spirit.x + 10, spirit.y - 20, spirit.x, spirit.y);

          // Add text
          const messages = [
            "I'm helping the planet grow! 🌱",
            "Thank you for retiring carbon! 🌍",
            "Together we can make a difference! ✨",
            "Every little bit helps! 🌸"
          ];

          const text = this.add.text(spirit.x, spirit.y - 40,
            messages[Math.floor(Math.random() * messages.length)], {
            fontSize: '14px',
            color: '#228B22',
            fontFamily: 'Comic Sans MS, cursive',
            align: 'center',
            wordWrap: { width: 140 }
          }).setOrigin(0.5);

          // Remove bubble after a few seconds
          this.time.delayedCall(3000, () => {
            this.tweens.add({
              targets: [bubble, text],
              alpha: 0,
              duration: 500,
              onComplete: () => {
                bubble.destroy();
                text.destroy();
              }
            });
          });
        }
      }

      // Ghibli color palette configuration
      const GHIBLI_COLORS = {
        skyBlue: '#87CEEB',
        forestGreen: '#228B22',
        creamWhite: '#FFF8DC',
        sakuraPink: '#FFB6C1',
        mossGreen: '#8FBC8F',
        honeyGold: '#F0E68C',
        lavender: '#E6E6FA'
      };

      // Game configuration with Ghibli aesthetic
      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 800,
        height: 600,
        parent: 'ghibli-game-container',
        backgroundColor: GHIBLI_COLORS.skyBlue,
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
          width: 800,
          height: 600
        },
        physics: {
          default: 'arcade',
          arcade: {
            gravity: { y: 0 },
            debug: false
          }
        },
        scene: [LoadingScene, PlanetScene],
        render: {
          antialias: true,
          pixelArt: false
        }
      };

      // Initialize the game
      gameRef.current = new Phaser.Game(config);
    };

    initGame();

    // Cleanup on unmount
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
      }
    };
  }, [isClient]);

  if (!isClient) {
    return (
      <div
        className="w-full h-full min-h-[600px] flex items-center justify-center bg-gradient-to-b from-sky-200 to-green-100 rounded-2xl"
        style={{ fontFamily: 'Comic Sans MS, cursive' }}
      >
        <div className="text-center">
          <div className="text-4xl mb-2">🌸</div>
          <p className="text-green-700 font-bold text-xl">Loading Ghibli magic...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      id="ghibli-game-container"
      className="w-full h-full min-h-[600px] flex items-center justify-center bg-gradient-to-b from-sky-200 to-green-100 rounded-2xl"
      style={{ fontFamily: 'Comic Sans MS, cursive' }}
    >
      {/* Ghibli-style Phaser game will be rendered here */}
    </div>
  );
};

export default GhibliGameComponent;