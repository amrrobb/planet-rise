# 🔧 PlanetRise Troubleshooting Guide

## 🚨 Common Issues & Quick Solutions

### 🌐 Frontend Issues

#### ❌ "Page Not Loading" / "White Screen"
```
🔧 Solutions:
1. Check if frontend is running: Terminal should show "Ready on http://localhost:3001"
2. Try different browser (Chrome, Firefox, Safari)
3. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
4. Check internet connection
5. Restart frontend: cd frontend && rm -rf .next && PORT=3001 pnpm run dev
```

#### ❌ "Wallet Not Connecting"
```
🔧 Solutions:
1. Ensure wallet is installed (MetaMask or HashPack)
2. Check wallet is unlocked
3. Verify correct network (Hedera Testnet)
4. Refresh browser page
5. Try "Demo Mode" instead (no wallet needed)
6. Check browser extensions are enabled
```

#### ❌ "Balance Not Updating"
```
🔧 Solutions:
1. Wait 10-15 seconds for blockchain confirmation
2. Refresh the page
3. Check wallet connection status
4. Verify transaction completed successfully
5. Try switching between pages and back
```

#### ❌ "Transaction Failed"
```
🔧 Solutions:
1. Check if you have enough tokens
2. Verify wallet is connected to correct network
3. Ensure you're on testnet (not mainnet)
4. Try with smaller amount
5. Clear browser cache and retry
6. Use "Demo Mode" for instant testing
```

### 💰 Token Issues

#### ❌ "No CO2E Tokens"
```
🔧 Solutions:
1. Click "🎁 Demo Tokens (1,000)" for instant free tokens
2. Go to "USDC Faucet" → Claim free USDC → Buy CO2E
3. Get HBAR from https://portal.hedera.com/register (free)
4. Check if tokens are in correct wallet
5. Refresh the retirement page
```

#### ❌ "Cannot Buy CO2E Tokens"
```
🔧 Solutions:
1. Check if you have HBAR or USDC balance
2. Go to "USDC Faucet" to get free USDC
3. Verify you're connected to Hedera Testnet
4. Try smaller purchase amount
5. Check if carbon project has available supply
```

#### ❌ "Mock USDC Not Working"
```
🔧 Solutions:
1. Navigate to "USDC Faucet" in left menu
2. Connect your wallet properly
3. Click "Claim Tokens" button
4. Wait for transaction confirmation
5. Check USDC balance in trading page
```

### 🔗 Connection Issues

#### ❌ "Cannot Connect to Hedera"
```
🔧 Solutions:
1. Verify Hedera Testnet is selected in wallet
2. Add Hedera Testnet manually:
   - Network Name: Hedera Testnet
   - RPC URL: https://testnet.hashio.io/api
   - Chain ID: 296
   - Symbol: HBAR
3. Check internet connection
4. Try different wallet (MetaMask/HashPack)
5. Use "Demo Mode" as alternative
```

#### ❌ "Network Error"
```
🔧 Solutions:
1. Check if you're on correct network (testnet)
2. Refresh wallet connection
3. Restart browser
4. Check firewall/antivirus settings
5. Try different network (WiFi/mobile data)
```

### 🎮 Game Features Issues

#### ❌ "Tree Not Growing"
```
🔧 Solutions:
1. Ensure you actually retired CO2E tokens
2. Check retirement was successful
3. Refresh the page
4. Verify CO2E balance decreased
5. Wait a few seconds for visual update
6. Check if tree level increased in stats
```

#### ❌ "Achievements Not Unlocking"
```
🔧 Solutions:
1. Complete required actions (retire CO2E, join guild)
2. Wait for system to register progress
3. Refresh achievements page
4. Check if requirements are met
5. Try completing different achievements
```

#### ❌ "Guild Features Not Working"
```
🔧 Solutions:
1. Ensure you're logged in (wallet connected)
2. Try creating new guild
3. Check if you have enough CO2E retired
4. Refresh guild page
5. Ask friends to join your guild
```

---

## 🛠️ Advanced Troubleshooting

### 📋 System Requirements Check
```
✅ Minimum Requirements:
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+)
- Internet connection (3G+)
- 2GB RAM minimum
- Updated browser extensions

✅ Recommended:
- Chrome or Firefox browser
- Stable internet (WiFi)
- 4GB+ RAM
- MetaMask or HashPack wallet
```

### 🔍 Debug Mode
```
Enable Debug Mode:
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for error messages
4. Check Network tab for failed requests
5. Share errors with support team
```

### 📊 Performance Issues
```
Slow Loading?
1. Close other browser tabs
2. Clear browser cache
3. Disable unnecessary extensions
4. Check internet speed
5. Try different browser
```

---

## 🆘 Getting Help

### 📞 Quick Help Channels
```
1. Check this guide first
2. Try "Demo Mode" (no wallet needed)
3. Refresh page and retry
4. Check internet connection
5. Ask in community Discord
```

### 📧 Report Issues
```
When reporting issues, include:
✅ What you were trying to do
✅ Error messages (screenshots)
✅ Browser and device info
✅ Wallet type and network
✅ Steps to reproduce the issue
```

### 🔧 Reset & Recovery
```
Complete Reset:
1. Clear browser cache and cookies
2. Disconnect and reconnect wallet
3. Restart browser
4. Try "Demo Mode" first
5. If still failing, contact support
```

---

## 🎯 Quick Fix Checklist

### 🚀 5-Minute Fix
```
□ Try "Demo Mode" (no wallet needed)
□ Click "🎁 Demo Tokens" for free CO2E
□ Refresh browser page (Ctrl+R)
□ Check wallet connection
□ Verify Hedera Testnet network
□ Clear browser cache
□ Try different browser
□ Restart internet connection
```

### 🔍 Before Asking for Help
```
□ Did you try "Demo Mode"?
□ Did you get free tokens?
□ Did you refresh the page?
□ Is your wallet connected?
□ Are you on testnet (not mainnet)?
□ Do you have error messages?
□ Can you reproduce the issue?
```

---

## 📱 Platform Status

### ✅ Currently Working
- Frontend: http://localhost:3001 ✅
- Demo Mode: Fully functional ✅
- Token System: CO2E, USDC, SBT ✅
- Carbon Trading: 6 projects available ✅
- Retirement System: Tree growth working ✅
- Guild System: Create and join guilds ✅
- Achievements: Unlock rewards ✅
- Analytics: Track your impact ✅

### 🔄 Known Issues
- Sometimes balance needs page refresh
- Wallet connections may need retry
- Tree growth takes few seconds to update

---

## 🎉 Emergency Quick Start

### 🆘 If Nothing Works - Do This:
```
1. Open http://localhost:3001
2. Click "Connect Wallet" → "Demo Mode"
3. Click "🎁 Demo Tokens (1,000)"
4. Go to "CO2E Retirement"
5. Select "Seedling Starter" (100 CO2E)
6. Click "Retire CO2E"
7. Watch your tree grow! 🌳
```

**Demo Mode works without wallet or tokens!**

---

## 📞 Contact & Support

### 🌐 Support Channels
```
- Documentation: Read guides first
- Community: Discord/Telegram
- Email: support@planetrise.io
- GitHub: Report issues
- FAQ: Check frequently asked questions
```

### ⏰ Response Times
```
- Demo Mode Issues: Instant (self-service)
- Token Problems: 5-10 minutes
- Technical Issues: 1-2 hours
- Account Problems: 24 hours
- Emergency Response: Available 24/7
```

---

**Remember: Everything is FREE on testnet! No money needed!** 🎁

**Start saving the planet today!** 🌍♻️🚀

---

*Last Updated: October 2024*
*Platform Status: Fully Operational*
*Network: Hedera Testnet (FREE)*