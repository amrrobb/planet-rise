#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log("🌐 PlanetRise Network Switcher");
console.log("=============================\n");

// Network configurations
const networks = {
  previewnet: {
    name: "Previewnet (Development)",
    description: "✅ Recommended for hackathon development",
    operatorId: "0.0.1469",
    operatorKey: "0x73173d0995f825dfb4c8c0f4bef91dbc7f5f264effd5de6163f9b286b2efc7c6",
    evmAddress: "0x211f0ad4fcd83db1405c58048d908a12fa0467c5",
    explorer: "https://previewnet.hashscan.io"
  },
  testnet: {
    name: "Testnet (Final Testing)",
    description: "⚠️  For final testing before mainnet",
    operatorId: "0.0.7152196",
    operatorKey: "0x5e51c9941963e578292c4b6e20423a15355e24b20211a24a77b138d507290f80",
    evmAddress: "0xf8647e347df35bd65d0bc4df62c4135a537980f9",
    explorer: "https://testnet.hashscan.io"
  },
  mainnet: {
    name: "Mainnet (Production)",
    description: "💰 Real HBAR with monetary value",
    operatorId: "your_mainnet_account_id_here",
    operatorKey: "your_mainnet_private_key_here",
    evmAddress: "your_mainnet_evm_address_here",
    explorer: "https://hashscan.io"
  }
};

function showCurrentNetwork() {
  try {
    const envContent = fs.readFileSync('.env', 'utf8');

    // Extract current network
    const networkMatch = envContent.match(/HEDERA_NETWORK=([^\s\n]+)/);
    const currentNetwork = networkMatch ? networkMatch[1] : 'unknown';

    // Extract current operator ID
    const operatorMatch = envContent.match(/HEDERA_OPERATOR_ID=([^\s\n]+)/);
    const currentOperator = operatorMatch ? operatorMatch[1] : 'unknown';

    console.log(`📊 Current Configuration:`);
    console.log(`   Network: ${currentNetwork}`);
    console.log(`   Account ID: ${currentOperator}`);

    if (networks[currentNetwork]) {
      console.log(`   Explorer: ${networks[currentNetwork].explorer}`);
    }

    return currentNetwork;
  } catch (error) {
    console.log("❌ Could not read .env file");
    return null;
  }
}

function switchToNetwork(networkName) {
  if (!networks[networkName]) {
    console.log(`❌ Unknown network: ${networkName}`);
    console.log("Available networks: previewnet, testnet, mainnet");
    return false;
  }

  const network = networks[networkName];

  try {
    // Read current .env file
    let envContent = fs.readFileSync('.env', 'utf8');

    console.log(`🔄 Switching to ${network.name}...`);
    console.log(`   ${network.description}`);

    // Update network setting
    envContent = envContent.replace(
      /HEDERA_NETWORK=[^\s\n]+/,
      `HEDERA_NETWORK=${networkName}`
    );

    // Comment out all network credentials first
    envContent = envContent
      .replace(/^# HEDERA_OPERATOR_KEY=/gm, 'HEDERA_OPERATOR_KEY=')
      .replace(/^# HEDERA_OPERATOR_ID=/gm, 'HEDERA_OPERATOR_ID=')
      .replace(/^# HEDERA_EVM_ADDRESS=/gm, 'HEDERA_EVM_ADDRESS=')
      .replace(/^HEDERA_OPERATOR_KEY=/gm, '# HEDERA_OPERATOR_KEY=')
      .replace(/^HEDERA_OPERATOR_ID=/gm, '# HEDERA_OPERATOR_ID=')
      .replace(/^HEDERA_EVM_ADDRESS=/gm, '# HEDERA_EVM_ADDRESS=');

    // Find and update the correct section
    if (networkName === 'previewnet') {
      // Update previewnet section (lines around 25-29)
      envContent = envContent.replace(
        /# ✅ ACTIVE PREVIEWNET CREDENTIALS[\s\S]*?HEDERA_EVM_ADDRESS=([^\s\n]+)/,
        `# ✅ ACTIVE PREVIEWNET CREDENTIALS\nHEDERA_OPERATOR_KEY=${network.operatorKey}\nHEDERA_OPERATOR_ID=${network.operatorId}\nHEDERA_EVM_ADDRESS=${network.evmAddress}\nHEDERA_BALANCE=1000`
      );
    } else if (networkName === 'testnet') {
      // Update testnet section (lines around 41-45)
      envContent = envContent.replace(
        /# 📝 TESTNET CREDENTIALS \(UNCOMMENT TO USE\)[\s\S]*?HEDERA_BALANCE=1000/,
        `# 📝 TESTNET CREDENTIALS (UNCOMMENT TO USE)\nHEDERA_OPERATOR_KEY=${network.operatorKey}\nHEDERA_OPERATOR_ID=${network.operatorId}\nHEDERA_EVM_ADDRESS=${network.evmAddress}\nHEDERA_BALANCE=1000`
      );
    }

    // Write updated content back to .env
    fs.writeFileSync('.env', envContent);

    console.log(`✅ Successfully switched to ${network.name}`);
    console.log(`   Account ID: ${network.operatorId}`);
    console.log(`   EVM Address: ${network.evmAddress}`);
    console.log(`   Explorer: ${network.explorer}`);

    // Show next steps
    console.log(`\n📋 Next Steps:`);
    console.log(`   1. Test connection: node verify-setup.js`);
    console.log(`   2. Deploy contracts: npx hardhat run contracts/hedera/deploy-hedera.ts --network ${networkName}`);
    console.log(`   3. Start frontend: npm run dev`);

    // Show warnings for mainnet
    if (networkName === 'mainnet') {
      console.log(`\n⚠️  MAINNET WARNING:`);
      console.log(`   • This uses REAL HBAR with monetary value`);
      console.log(`   • Test thoroughly on previewnet/testnet first`);
      console.log(`   • Ensure sufficient HBAR balance`);
      console.log(`   • Double-check all transaction parameters`);
    }

    return true;

  } catch (error) {
    console.log(`❌ Failed to switch network: ${error.message}`);
    return false;
  }
}

function showAvailableNetworks() {
  console.log(`🌐 Available Networks:\n`);

  Object.entries(networks).forEach(([key, network]) => {
    console.log(`${key.padEnd(12)} - ${network.name}`);
    console.log(`             ${network.description}`);
    console.log(`             Account: ${network.operatorId}`);
    console.log(`             Explorer: ${network.explorer}\n`);
  });
}

function showUsage() {
  console.log(`Usage: node scripts/switch-network.js [network_name]\n`);
  console.log(`Commands:`);
  console.log(`   previewnet - Switch to previewnet (development)`);
  console.log(`   testnet    - Switch to testnet (final testing)`);
  console.log(`   mainnet    - Switch to mainnet (production)`);
  console.log(`   current    - Show current network`);
  console.log(`   list       - List all available networks`);
  console.log(`   help       - Show this help message\n`);

  console.log(`Examples:`);
  console.log(`   node scripts/switch-network.js previewnet`);
  console.log(`   node scripts/switch-network.js testnet`);
  console.log(`   node scripts/switch-network.js current\n`);
}

// Main execution
const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'help') {
  showUsage();
} else if (command === 'list') {
  showAvailableNetworks();
} else if (command === 'current') {
  showCurrentNetwork();
} else if (networks[command]) {
  console.log(`Current configuration:`);
  showCurrentNetwork();
  console.log(`\nSwitching to new network:`);
  switchToNetwork(command);
} else {
  console.log(`❌ Unknown command: ${command}\n`);
  showUsage();
  process.exit(1);
}