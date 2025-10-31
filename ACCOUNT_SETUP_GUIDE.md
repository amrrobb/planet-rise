# 🔐 PlanetRise Account Setup Guide

## 📋 Overview

This guide covers setting up Hedera accounts for the PlanetRise carbon credit platform on different networks. PlanetRise uses a hybrid architecture with **HTS (Hedera Token Service)**, **HCS (Hedera Consensus Service)**, and **HSCS (Hedera Smart Contract Service)**.

## 🌐 Available Networks

### 🚀 **Previewnet** (Recommended for Development)
- **Purpose**: Development and hackathon testing
- **Stability**: ✅ Most reliable network
- **Faucet**: Daily 1000 HBAR refill
- **Explorer**: [previewnet.hashscan.io](https://previewnet.hashscan.io)
- **Best for**: PlanetRise development, hackathon demo

### 🧪 **Testnet** (Final Testing)
- **Purpose**: Pre-mainnet testing
- **Stability**: ⚠️ Less stable, frequent resets
- **Faucet**: Variable amounts
- **Explorer**: [testnet.hashscan.io](https://testnet.hashscan.io)
- **Best for**: Final testing before production

### 🌟 **Mainnet** (Production)
- **Purpose**: Live deployment with real value
- **Stability**: ✅ Production-grade
- **Faucet**: ❌ No faucet - requires real HBAR
- **Explorer**: [hashscan.io](https://hashscan.io)
- **Best for**: Production deployment only

## 🏗️ PlanetRise Account Requirements

### Required Account Features
- ✅ **ECDSA Key Type** (for EVM compatibility)
- ✅ **Sufficient HBAR Balance** (for gas fees)
- ✅ **EVM Address** (for MetaMask compatibility)
- ✅ **Private Key Access** (for transaction signing)

### Estimated Gas Costs
| Operation | Cost (HBAR) | Frequency |
|-----------|-------------|-----------|
| HTS Token Creation | 5-10 HBAR | One-time |
| Smart Contract Deployment | 10-20 HBAR | One-time |
| HCS Topic Creation | 1-2 HBAR | One-time |
| Token Transfers | 0.01 HBAR | Per transaction |
| Carbon Retirement | 0.1-1 HBAR | Per retirement |
| **Total Initial Setup** | **~21-42 HBAR** | One-time |

## 📱 Method 1: HashPack Wallet (Recommended)

### Step 1: Install HashPack
```bash
# Chrome/Brave Extension
https://chrome.google.com/webstore/detail/hashpack/gjagmgiddbbciopjhllkdndfbcgengm

# Firefox Add-on
https://addons.mozilla.org/en-US/firefox/addon/hashpack/

# Mobile App
iOS: https://apps.apple.com/app/hashpack/id1548238439
Android: https://play.google.com/store/apps/details?id=com.hashpack
```

### Step 2: Create Account
1. **Open HashPack extension**
2. **Click "Create New Account"**
3. **Select Account Type**: ECDSA (required for EVM compatibility)
4. **Network Selection**: Choose "Previewnet" for development
5. **Secure Mnemonic**:
   - Write down 12/24 words securely
   - Store in multiple safe locations
   - Never share with anyone
6. **Set Password**: Create strong account password
7. **Backup Account**: Save recovery phrase offline

### Step 3: Get Account Details
1. **Open HashPack**
2. **View Account Information**
3. **Copy Account ID** (format: 0.0.xxxxx)
4. **Copy EVM Address** (format: 0x...)
5. **Export Private Key**:
   - Settings → Account Details → Export Private Key
   - Store securely (will be needed for .env file)

### Step 4: Get Test HBAR
1. **In HashPack**: Click "Get Testnet HBAR"
2. **Faucet Website**: Visit [https://faucet.hedera.com/](https://faucet.hedera.com/)
3. **Enter Account ID**: Paste your 0.0.xxxxx account ID
4. **Select Network**: Previewnet
5. **Complete CAPTCHA**: Verify you're human
6. **Receive HBAR**: 1000 HBAR credited instantly

## 🌐 Method 2: Hedera Portal

### Step 1: Create Portal Account
1. **Visit**: [https://portal.hedera.com/](https://portal.hedera.com/)
2. **Sign Up**: Create account with email
3. **Verify Email**: Confirm your email address
4. **Enable 2FA**: Set up two-factor authentication

### Step 2: Create Hedera Account
1. **Dashboard**: Click "Create Account"
2. **Key Type**: Select ECDSA
3. **Network**: Choose Previewnet
4. **Save Credentials**: Download or copy account details
5. **Secure Storage**: Store private key securely

### Step 3: Fund Account
1. **Portal Dashboard**: Navigate to "Faucet"
2. **Request HBAR**: Enter account ID
3. **Select Previewnet**: Choose network
4. **Receive Funds**: 1000 HBAR added to account

## 🔧 Method 3: Programmatic Account Creation

### Using Hedera SDK
```typescript
import { Client, PrivateKey, AccountCreateTransaction, AccountId } from "@hashgraph/sdk";

async function createAccount() {
  // Connect to previewnet
  const client = Client.forPreviewnet();

  // Generate new ECDSA private key
  const privateKey = PrivateKey.generateECDSA();
  const publicKey = privateKey.publicKey;

  // Create account transaction
  const transaction = new AccountCreateTransaction()
    .setKey(publicKey)
    .setInitialBalance(new Hbar(1000)); // 1000 HBAR

  // Execute transaction (requires existing operator account)
  const response = await transaction.execute(client);
  const receipt = await response.getReceipt(client);

  const newAccountId = receipt.accountId;

  console.log(`Account created: ${newAccountId}`);
  console.log(`Private key: ${privateKey}`);
  console.log(`EVM address: ${privateKey.toEvmAddress()}`);

  return { accountId: newAccountId, privateKey, evmAddress: privateKey.toEvmAddress() };
}
```

## 📝 Configuring PlanetRise

### Step 1: Update .env File
```bash
# Copy template
cp .env.example .env

# Edit with your credentials
nano .env
```

### Step 2: Add Account Details
```env
# Hedera Network Configuration
HEDERA_OPERATOR_KEY=0x_your_private_key_here
HEDERA_OPERATOR_ID=0.0_your_account_id_here
HEDERA_EVM_ADDRESS=0x_your_evm_address_here
HEDERA_NETWORK=previewnet
```

### Step 3: Verify Configuration
```bash
# Test connection
node verify-setup.js

# Switch networks if needed
node scripts/switch-network.js previewnet
```

## 🔐 Security Best Practices

### Private Key Security
1. **Never commit** private keys to version control
2. **Use environment variables** for credentials
3. **Enable encryption** for sensitive data
4. **Use hardware wallets** for production
5. **Regular key rotation** for enhanced security

### Account Security
1. **Strong passwords** for wallet accounts
2. **Two-factor authentication** where possible
3. **Secure backup** of mnemonic phrases
4. **Limited exposure** of main accounts
5. **Regular monitoring** of account activity

### Development Security
1. **Separate accounts** for development/production
2. **Testnet only** for development work
3. **Limited permissions** for deployed contracts
4. **Regular audits** of account permissions
5. **Secure credential storage** in environment files

## 🎯 Current PlanetRise Test Accounts

### Previewnet Account (Active)
```yaml
Account ID: 0.0.1469
EVM Address: 0x211f0ad4fcd83db1405c58048d908a12fa0467c5
Private Key: 0x73173d0995f825dfb4c8c0f4bef91dbc7f5f264effd5de6163f9b286b2efc7c6
Balance: 1000 HBAR
Status: ✅ Active and configured
```

### Testnet Account (Backup)
```yaml
Account ID: 0.0.7152196
EVM Address: 0xf8647e347df35bd65d0bc4df62c4135a537980f9
Private Key: 0x5e51c9941963e578292c4b6e20423a15355e24b20211a24a77b138d507290f80
Balance: 1000 HBAR
Status: ✅ Available for switching
```

## 🔄 Network Switching

### Using the Network Switcher
```bash
# Show current network
node scripts/switch-network.js current

# Switch to previewnet
node scripts/switch-network.js previewnet

# Switch to testnet
node scripts/switch-network.js testnet

# List all networks
node scripts/switch-network.js list
```

### Manual Network Switching
1. **Edit .env file**:
   ```bash
   nano .env
   ```
2. **Update network setting**:
   ```env
   HEDERA_NETWORK=previewnet  # or testnet/mainnet
   ```
3. **Uncomment appropriate credentials**
4. **Comment out other network credentials**

## 🚀 Next Steps

### 1. Test Account Connection
```bash
# Verify your account setup
node verify-setup.js
```

### 2. Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or npm (fallback)
npm install
```

### 3. Deploy Contracts
```bash
# Compile smart contracts
pnpm run hardhat:compile

# Deploy to previewnet
pnpm run hardhat:deploy:preview
```

### 4. Start Application
```bash
# Start development server
pnpm run dev
```

## 📊 Account Monitoring

### HashScan Explorer
Monitor your account activity:
- **Previewnet**: [previewnet.hashscan.io](https://previewnet.hashscan.io/)
- **Testnet**: [testnet.hashscan.io](https://testnet.hashscan.io/)
- **Mainnet**: [hashscan.io](https://hashscan.io/)

### Monitoring Metrics
- **Account Balance**: Track HBAR usage
- **Transaction History**: Verify successful deployments
- **Contract Activity**: Monitor smart contract interactions
- **Token Transfers**: Check CO2E and RetireSBT movements

## 🆘 Troubleshooting

### Common Issues

#### "Invalid Private Key"
```bash
# Ensure key format is correct
# Should start with 0x and be 64 hex characters
HEDERA_OPERATOR_KEY=0x1234567890abcdef...
```

#### "Insufficient Balance"
```bash
# Get more HBAR from faucet
# Visit: https://faucet.hedera.com/
# Enter your Account ID (0.0.xxxxx)
```

#### "Network Connection Failed"
```bash
# Verify network configuration
node scripts/switch-network.js current

# Check network URLs
HEDERA_PREVIEWNET_URL=https://previewnet.hashio.io/api
```

#### "Account Not Found"
```bash
# Verify account ID format
# Should be 0.0.xxxxx (5-7 digits)
HEDERA_OPERATOR_ID=0.0.1469
```

### Getting Help

1. **Documentation**: Check other guides in /docs/
2. **Community**: [Hedera Discord](https://discord.gg/hedera)
3. **Support**: [Hedera Support Portal](https://support.hedera.com/)
4. **GitHub**: [Create issue in repository](https://github.com/planetrise/planetrise/issues)

---

## ✅ Account Setup Complete

Once you've completed these steps, you'll have:
- ✅ **Hedera account** with sufficient HBAR
- ✅ **Environment configured** for PlanetRise
- ✅ **Network selected** for development
- ✅ **Security best practices** implemented
- ✅ **Ready to deploy** PlanetRise contracts

**Ready to save the planet with PlanetRise! 🌍🚀**