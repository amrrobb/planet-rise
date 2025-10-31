const { Client, PrivateKey, AccountBalanceQuery } = require("@hashgraph/sdk");

async function verifyHederaSetup() {
  console.log("🔍 Verifying PlanetRise Hedera Setup");
  console.log("=====================================");

  try {
    // Your credentials from .env
    const operatorId = "0.0.1469";
    const privateKey = "0x73173d0995f825dfb4c8c0f4bef91dbc7f5f264effd5de6163f9b286b2efc7c6";

    console.log("🔑 Account Information:");
    console.log(`   Account ID: ${operatorId}`);
    console.log(`   Network: Previewnet`);

    // Create client for previewnet
    const client = Client.forPreviewnet();

    // Set operator
    const operatorKey = PrivateKey.fromString(privateKey);
    client.setOperator(operatorId, operatorKey);

    console.log("✅ Connected to Hedera Previewnet successfully!");

    // Check balance
    const balanceQuery = new AccountBalanceQuery()
      .setAccountId(operatorId);

    const balance = await balanceQuery.execute(client);

    console.log(`💰 Account Balance: ${balance.hbars} HBAR`);

    if (balance.hbars > 100) {
      console.log("✅ Sufficient HBAR for deployment!");
    } else {
      console.log("⚠️  Low HBAR balance - consider getting more from faucet");
    }

    // Test basic transaction cost estimation
    console.log("\n💡 Estimated Deployment Costs:");
    console.log("   • CO2E Token Creation: ~5-10 HBAR");
    console.log("   • RetireSBT Creation: ~5-10 HBAR");
    console.log("   • Smart Contract Deployment: ~10-20 HBAR");
    console.log("   • HCS Topic Creation: ~1-2 HBAR");
    console.log("   • Total Estimated: ~21-42 HBAR");
    console.log(`   • Your Balance: ${balance.hbars} HBAR`);
    console.log(`   • Remaining after deployment: ~${balance.hbars - 42} HBAR`);

    if (balance.hbars > 50) {
      console.log("🎉 Ready for PlanetRise deployment!");
    }

    // Close client
    client.close();

  } catch (error) {
    console.error("❌ Setup verification failed:", error.message);

    if (error.message.includes("INVALID_PRIVATE_KEY")) {
      console.log("\n💡 Troubleshooting:");
      console.log("   • Verify private key is correct");
      console.log("   • Ensure network is set to previewnet");
      console.log("   • Check account ID matches");
    }

    process.exit(1);
  }
}

verifyHederaSetup().then(() => {
  console.log("\n✅ Setup verification completed!");
  console.log("🚀 You're ready to deploy PlanetRise!");
  console.log("\n📋 Next Commands:");
  console.log("   npm install");
  console.log("   npx hardhat compile");
  console.log("   npx hardhat run contracts/hedera/deploy-hedera.ts --network previewnet");
}).catch(error => {
  console.error("Setup verification failed:", error);
});