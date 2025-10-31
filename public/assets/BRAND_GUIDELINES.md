# 🌍 PlanetRise Brand Guidelines

## 🎨 Brand Identity

### **Primary Colors**
```css
/* Nature & Earth */
--earth-green: #2E7D32        /* Deep forest green */
--earth-blue: #1976D2         /* Ocean blue */
--earth-brown: #6D4C41        /* Soil brown */

/* Carbon & Energy */
--carbon-dark: #263238       /* Dark carbon */
--carbon-light: #455A64      /* Light carbon */
--energy-yellow: #FFC107     /* Solar energy */

/* Success & Action */
--success-green: #4CAF50      /* Carbon offset success */
--warning-orange: #FF9800     /* Warning state */
--danger-red: #F44336         /* Climate danger */

/* Data & Technology */
--data-purple: #9C27B0        /* Analytics */
--tech-cyan: #00BCD4          /* Blockchain tech */
--space-black: #121212        /* Space/Universe */
```

### **Secondary Colors**
```css
/* Planet Health Gradient */
--planet-healthy: linear-gradient(135deg, #4CAF50, #2E7D32)
--planet-warning: linear-gradient(135deg, #FF9800, #F57C00)
--planet-danger: linear-gradient(135deg, #F44336, #C62828)

/* UI Gradients */
--primary-gradient: linear-gradient(135deg, #1976D2, #42A5F5)
--secondary-gradient: linear-gradient(135deg, #9C27B0, #BA68C8)
--success-gradient: linear-gradient(135deg, #4CAF50, #66BB6A)

/* Background Colors */
--bg-primary: #0A1929         /* Deep space */
--bg-secondary: #1A237E       /* Deep blue */
--bg-card: #1E1E1E            /* Dark card */
--bg-surface: #2D2D2D         /* Surface */
```

### **Typography**
```css
/* Font Families */
--font-primary: 'Inter', system-ui, sans-serif
--font-mono: 'Fira Code', 'Monaco', monospace
--font-display: 'Space Grotesk', 'Inter', sans-serif

/* Font Weights */
--weight-thin: 100
--weight-light: 300
--weight-normal: 400
--weight-medium: 500
--weight-semibold: 600
--weight-bold: 700
--weight-black: 900

/* Font Sizes */
--text-xs: 0.75rem     /* 12px */
--text-sm: 0.875rem    /* 14px */
--text-base: 1rem      /* 16px */
--text-lg: 1.125rem    /* 18px */
--text-xl: 1.25rem     /* 20px */
--text-2xl: 1.5rem     /* 24px */
--text-3xl: 1.875rem   /* 30px */
--text-4xl: 2.25rem    /* 36px */
--text-5xl: 3rem       /* 48px */
```

## 🖼️ Visual Elements

### **Logo Components**
- **Planet Icon**: Circular with gradient (green to blue)
- **Leaf Symbol**: Simple leaf shape representing carbon reduction
- **Typography**: Modern, clean font with "PlanetRise" text
- **Tagline**: "RWA + GameFi Carbon Credit Platform"

### **Iconography Style**
- **Line Weight**: 2px stroke, rounded corners
- **Grid**: 24x24px grid system
- **Style**: Minimalist, modern, nature-inspired
- **Colors**: Monochrome with accent colors

### **Image Guidelines**
- **Style**: Photorealistic with digital overlays
- **Tone**: Hopeful, professional, environmental
- **Composition**: Clean, balanced, focused
- **Colors**: Natural earth tones with tech accents

## 🎯 Design Principles

### **Core Values**
1. **Transparency**: Clear, honest visual communication
2. **Sustainability**: Eco-conscious design choices
3. **Innovation**: Modern, tech-forward aesthetics
4. **Accessibility**: Inclusive design for all users
5. **Impact**: Visual communication of real environmental benefit

### **Visual Language**
- **Clean & Modern**: Minimal clutter, maximum impact
- **Data-Driven**: Charts, graphs, metrics prominently displayed
- **Nature-Inspired**: Organic shapes, natural colors
- **Tech-Forward**: Digital elements, blockchain visualizations
- **Action-Oriented**: Clear CTAs, progress indicators

## 🌍 Planet Visual System

### **Planet States**
```css
/* Healthy Planet (75-100% health) */
.planet-healthy {
  background: radial-gradient(circle at 30% 30%, #4CAF50, #2E7D32, #1B5E20);
  box-shadow: 0 0 60px rgba(76, 175, 80, 0.6);
}

/* Warning Planet (25-75% health) */
.planet-warning {
  background: radial-gradient(circle at 30% 30%, #FF9800, #F57C00, #E65100);
  box-shadow: 0 0 60px rgba(255, 152, 0, 0.6);
}

/* Danger Planet (0-25% health) */
.planet-danger {
  background: radial-gradient(circle at 30% 30%, #F44336, #C62828, #B71C1C);
  box-shadow: 0 0 60px rgba(244, 67, 54, 0.6);
}
```

### **Tree Growth System**
```css
/* Tree Growth Stages */
.tree-sapling { height: 20px; }
.tree-young { height: 40px; }
.tree-mature { height: 60px; }
.tree-ancient { height: 80px; }

/* Tree Density Based on CO2e */
.tree-density-low { opacity: 0.3; }
.tree-density-medium { opacity: 0.6; }
.tree-density-high { opacity: 1.0; }
```

## 📊 Data Visualization

### **Chart Colors**
```css
/* Carbon Reduction */
.chart-carbon-positive: #4CAF50
.chart-carbon-neutral: #FFC107
.chart-carbon-negative: #F44336

/* Project Types */
.chart-renewable: #1976D2
.chart-reforestation: #2E7D32
.chart-conservation: #7B1FA2
.chart-methane: #FF6F00

/* Geographic Regions */
.chart-americas: #1976D2
.chart-europe: #2E7D32
.chart-africa: #FF9800
.chart-asia: #9C27B0
.chart-oceania: #00BCD4
```

### **Progress Indicators**
```css
/* Circular Progress */
.progress-ring {
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
}

.progress-fill {
  stroke-dasharray: 440;
  stroke-dashoffset: 440;
  transition: stroke-dashoffset 0.5s ease;
}
```

## 🎮 Gamification Elements

### **Achievement Badges**
```css
/* Badge Tiers */
.badge-bronze { background: linear-gradient(135deg, #CD7F32, #B87333); }
.badge-silver { background: linear-gradient(135deg, #C0C0C0, #A8A8A8); }
.badge-gold { background: linear-gradient(135deg, #FFD700, #FFA500); }
.badge-platinum { background: linear-gradient(135deg, #E5E4E2, #BCC6CC); }
.badge-diamond { background: linear-gradient(135deg, #B9F2FF, #A0E7FF); }
```

### **Guild Elements**
```css
/* Guild Rankings */
.guild-top-1 { border: 2px solid #FFD700; box-shadow: 0 0 20px rgba(255, 215, 0, 0.5); }
.guild-top-2 { border: 2px solid #C0C0C0; box-shadow: 0 0 20px rgba(192, 192, 192, 0.5); }
.guild-top-3 { border: 2px solid #CD7F32; box-shadow: 0 0 20px rgba(205, 127, 50, 0.5); }
```

## 🎪 Animation Guidelines

### **Timing Functions**
```css
/* Nature-inspired timing */
--ease-nature: cubic-bezier(0.25, 0.46, 0.45, 0.94)
--ease-grow: cubic-bezier(0.16, 1, 0.3, 1)
--ease-fall: cubic-bezier(0.68, -0.55, 0.265, 1.55)
--ease-flow: cubic-bezier(0.445, 0.05, 0.55, 0.95)
```

### **Animation Durations**
```css
--duration-instant: 0.15s
--duration-fast: 0.3s
--duration-normal: 0.5s
--duration-slow: 0.8s
--duration-epic: 2s
```

### **Motion Patterns**
- **Growth**: Bottom to top expansion
- **Carbon Flow**: Right to left movement
- **Planet Rotation**: Continuous slow spin
- **Tree Sprouting**: Scale from center
- **Data Updates**: Fade in/out transitions

## 📱 Responsive Design

### **Breakpoints**
```css
/* Mobile First */
--mobile-xs: 320px
--mobile-sm: 375px
--mobile-lg: 425px

--tablet-sm: 768px
--tablet-lg: 1024px

--desktop-sm: 1440px
--desktop-lg: 1920px
```

### **Component Scaling**
- **Typography**: Fluid scaling using clamp()
- **Spacing**: Relative to viewport width
- **Icons**: Multiple sizes for different screen densities
- **Images**: Responsive with art direction

## 🔊 Sound Design

### **Audio Elements**
- **Success**: Gentle chime with forest ambiance
- **Warning**: Soft alert with wind sound
- **Achievement**: Celebratory bells with nature sounds
- **Transaction**: Satisfying click with energy hum
- **Navigation**: Subtle whoosh with air movement

## 🌐 Accessibility

### **WCAG 2.1 Compliance**
- **Color Contrast**: Minimum 4.5:1 for normal text
- **Focus States**: Clear 2px outlines
- **Alt Text**: Descriptive for all images
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Readers**: Semantic HTML and ARIA labels

---

**PlanetRise Brand Guidelines v1.0**
*Created for Hedera Africa Hackathon 2025*