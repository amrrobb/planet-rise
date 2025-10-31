const fs = require('fs');
const path = require('path');

console.log("🏗️  PlanetRise Hedera Architecture Verification");
console.log("==============================================");

// Check core files exist
const requiredFiles = [
  'src/lib/hedera/client.ts',
  'src/lib/hedera/hcs-client.ts',
  'src/lib/ipfs/pinata-client.ts',
  'src/lib/verification/reclaim-service.ts',
  'contracts/hedera/HTS-Token-Creation.ts',
  'contracts/hedera/PlanetRiseManager.sol',
  'contracts/hedera/deploy-hedera.ts',
  '.env.example',
  'README.md'
];

let filesFound = 0;

console.log("\n📁 Checking Core Files:");
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
    filesFound++;
  } else {
    console.log(`❌ ${file} - Missing`);
  }
});

// Check file contents for key components
console.log("\n🔍 Analyzing Architecture Components:");

// Check HTS Token Creation
if (fs.existsSync('contracts/hedera/HTS-Token-Creation.ts')) {
  const htsContent = fs.readFileSync('contracts/hedera/HTS-Token-Creation.ts', 'utf8');

  const hasCreateCO2EToken = htsContent.includes('createCO2EToken');
  const hasCreateRetireSBT = htsContent.includes('createRetireSBT');
  const hasMintFunction = htsContent.includes('mintCO2ETokens');
  const hasBurnFunction = htsContent.includes('burnCO2ETokens');

  console.log(`🪙 HTS Token Creation:`);
  console.log(`   ${hasCreateCO2EToken ? '✅' : '❌'} createCO2EToken function`);
  console.log(`   ${hasCreateRetireSBT ? '✅' : '❌'} createRetireSBT function`);
  console.log(`   ${hasMintFunction ? '✅' : '❌'} mintCO2ETokens function`);
  console.log(`   ${hasBurnFunction ? '✅' : '❌'} burnCO2ETokens function`);
}

// Check HCS Client
if (fs.existsSync('src/lib/hedera/hcs-client.ts')) {
  const hcsContent = fs.readFileSync('src/lib/hedera/hcs-client.ts', 'utf8');

  const hasCreateAuditTopic = hcsContent.includes('createAuditTopic');
  const hasSubmitCarbonAudit = hcsContent.includes('submitCarbonRetirementAudit');
  const hasGetAuditURL = hcsContent.includes('getAuditFeedURL');

  console.log(`📋 HCS Audit Client:`);
  console.log(`   ${hasCreateAuditTopic ? '✅' : '❌'} createAuditTopic function`);
  console.log(`   ${hasSubmitCarbonAudit ? '✅' : '❌'} submitCarbonRetirementAudit function`);
  console.log(`   ${hasGetAuditURL ? '✅' : '❌'} getAuditFeedURL function`);
}

// Check Pinata Integration
if (fs.existsSync('src/lib/ipfs/pinata-client.ts')) {
  const pinataContent = fs.readFileSync('src/lib/ipfs/pinata-client.ts', 'utf8');

  const hasUploadJSON = pinataContent.includes('uploadJSON');
  const hasVerifyCertificate = pinataContent.includes('verifyDataWithReclaim');
  const hasPinataSDK = pinataContent.includes('PinataSDK');

  console.log(`📎 Pinata IPFS Client:`);
  console.log(`   ${hasUploadJSON ? '✅' : '❌'} uploadJSON function`);
  console.log(`   ${hasVerifyCertificate ? '✅' : '❌'} verifyDataWithReclaim function`);
  console.log(`   ${hasPinataSDK ? '✅' : '❌'} PinataSDK integration`);
}

// Check Reclaim Service
if (fs.existsSync('src/lib/verification/reclaim-service.ts')) {
  const reclaimContent = fs.readFileSync('src/lib/verification/reclaim-service.ts', 'utf8');

  const hasVerifyCarbon = reclaimContent.includes('verifyCarbonRetirementCertificate');
  const hasCreateCertificate = reclaimContent.includes('createAndVerifyCertificate');
  const hasReclaimClient = reclaimContent.includes('ReclaimClient');

  console.log(`🔐 Reclaim Verification:`);
  console.log(`   ${hasVerifyCarbon ? '✅' : '❌'} verifyCarbonRetirementCertificate function`);
  console.log(`   ${hasCreateCertificate ? '✅' : '❌'} createAndVerifyCertificate function`);
  console.log(`   ${hasReclaimClient ? '✅' : '❌'} ReclaimClient integration`);
}

// Check Smart Contract
if (fs.existsSync('contracts/hedera/PlanetRiseManager.sol')) {
  const contractContent = fs.readFileSync('contracts/hedera/PlanetRiseManager.sol', 'utf8');

  const hasRetireFunction = contractContent.includes('function retireCarbonCredits');
  const hasRegisterProject = contractContent.includes('function registerCarbonProject');
  const hasGuildSystem = contractContent.includes('struct Guild');
  const hasGameState = contractContent.includes('struct PlanetState');

  console.log(`📜 Smart Contract (PlanetRiseManager.sol):`);
  console.log(`   ${hasRetireFunction ? '✅' : '❌'} retireCarbonCredits function`);
  console.log(`   ${hasRegisterProject ? '✅' : '❌'} registerCarbonProject function`);
  console.log(`   ${hasGuildSystem ? '✅' : '❌'} Guild system`);
  console.log(`   ${hasGameState ? '✅' : '❌'} Planet state management`);
}

// Check Environment Configuration
if (fs.existsSync('.env.example')) {
  const envContent = fs.readFileSync('.env.example', 'utf8');

  const hasHederaConfig = envContent.includes('HEDERA_OPERATOR_ID');
  const hasPinataConfig = envContent.includes('PINATA_JWT');
  const hasReclaimConfig = envContent.includes('RECLAIM_APP_ID');

  console.log(`⚙️  Environment Configuration:`);
  console.log(`   ${hasHederaConfig ? '✅' : '❌'} Hedera operator configuration`);
  console.log(`   ${hasPinataConfig ? '✅' : '❌'} Pinata IPFS configuration`);
  console.log(`   ${hasReclaimConfig ? '✅' : '❌'} Reclaim Protocol configuration`);
}

// Summary
console.log(`\n📊 Architecture Verification Summary`);
console.log(`===================================`);
console.log(`📁 Files Found: ${filesFound}/${requiredFiles.length}`);

// Generate deployment readiness report
console.log(`\n🚀 Deployment Readiness Report:`);

const hasCoreFiles = filesFound >= requiredFiles.length * 0.8; // 80% of files
const hasHTS = fs.existsSync('contracts/hedera/HTS-Token-Creation.ts');
const hasHCS = fs.existsSync('src/lib/hedera/hcs-client.ts');
const hasContract = fs.existsSync('contracts/hedera/PlanetRiseManager.sol');
const hasDeploy = fs.existsSync('contracts/hedera/deploy-hedera.ts');

if (hasCoreFiles && hasHTS && hasHCS && hasContract && hasDeploy) {
  console.log(`✅ Ready for Hedera deployment!`);
  console.log(`   🪙 HTS Token Service: Native token creation`);
  console.log(`   📋 HCS Audit Trail: Immutable audit logs`);
  console.log(`   📜 Smart Contract: Business logic on HSCS`);
  console.log(`   📎 IPFS Integration: Pinata + Reclaim verification`);
  console.log(`   🌐 Hybrid Architecture: HTS + HSCS`);

  console.log(`\n🎯 Next Steps:`);
  console.log(`   1. Set up .env with Hedera credentials`);
  console.log(`   2. Run: npx hardhat compile`);
  console.log(`   3. Run: npx hardhat run contracts/hedera/deploy-hedera.ts --network previewnet`);
  console.log(`   4. Test carbon retirement flow end-to-end`);

} else {
  console.log(`⚠️  Not ready for deployment yet`);
  console.log(`   Missing critical components`);
}

// Generate architecture diagram
console.log(`\n🏗️  PlanetRise Architecture Overview:`);
console.log(`=====================================`);
console.log(`📱 Frontend (Next.js + TypeScript)`);
console.log(`├── 🎮 GameFi Components`);
console.log(`├── 📊 Carbon Credit Dashboard`);
console.log(`├── 🌍 Planet Visualization`);
console.log(`└── 🔗 Wallet Connection (MetaMask + HashPack)`);
console.log(``);
console.log(`🔗 Backend Services`);
console.log(`├── 🪙 HTS Token Service (Native Hedera Tokens)`);
console.log(`│   ├── CO2E Token (Fungible - 1 token = 1kg CO2e)`);
console.log(`│   └── RetireSBT (NFT - Soulbound Retirement Certificates)`);
console.log(`├── 📋 HCS Audit Trail (Immutable Audit Logs)`);
console.log(`├── 📎 IPFS Storage (Pinata + Metadata)`);
console.log(`├── 🔐 Verification (Reclaim Protocol - ZK Proofs)`);
console.log(`└── 📜 Smart Contract (HSCS - Business Logic)`);
console.log(``);
console.log(`⚡ Hedera Network (Hybrid Architecture)`);
console.log(`├── 🪙 Native Token Performance (HTS)`);
console.log(`├── 📋 Immutable Consensus (HCS)`);
console.log(`├── 📜 Smart Contract Logic (HSCS)`);
console.log(`└── 🌐 EVM Compatibility (MetaMask Support)`);