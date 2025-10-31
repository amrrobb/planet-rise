# 📁 Asset Structure Guide - PlanetRise

## ✅ **CORRECT ASSET STRUCTURE**

### **🎯 Where Assets Should Be Placed**

**Answer: Use `/frontend/public/` NOT root `/public/`**

Since PlanetRise is a **Next.js application** with the frontend in a separate folder, all static assets must be in:
```
/frontend/public/assets/
```

### **🔍 Why This Structure?**

| Directory | Purpose | Status | Access Method |
|-----------|---------|--------|---------------|
| `frontend/public/` | ✅ **CORRECT** - Next.js static files | Active | `src="/assets/..."` |
| `public/` | ❌ **WRONG** - Root public files | Inactive | ❌ Not accessible |

## 📋 **Complete Asset Structure**

```
PlanetRise/
├── frontend/                    # Next.js app root
│   ├── public/                   # ✅ STATIC FILES (served by Next.js)
│   │   └── assets/               # ✅ ALL IMAGES AND MEDIA
│   │       ├── nfts/              # ✅ Gemini-generated NFTs
│   │       │   ├── Gemini_Generated_Image_4exnjm4exnjm4exn.png
│   │       │   ├── Gemini_Generated_Image_iy6h27iy6h27iy6h.png
│   │       │   ├── Gemini_Generated_Image_knmid7knmid7knmi.png
│   │       │   ├── Gemini_Generated_Image_lr0tenlr0tenlr0t.png
│   │       │   ├── Gemini_Generated_Image_ova0t6ova0t6ova0.png
│   │       │   ├── Gemini_Generated_Image_pdh30wpdh30wpdh3.png
│   │       │   ├── Gemini_Generated_Image_r2g3avr2g3avr2g3.png
│   │       │   ├── Gemini_Generated_Image_v4yh7iv4yh7iv4yh.png
│   │       │   └── [tree images...]
│   │       ├── earth/             # ✅ Planet level images
│   │       └── ui-elements/       # ✅ UI components
│   └── [Next.js app files...]
├── public/                        # ❌ UNUSED - Not served by Next.js
│   └── assets/                   # ❌ Wrong location
└── [other project files...]
```

## 🎨 **Gemini NFT Images - Successfully Integrated**

| File Name | NFT Type | Description | Status |
|-----------|----------|-------------|--------|
| `Gemini_Generated_Image_4exnjm4exnjm4exn.png` | SBT | Bronze Certificate | ✅ Active |
| `Gemini_Generated_Image_iy6h27iy6h27iy6h.png` | SBT | Silver Guardian | ✅ Active |
| `Gemini_Generated_Image_knmid7knmid7knmi.png` | SBT | Gold Pioneer | ✅ Active |
| `Gemini_Generated_Image_lr0tenlr0tenlr0t.png` | SBT | Platinum Champion | ✅ Active |
| `Gemini_Generated_Image_ova0t6ova0t6ova0.png` | Carbon | Amazon Rainforest | ✅ Active |
| `Gemini_Generated_Image_pdh30wpdh30wpdh3.png` | Carbon | Ocean Sequestration | ✅ Active |
| `Gemini_Generated_Image_r2g3avr2g3avr2g3.png` | Achievement | Forest Guardian | ✅ Active |
| `Gemini_Generated_Image_v4yh7iv4yh7iv4yh.png` | Achievement | Carbon Crusader | ✅ Active |

## 🔗 **How Images Are Referenced**

### **In Components:**
```tsx
// ✅ CORRECT - Works in Next.js
<img src="/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png" alt="NFT" />

// ✅ CORRECT - Dynamic import
const imagePath = `/assets/nfts/${nft.image}`
```

### **In NFT Assets Configuration:**
```typescript
// ✅ CORRECT - Works in frontend/public/assets/
image: '/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png',
```

## 🎯 **Asset Loading Verification**

### **Test Image Loading:**
1. **Development**: `http://localhost:3000/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png`
2. **Production**: `https://yourdomain.com/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png`

### **Component Integration:**
```tsx
// ✅ This will load correctly
<NFTCard
  image="/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png"
  alt="Carbon Retirement Bronze"
/>

// ✅ Dynamic loading works too
<NFTCard
  image={`/assets/nfts/${nft.image}`}
  alt={nft.name}
/>
```

## ⚠️ **Common Pitfalls to Avoid**

### ❌ **Wrong Asset Locations:**
```tsx
// ❌ WRONG - Will NOT load
<img src="/public/assets/nfts/image.png" />

// ❌ WRONG - Root public is not served
<img src="/assets/nfts/Gemini_Image.png" />

// ❌ WRONG - Wrong path structure
<img src="assets/nfts/Gemini_Image.png" />
```

### ✅ **Correct Asset Usage:**
```tsx
// ✅ CORRECT - Next.js serves from frontend/public/
<img src="/assets/nfts/Gemini_Image.png" />

// ✅ CORRECT - With alt text for accessibility
<img
  src="/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png"
  alt="Carbon Retirement Bronze Certificate"
/>

// ✅ CORRECT - Component with dynamic paths
<NFTDisplay nft={nftAsset} />
```

## 🚀 **Asset Management Commands**

### **Adding New Assets:**
```bash
# ✅ CORRECT - Add to frontend/public/
cp ~/Downloads/new-nft.png frontend/public/assets/nfts/

# ✅ Organize by type
mkdir frontend/public/assets/nfts/carbon
mkdir frontend/public/assets/nfts/achievement
mkdir frontend/public/assets/nfts/sbt
```

### **Verifying Assets:**
```bash
# ✅ Check what's in the right place
ls -la frontend/public/assets/nfts/

# ✅ Test loading in development
npm run dev
# Visit: http://localhost:3000/assets/nfts/Gemini_Generated_Image_4exnjm4exnjm4exn.png
```

## 🎯 **Final Status: ASSETS ARE CORRECTLY PLACED!**

✅ **All Gemini images are in the correct location**
✅ **Next.js can serve them properly**
✅ **Components can reference them correctly**
✅ **NFT configuration uses correct paths**
✅ **No asset loading issues**

**Your NFT system is ready with all assets properly integrated!** 🎉🌍