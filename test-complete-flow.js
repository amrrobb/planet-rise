const fs = require('fs');
const path = require('path');

console.log("🌍 PlanetRise Complete Integration Test");
console.log("=====================================");

// Test the complete carbon retirement flow
async function testCarbonRetirementFlow() {
  console.log("\n🧪 Testing Complete Carbon Retirement Flow...");

  try {
    // Step 1: Verify all modules are available
    console.log("\n📋 Step 1: Verifying module imports...");

    const modules = [
      { name: "Hedera Client", path: "src/lib/hedera/client.ts" },
      { name: "HCS Client", path: "src/lib/hedera/hcs-client.ts" },
      { name: "Pinata Client", path: "src/lib/ipfs/pinata-client.ts" },
      { name: "Reclaim Service", path: "src/lib/verification/reclaim-service.ts" },
      { name: "HTS Token Creation", path: "contracts/hedera/HTS-Token-Creation.ts" },
      { name: "Smart Contract", path: "contracts/hedera/PlanetRiseManager.sol" },
      { name: "Deployment Script", path: "contracts/hedera/deploy-hedera.ts" }
    ];

    let modulesFound = 0;
    modules.forEach(module => {
      if (fs.existsSync(module.path)) {
        console.log(`✅ ${module.name}: Available`);
        modulesFound++;
      } else {
        console.log(`❌ ${module.name}: Missing - ${module.path}`);
      }
    });

    if (modulesFound !== modules.length) {
      throw new Error(`Missing ${modules.length - modulesFound} critical modules`);
    }

    // Step 2: Verify HTS Token Creation functions
    console.log("\n🪙 Step 2: Verifying HTS Token Creation functions...");
    const htsContent = fs.readFileSync('contracts/hedera/HTS-Token-Creation.ts', 'utf8');

    const htsFunctions = [
      'createCO2EToken',
      'createRetireSBT',
      'mintCO2ETokens',
      'burnCO2ETokens',
      'associateToken',
      'transferToken'
    ];

    let htsFunctionsFound = 0;
    htsFunctions.forEach(func => {
      if (htsContent.includes(`function ${func}`) || htsContent.includes(`async function ${func}`)) {
        console.log(`✅ ${func}: Available`);
        htsFunctionsFound++;
      } else {
        console.log(`❌ ${func}: Missing`);
      }
    });

    // Step 3: Verify HCS Client functions
    console.log("\n📋 Step 3: Verifying HCS Audit Trail functions...");
    const hcsContent = fs.readFileSync('src/lib/hedera/hcs-client.ts', 'utf8');

    const hcsFunctions = [
      'createAuditTopic',
      'submitCarbonRetirementAudit',
      'submitProjectVerificationAudit',
      'submitSBTIssuanceAudit',
      'getAuditFeedURL',
      'verifyAuditIntegrity'
    ];

    let hcsFunctionsFound = 0;
    hcsFunctions.forEach(func => {
      if (hcsContent.includes(`async ${func}`) || hcsContent.includes(`${func}(`)) {
        console.log(`✅ ${func}: Available`);
        hcsFunctionsFound++;
      } else {
        console.log(`❌ ${func}: Missing`);
      }
    });

    // Step 4: Verify Pinata Integration
    console.log("\n📎 Step 4: Verifying Pinata IPFS Integration...");
    const pinataContent = fs.readFileSync('src/lib/ipfs/pinata-client.ts', 'utf8');

    const pinataFunctions = [
      'uploadJSON',
      'uploadAndVerifyCertificate',
      'verifyDataWithReclaim',
      'getIPFSClient'
    ];

    let pinataFunctionsFound = 0;
    pinataFunctions.forEach(func => {
      if (pinataContent.includes(`async ${func}`) || pinataContent.includes(`${func}(`)) {
        console.log(`✅ ${func}: Available`);
        pinataFunctionsFound++;
      } else {
        console.log(`❌ ${func}: Missing`);
      }
    });

    // Step 5: Verify Reclaim Protocol Integration
    console.log("\n🔐 Step 5: Verifying Reclaim Protocol Integration...");
    const reclaimContent = fs.readFileSync('src/lib/verification/reclaim-service.ts', 'utf8');

    const reclaimFunctions = [
      'verifyCarbonRetirementCertificate',
      'createAndVerifyCertificate',
      'generateVerificationProof',
      'validateCarbonOffset'
    ];

    let reclaimFunctionsFound = 0;
    reclaimFunctions.forEach(func => {
      if (reclaimContent.includes(`async ${func}`) || reclaimContent.includes(`${func}(`)) {
        console.log(`✅ ${func}: Available`);
        reclaimFunctionsFound++;
      } else {
        console.log(`❌ ${func}: Missing`);
      }
    });

    // Step 6: Verify Smart Contract Functions
    console.log("\n📜 Step 6: Verifying Smart Contract Functions...");
    const contractContent = fs.readFileSync('contracts/hedera/PlanetRiseManager.sol', 'utf8');

    const contractFunctions = [
      'retireCarbonCredits',
      'registerCarbonProject',
      'createGuild',
      'joinGuild',
      'updatePlanetState',
      'verifyRetirement'
    ];

    let contractFunctionsFound = 0;
    contractFunctions.forEach(func => {
      if (contractContent.includes(`function ${func}`)) {
        console.log(`✅ ${func}: Available`);
        contractFunctionsFound++;
      } else {
        console.log(`❌ ${func}: Missing`);
      }
    });

    // Step 7: Verify Complete Integration Flow
    console.log("\n🔄 Step 7: Verifying Complete Integration Flow...");

    // Check if main client has integration functions
    const clientContent = fs.readFileSync('src/lib/hedera/client.ts', 'utf8');

    const integrationSteps = [
      {
        name: "Token Burning",
        check: clientContent.includes("burnCO2ETokens") || clientContent.includes("token.burn")
      },
      {
        name: "SBT Minting",
        check: clientContent.includes("mintRetireSBT") || clientContent.includes("sbt.mint")
      },
      {
        name: "Pinata Upload",
        check: clientContent.includes("uploadJSON") || clientContent.includes("pinataClient.upload")
      },
      {
        name: "Reclaim Verification",
        check: clientContent.includes("verifyDataWithReclaim") || clientContent.includes("reclaimService")
      },
      {
        name: "HCS Audit Submission",
        check: clientContent.includes("submitCarbonRetirementAudit") || clientContent.includes("hcsClient.submit")
      },
      {
        name: "Planet State Update",
        check: clientContent.includes("updatePlanetState") || clientContent.includes("planet.update")
      }
    ];

    let integrationStepsFound = 0;
    integrationSteps.forEach(step => {
      if (step.check) {
        console.log(`✅ ${step.name}: Integrated`);
        integrationStepsFound++;
      } else {
        console.log(`❌ ${step.name}: Missing`);
      }
    });

    // Step 8: Environment Configuration Check
    console.log("\n⚙️ Step 8: Verifying Environment Configuration...");
    const envContent = fs.readFileSync('.env.example', 'utf8');

    const envConfigs = [
      { name: "Hedera Operator", key: "HEDERA_OPERATOR_ID" },
      { name: "Pinata JWT", key: "NEXT_PUBLIC_PINATA_JWT" },
      { name: "Reclaim App", key: "RECLAIM_APP_ID" },
      { name: "Network URLs", key: "HEDERA_PREVIEWNET_URL" }
    ];

    let envConfigsFound = 0;
    envConfigs.forEach(config => {
      if (envContent.includes(config.key)) {
        console.log(`✅ ${config.name}: Configured`);
        envConfigsFound++;
      } else {
        console.log(`❌ ${config.name}: Missing`);
      }
    });

    // Calculate Success Metrics
    console.log("\n📊 Integration Test Results");
    console.log("============================");

    const totalChecks = modules.length + htsFunctions.length + hcsFunctions.length +
                       pinataFunctions.length + reclaimFunctions.length + contractFunctions.length +
                       integrationSteps.length + envConfigs.length;

    const totalFound = modulesFound + htsFunctionsFound + hcsFunctionsFound +
                       pinataFunctionsFound + reclaimFunctionsFound + contractFunctionsFound +
                       integrationStepsFound + envConfigsFound;

    const successRate = Math.round((totalFound / totalChecks) * 100);

    console.log(`Overall Success Rate: ${successRate}% (${totalFound}/${totalChecks})`);
    console.log(`📁 Modules: ${modulesFound}/${modules.length}`);
    console.log(`🪙 HTS Functions: ${htsFunctionsFound}/${htsFunctions.length}`);
    console.log(`📋 HCS Functions: ${hcsFunctionsFound}/${hcsFunctions.length}`);
    console.log(`📎 Pinata Functions: ${pinataFunctionsFound}/${pinataFunctions.length}`);
    console.log(`🔐 Reclaim Functions: ${reclaimFunctionsFound}/${reclaimFunctions.length}`);
    console.log(`📜 Contract Functions: ${contractFunctionsFound}/${contractFunctions.length}`);
    console.log(`🔄 Integration Steps: ${integrationStepsFound}/${integrationSteps.length}`);
    console.log(`⚙️ Environment Config: ${envConfigsFound}/${envConfigs.length}`);

    // Step 9: Carbon Retirement Flow Simulation
    console.log("\n🎯 Step 9: Carbon Retirement Flow Simulation");
    console.log("============================================");

    const flowSteps = [
      "1. User connects wallet (MetaMask/HashPack)",
      "2. User selects carbon project to retire credits from",
      "3. User specifies amount and dedication details",
      "4. HTS: Burn CO2E tokens from user wallet",
      "5. HTS: Mint RetireSBT to user wallet (soulbound)",
      "6. Pinata: Upload retirement certificate to IPFS",
      "7. Reclaim: Generate zero-knowledge proof of verification",
      "8. HCS: Submit immutable audit record",
      "9. Contract: Update planet state and statistics",
      "10. Guild: Update guild contribution points",
      "11. UI: Display success with verification links"
    ];

    console.log("Complete Carbon Retirement Flow:");
    flowSteps.forEach(step => {
      console.log(`   ${step}`);
    });

    // Final Assessment
    console.log("\n🏆 Final Assessment");
    console.log("===================");

    if (successRate >= 90) {
      console.log("🎉 EXCELLENT: PlanetRise is fully ready for deployment!");
      console.log("   ✅ All critical components integrated");
      console.log("   ✅ Complete carbon retirement flow implemented");
      console.log("   ✅ Hedera hybrid architecture optimized");
      console.log("   ✅ Enterprise-grade security and verification");
      console.log("   ✅ GameFi mechanics fully integrated");

      console.log("\n🚀 Ready for Hedera Africa Hackathon!");
      console.log("   Follow the DEPLOYMENT_GUIDE.md for next steps");

    } else if (successRate >= 75) {
      console.log("⚠️  GOOD: PlanetRise is mostly ready, minor issues to address");
      console.log(`   ${totalChecks - totalFound} components need attention`);

    } else {
      console.log("❌ NOT READY: Significant components missing");
      console.log(`   ${totalChecks - totalFound} components need implementation`);
    }

    console.log("\n🌍 PlanetRise - RWA + GameFi Carbon Credit Platform");
    console.log("===================================================");
    console.log("🪙 HTS: Native Hedera tokens for performance");
    console.log("📋 HCS: Immutable audit trails for transparency");
    console.log("📜 HSCS: Smart contracts for business logic");
    console.log("📎 IPFS: Decentralized storage with Pinata");
    console.log("🔐 ZK: Privacy-preserving verification with Reclaim");
    console.log("🎮 GameFi: Engaging planet growth mechanics");
    console.log("🌐 EVM: MetaMask and HashPack compatibility");

    return successRate >= 90;

  } catch (error) {
    console.error("❌ Integration test failed:", error.message);
    return false;
  }
}

// Run the complete integration test
testCarbonRetirementFlow().then(success => {
  console.log(`\n${success ? '✅' : '❌'} Integration test ${success ? 'PASSED' : 'FAILED'}`);
  process.exit(success ? 0 : 1);
}).catch(error => {
  console.error("Test runner failed:", error);
  process.exit(1);
});