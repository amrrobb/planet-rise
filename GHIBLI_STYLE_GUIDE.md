# 🌸 PlanetRise Ghibli Style Guide

## 🎨 Ghibli Aesthetic for Carbon Credit Gaming

**Vision**: Create a beautiful, heartwarming carbon credit game with the magical, nature-loving aesthetic of Studio Ghibli films like *My Neighbor Totoro*, *Princess Mononoke*, and *Spirited Away*.

## 🎯 Core Ghibli Design Principles

### 1. **Soft, Rounded Shapes**
- Circular and organic forms
- No sharp edges or aggressive angles
- Gentle curves inspired by nature
- Cloud-like, flowing shapes

### 2. **Pastel Color Palette**
```css
/* Ghibli Color System */
--sky-blue: #87CEEB;           /* Soft sky blue */
--forest-green: #228B22;       /* Deep forest green */
--earth-brown: #8B4513;        /* Warm earth brown */
--cream-white: #FFF8DC;        /* Soft cream white */
--sakura-pink: #FFB6C1;        /* Cherry blossom pink */
--moss-green: #8FBC8F;         /* Moss green */
--lavender: #E6E6FA;           /* Soft lavender */
--honey-gold: #F0E68C;         /* Warm honey gold */
--misty-gray: #D3D3D3;         /* Soft gray */
--ocean-blue: #4682B4;         /* Ocean blue */
```

### 3. **Hand-drawn Textures**
- Watercolor-style backgrounds
- Soft gradient transitions
- Paper-like textures
- Gentle brush strokes

### 4. **Cute, Expressive Characters**
- Large, expressive eyes
- Simple, friendly expressions
- Small, floating companion spirits
- Anthropomorphized nature elements

## 🌍 PlanetRise Ghibli Component Design

### **The Planet (Totoro-inspired)**
- **Shape**: Soft, round planet with gentle hills
- **Textures**: Watercolor-style continents
- **Animation**: Gentle breathing/pulsing
- **Features**:
  - Small forest spirits (like Kodama) floating around
  - Soft glowing atmosphere
  - Gentle cloud movements
  - Seasonal changes based on carbon retirement

### **Carbon Credits (Forest Spirits)**
- **Design**: Small, cute forest spirits
- **Animation**: Floating, gentle bobbing
- **Varieties**: Different spirits for different project types
  - **Forest Projects**: Tree spirits with leaves
  - **Ocean Projects**: Water droplet spirits
  - **Renewable Energy**: Light/orb spirits
  - **Community Projects**: Heart-shaped spirits

### **UI Elements (Ghibli-inspired)**
- **Buttons**: Rounded, soft edges with gentle hover
- **Cards**: Paper texture with soft shadows
- **Icons**: Hand-drawn style icons
- **Backgrounds**: Watercolor landscapes
- **Typography**: Soft, rounded fonts

## 🎮 Phaser 3 Implementation Plan

### **Game Scenes Structure**
```typescript
// Ghibli-inspired scenes
1. LoadingScene    - Totoro waiting at bus stop animation
2. MainMenuScene  - Forest clearing with options
3. PlanetScene    - Main planet view with spirits
4. MarketScene    - Village market for carbon credits
5. ProfileScene   - Spirit collection gallery
```

### **Asset Requirements**

#### **Planet Assets**
```
/assets/ghibli/planet/
├── planet-base.png           // Main planet body
├── planet-atmosphere.png     // Glowing atmosphere
├── clouds.png               // Floating clouds
├── forest-spirits.png       // Small tree spirits (spritesheet)
├── seasonal-overlays/       // Spring/Summer/Fall/Winter
│   ├── spring-blossoms.png
│   ├── summer-leaves.png
│   ├── autumn-leaves.png
│   └── winter-snow.png
```

#### **Character Spirits**
```
/assets/ghibli/spirits/
├── kodama-tree.png          // Tree spirits (animated)
├── soot-sprite.png          // Carbon soot sprites
├── light-orb.png            // Renewable energy spirits
├── water-droplet.png        // Ocean project spirits
├── heart-spirit.png         // Community project spirits
└── companion-spirits/       // Player companions
    ├── totoro-spirit.png
    ├── catbus-spirit.png
    └── forest-sprite.png
```

#### **UI Elements**
```
/assets/ghibli/ui/
├── buttons/
│   ├── primary-button.png
│   ├── secondary-button.png
│   └── icon-buttons.png
├── cards/
│   ├── carbon-card.png
│   ├── achievement-card.png
│   └── profile-card.png
├── backgrounds/
│   ├── forest-clearing.png
│   ├── sky-gradient.png
│   └── paper-texture.png
└── icons/
    ├── coin-icon.png
    ├── tree-icon.png
    └── achievement-icon.png
```

## 🌟 Animation Styles

### **1. Breathing/Pulsing Animations**
```javascript
// Gentle breathing animation for planet
function createBreathingAnimation(planet) {
    this.tweens.add({
        targets: planet,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 3000,
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1
    });
}
```

### **2. Floating Spirits**
```javascript
// Gentle floating animation for spirits
function createFloatingSpirit(spirit) {
    this.tweens.add({
        targets: spirit,
        y: '-=10',
        duration: 2000,
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 1000
    });
}
```

### **3. Particle Effects**
```javascript
// Magical particle effects
function createMagicalParticles(x, y) {
    const particles = this.add.particles(x, y, 'sparkle', {
        speed: { min: 20, max: 40 },
        scale: { start: 0.1, end: 0 },
        lifespan: 2000,
        quantity: 3,
        blendMode: 'ADD'
    });
}
```

## 🏞️ Scene Designs

### **Main Planet Scene**
- **Background**: Watercolor sky gradient
- **Planet**: Central, gently breathing planet
- **Spirits**: Floating forest spirits around planet
- **UI**: Paper-texture cards with rounded corners
- **Interaction**: Tap spirits to see carbon credit details

### **Marketplace Scene**
- **Setting**: Ghibli-style village market
- **Stalls**: Different types of carbon project stalls
- **Vendors**: Cute spirit vendors for each project type
- **Interaction**: Browse stalls like a traditional market

### **Achievement Gallery**
- **Setting**: Forest clearing with spirit collection
- **Display**: Floating achievement spirits
- **Interaction**: Tap spirits to see details and effects

## 🎨 Phaser + Next.js Integration

### **Component Structure**
```typescript
// GhibliGameComponent.tsx
import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';

export const GhibliGameComponent: React.FC = () => {
    const gameRef = useRef<Phaser.Game | null>(null);

    useEffect(() => {
        const config: Phaser.Types.Core.GameConfig = {
            type: Phaser.AUTO,
            width: 800,
            height: 600,
            parent: 'ghibli-game-container',
            backgroundColor: '#87CEEB', // Sky blue
            scene: [LoadingScene, PlanetScene, MarketScene, ProfileScene],
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 },
                    debug: false
                }
            }
        };

        gameRef.current = new Phaser.Game(config);

        return () => {
            gameRef.current?.destroy(true);
        };
    }, []);

    return <div id="ghibli-game-container" className="ghibli-game" />;
};
```

### **Game Scenes Integration**
```typescript
// scenes/PlanetScene.ts
export class PlanetScene extends Phaser.Scene {
    private planet!: Phaser.GameObjects.Image;
    private spirits!: Phaser.GameObjects.Group;
    private carbonCredits: number = 0;

    constructor() {
        super({ key: 'PlanetScene' });
    }

    preload() {
        this.load.image('planet', 'assets/ghibli/planet/planet-base.png');
        this.load.image('spirit', 'assets/ghibli/spirits/kodama-tree.png');
        this.load.spritesheet('forest-spirits', 'assets/ghibli/spirits/kodama-tree.png', {
            frameWidth: 32,
            frameHeight: 32
        });
    }

    create() {
        // Create planet with breathing animation
        this.planet = this.add.image(400, 300, 'planet').setInteractive();
        this.createBreathingAnimation(this.planet);

        // Create floating spirits
        this.spirits = this.add.group();
        for (let i = 0; i < 5; i++) {
            const spirit = this.add.image(
                200 + Math.random() * 400,
                150 + Math.random() * 300,
                'forest-spirits'
            );
            this.createFloatingSpirit(spirit);
            this.spirits.add(spirit);
        }

        // Add interactions
        this.planet.on('pointerdown', () => this.retireCarbon());
        this.spirits.children.iterate((spirit: any) => {
            spirit.setInteractive();
            spirit.on('pointerdown', () => this.showSpiritDetails(spirit));
        });
    }

    retireCarbon() {
        this.carbonCredits += 100;
        this.createMagicalParticles(400, 300);
        this.updatePlanetGrowth();
    }

    updatePlanetGrowth() {
        // Add more spirits, change planet appearance
        const newSpirit = this.add.image(
            200 + Math.random() * 400,
            150 + Math.random() * 300,
            'forest-spirits'
        );
        this.createFloatingSpirit(newSpirit);
        this.spirits.add(newSpirit);
    }
}
```

## 🌟 Implementation Roadmap

### **Phase 1: Basic Ghibli Integration (Week 1)**
1. ✅ Install Phaser 3
2. Create basic Ghibli color palette
3. Design simple planet and spirit assets
4. Implement basic breathing animation
5. Create simple floating spirits

### **Phase 2: Core Game Mechanics (Week 2)**
1. Implement carbon retirement interactions
2. Create marketplace scene
3. Add achievement system
4. Integrate with existing Hedera functionality

### **Phase 3: Polish and Details (Week 3)**
1. Add particle effects and animations
2. Create detailed spirit variations
3. Implement seasonal changes
4. Add sound effects (optional)

### **Phase 4: Integration and Testing (Week 4)**
1. Integrate with Next.js routing
2. Test with Hedera contracts
3. Optimize performance
4. Final polish and bug fixes

## 🎯 Success Metrics

### **Visual Quality**
- Ghibli aesthetic clearly recognizable
- Smooth 60fps animations
- Heartwarming, engaging experience
- Professional game quality

### **User Experience**
- Intuitive, touch-friendly interactions
- Emotional connection to carbon retirement
- delightful micro-interactions
- Memorable gaming experience

### **Technical Performance**
- Fast loading times
- Smooth animations on mobile devices
- No performance issues with spirit counts
- Stable integration with blockchain features

---

**Ready to create the most heartwarming carbon credit game ever? Let's make PlanetRise magical! 🌸🌍✨**