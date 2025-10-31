# 🎨 PlanetRise Public Assets

## 📁 Clean Architecture (DRY + KISS)

All static assets are organized here for direct browser access. No redundant folders, just clean organization.

```
public/assets/
├── 📋 README.md              # This file
├── 🎨 brand/                 # Brand identity assets
├── 🌍 images/                # Images and photos
├── 🎮 icons/                 # SVG icons
├── 🎪 animations/            # Animated GIFs/videos
└── 🔊 sounds/                # Audio files
```

## 🚀 Usage in Components

```tsx
// ✅ Clean import paths
import logo from '/assets/brand/planetrise-logo.svg';
import planetHealthy from '/assets/images/planet-states/planet-healthy.svg';
import co2eToken from '/assets/icons/co2e-token.svg';

// ✅ Direct URL access
const badgeUrl = '/assets/images/achievements/badge-gold.svg';
const soundUrl = '/assets/sounds/achievement-unlock.mp3';
```

## 📂 Asset Categories

### **🎨 Brand**
- Logos and branding elements
- Color palettes and guidelines

### **🌍 Images**
- Planet visualizations
- Project photos
- UI mockups

### **🎮 Icons**
- SVG icons for all UI elements
- Achievement badges
- Game elements

### **🎪 Animations**
- Loading animations
- Transition effects
- Video assets

### **🔊 Sounds**
- Achievement sounds
- UI interactions
- Ambient audio

**Simple, clean, no redundancy - exactly as it should be!** 🎯