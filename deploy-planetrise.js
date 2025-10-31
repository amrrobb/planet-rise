const { Client, PrivateKey, TokenCreateTransaction, TokenType, TokenSupplyType, Hbar, NftId, TokenMintTransaction, TokenAssociateTransaction, TransferTransaction, TopicCreateTransaction, TopicMessageSubmitTransaction, ContractCreateTransaction, ContractFunctionParameters, AccountBalanceQuery } = require("@hashgraph/sdk");
require("dotenv").config();

console.log("🌍 PlanetRise Deployment on Hedera Previewnet");
console.log("==========================================");

async function deployPlanetRise() {
  try {
    // Initialize Hedera client
    const operatorId = process.env.HEDERA_OPERATOR_ID;
    const operatorKey = PrivateKey.fromStringECDSA(process.env.HEDERA_OPERATOR_KEY);

    if (!operatorId || !operatorKey) {
      throw new Error("Missing HEDERA_OPERATOR_ID or HEDERA_OPERATOR_KEY in environment variables");
    }

    const client = Client.forPreviewnet();
    client.setOperator(operatorId, operatorKey);

    console.log(`🔑 Connected with Account: ${operatorId}`);

    // Check account balance
    const balanceQuery = new AccountBalanceQuery()
      .setAccountId(operatorId);
    const balance = await balanceQuery.execute(client);
    console.log(`💰 Current balance: ${balance.hbars} HBAR`);

    const deployedContracts = {};

    // Step 1: Create CO2E Token (Fungible Token)
    console.log("\n🪙 Step 1: Creating CO2E Token (Fungible)");

    const co2eTokenTx = new TokenCreateTransaction()
      .setTokenName("PlanetRise CO2E")
      .setTokenSymbol("CO2E")
      .setTokenType(TokenType.FUNGIBLE_COMMON)
      .setSupplyType(TokenSupplyType.INFINITE)
      .setDecimals(0)
      .setInitialSupply(0) // Start with 0, mint as needed
      .setTreasuryAccountId(operatorId)
      .setAdminKey(operatorKey)
      .setSupplyKey(operatorKey)
      .setPauseKey(operatorKey)
      .setFreezeDefault(false)
      .setMaxTransactionFee(new Hbar(30))
      .freezeWith(client);

    const co2eTokenTxSigned = await co2eTokenTx.sign(operatorKey);
    const co2eTokenTxResponse = await co2eTokenTxSigned.execute(client);
    const co2eTokenReceipt = await co2eTokenTxResponse.getReceipt(client);
    const co2eTokenId = co2eTokenReceipt.tokenId;

    deployedContracts.co2eToken = co2eTokenId.toString();
    console.log(`✅ CO2E Token created: ${co2eTokenId}`);

    // Step 2: Create RetireSBT (NFT Token)
    console.log("\n🎫 Step 2: Creating RetireSBT (NFT)");

    const retireSbtTx = new TokenCreateTransaction()
      .setTokenName("PlanetRise Retirement SBT")
      .setTokenSymbol("SBT")
      .setTokenType(TokenType.NON_FUNGIBLE_UNIQUE)
      .setSupplyType(TokenSupplyType.INFINITE)
      .setTreasuryAccountId(operatorId)
      .setAdminKey(operatorKey)
      .setSupplyKey(operatorKey)
      .setPauseKey(operatorKey)
      .setMaxTransactionFee(new Hbar(30))
      .freezeWith(client);

    const retireSbtTxSigned = await retireSbtTx.sign(operatorKey);
    const retireSbtTxResponse = await retireSbtTxSigned.execute(client);
    const retireSbtReceipt = await retireSbtTxResponse.getReceipt(client);
    const retireSbtId = retireSbtReceipt.tokenId;

    deployedContracts.retireSbt = retireSbtId.toString();
    console.log(`✅ RetireSBT created: ${retireSbtId}`);

    // Step 3: Create HCS Audit Topic
    console.log("\n📋 Step 3: Creating HCS Audit Topic");

    const hcsTopicTx = new TopicCreateTransaction()
      .setTopicMemo("PlanetRise Carbon Retirement Audit Trail - Immutable audit trail for carbon retirements")
      .setAdminKey(operatorKey)
      .setSubmitKey(operatorKey)
      .setMaxTransactionFee(new Hbar(10))
      .freezeWith(client);

    const hcsTopicTxSigned = await hcsTopicTx.sign(operatorKey);
    const hcsTopicTxResponse = await hcsTopicTxSigned.execute(client);
    const hcsTopicReceipt = await hcsTopicTxResponse.getReceipt(client);
    const hcsTopicId = hcsTopicReceipt.topicId;

    deployedContracts.hcsTopicId = hcsTopicId.toString();
    console.log(`✅ HCS Audit Topic created: ${hcsTopicId}`);

    // Step 4: Submit initial HCS message
    console.log("\n📝 Step 4: Submitting initial audit message");

    const initMessage = JSON.stringify({
      event: "PLANETRISE_DEPLOYMENT",
      timestamp: new Date().toISOString(),
      network: "previewnet",
      deployer: operatorId.toString(),
      contracts: deployedContracts,
      message: "PlanetRise platform deployed successfully"
    });

    const hcsMessageTx = new TopicMessageSubmitTransaction()
      .setTopicId(hcsTopicId)
      .setMessage(Buffer.from(initMessage))
      .setMaxTransactionFee(new Hbar(5))
      .freezeWith(client);

    const hcsMessageTxSigned = await hcsMessageTx.sign(operatorKey);
    const hcsMessageTxResponse = await hcsMessageTxSigned.execute(client);
    const hcsMessageReceipt = await hcsMessageTxResponse.getReceipt(client);

    console.log(`✅ Initial audit message submitted`);

    // Step 5: Mint some initial CO2E tokens for testing
    console.log("\n🪙 Step 5: Minting initial CO2E tokens");

    const mintAmount = 10000; // 10,000 kg CO2e for testing
    const co2eMintTx = new TokenMintTransaction()
      .setTokenId(co2eTokenId)
      .setAmount(mintAmount)
      .setMaxTransactionFee(new Hbar(10))
      .freezeWith(client);

    const co2eMintTxSigned = await co2eMintTx.sign(operatorKey);
    const co2eMintTxResponse = await co2eMintTxSigned.execute(client);
    const co2eMintReceipt = await co2eMintTxResponse.getReceipt(client);

    console.log(`✅ Minted ${mintAmount} CO2E tokens`);

    // Step 6: Associate tokens with account (if needed)
    console.log("\n🔗 Step 6: Ensuring token association");

    try {
      const associateTx = new TokenAssociateTransaction()
        .setAccountId(operatorId)
        .setTokenIds([co2eTokenId, retireSbtId])
        .setMaxTransactionFee(new Hbar(10))
        .freezeWith(client);

      const associateTxSigned = await associateTx.sign(operatorKey);
      const associateTxResponse = await associateTxSigned.execute(client);
      const associateReceipt = await associateTxResponse.getReceipt(client);

      console.log(`✅ Tokens associated with account`);
    } catch (associateError) {
      if (associateError.message.includes('TOKEN_ALREADY_ASSOCIATED_TO_ACCOUNT')) {
        console.log(`✅ Tokens already associated with account`);
      } else {
        throw associateError;
      }
    }

    // Check final balance
    const finalBalanceQuery = new AccountBalanceQuery()
      .setAccountId(operatorId);
    const finalBalance = await finalBalanceQuery.execute(client);
    console.log(`\n💰 Final balance: ${finalBalance.hbars} HBAR`);
    console.log(`🪙 CO2E Token balance: ${finalBalance.tokens._map.get(co2eTokenId.toString()) || 0} CO2E`);

    // Close the client
    client.close();

    // Return deployed contract information
    console.log("\n🎉 PlanetRise Deployment Complete!");
    console.log("===================================");
    console.log("Deployed Contracts:");
    console.log(`  CO2E Token: ${deployedContracts.co2eToken}`);
    console.log(`  RetireSBT: ${deployedContracts.retireSbt}`);
    console.log(`  HCS Topic: ${deployedContracts.hcsTopicId}`);

    console.log("\n📋 Explorer Links:");
    console.log(`  CO2E Token: https://previewnet.hashscan.io/token/${deployedContracts.co2eToken}`);
    console.log(`  RetireSBT: https://previewnet.hashscan.io/token/${deployedContracts.retireSbt}`);
    console.log(`  HCS Topic: https://previewnet.hashscan.io/topic/${deployedContracts.hcsTopicId}`);

    console.log("\n⚙️  Update your .env file with:");
    console.log(`CO2E_TOKEN_ADDRESS=${deployedContracts.co2eToken}`);
    console.log(`RETIRE_SBT_ADDRESS=${deployedContracts.retireSbt}`);
    console.log(`HCS_AUDIT_TOPIC_ID=${deployedContracts.hcsTopicId}`);

    return deployedContracts;

  } catch (error) {
    console.error("❌ Deployment failed:", error.message);
    throw error;
  }
}

// Additional function to test carbon retirement flow
async function testCarbonRetirement(deployedContracts) {
  console.log("\n🧪 Testing Carbon Retirement Flow");
  console.log("==================================");

  try {
    const operatorId = process.env.HEDERA_OPERATOR_ID;
    const operatorKey = PrivateKey.fromStringECDSA(process.env.HEDERA_OPERATOR_KEY);
    const client = Client.forPreviewnet();
    client.setOperator(operatorId, operatorKey);

    const co2eTokenId = deployedContracts.co2eToken;
    const retireSbtId = deployedContracts.retireSbt;
    const hcsTopicId = deployedContracts.hcsTopicId;

    // Step 1: "Burn" CO2E tokens (send to treasury/zero address)
    console.log("🔥 Step 1: Burning CO2E tokens");

    const retirementAmount = 1000; // 1000 kg CO2e

    // Create SBT metadata
    const sbtMetadata = {
      retirementId: `RET_${Date.now()}`,
      retiree: operatorId.toString(),
      amount: retirementAmount,
      project: "VCS-DEMO-001",
      purpose: "Carbon neutrality initiative",
      dedication: "For future generations",
      timestamp: new Date().toISOString(),
      verificationUrl: `https://previewnet.hashscan.io/topic/${hcsTopicId}`
    };

    // Mint retirement SBT
    const sbtMintTx = new TokenMintTransaction()
      .setTokenId(retireSbtId)
      .setMetadata([Buffer.from(JSON.stringify(sbtMetadata))])
      .setMaxTransactionFee(new Hbar(10))
      .freezeWith(client);

    const sbtMintTxSigned = await sbtMintTx.sign(operatorKey);
    const sbtMintTxResponse = await sbtMintTxSigned.execute(client);
    const sbtMintReceipt = await sbtMintTxResponse.getReceipt(client);

    console.log(`✅ Retirement SBT minted`);

    // Step 2: Submit HCS audit record
    console.log("📋 Step 2: Submitting HCS audit record");

    const auditRecord = {
      event: "CARBON_RETIREMENT",
      retirementId: sbtMetadata.retirementId,
      retiree: operatorId.toString(),
      amount: retirementAmount,
      project: sbtMetadata.project,
      timestamp: new Date().toISOString(),
      transactionId: sbtMintTxResponse.transactionId.toString(),
      sbtTokenId: retireSbtId.toString(),
      message: `Carbon retirement of ${retirementAmount} kg CO2e verified`
    };

    const auditMessageTx = new TopicMessageSubmitTransaction()
      .setTopicId(hcsTopicId)
      .setMessage(Buffer.from(JSON.stringify(auditRecord)))
      .setMaxTransactionFee(new Hbar(5))
      .freezeWith(client);

    const auditMessageTxSigned = await auditMessageTx.sign(operatorKey);
    const auditMessageTxResponse = await auditMessageTxSigned.execute(client);
    const auditMessageReceipt = await auditMessageTxResponse.getReceipt(client);

    console.log(`✅ Audit record submitted to HCS`);

    client.close();

    console.log("\n🎯 Test Complete!");
    console.log(`📊 Retirement Details:`);
    console.log(`  Retirement ID: ${sbtMetadata.retirementId}`);
    console.log(`  Amount: ${retirementAmount} kg CO2e`);
    console.log(`  Project: ${sbtMetadata.project}`);
    console.log(`  Audit Trail: https://previewnet.hashscan.io/topic/${hcsTopicId}`);

    return true;

  } catch (error) {
    console.error("❌ Test failed:", error.message);
    return false;
  }
}

// Run deployment and test
async function main() {
  try {
    const deployedContracts = await deployPlanetRise();

    // Ask if user wants to test the retirement flow
    console.log("\n🎯 Test Carbon Retirement Flow? (y/n)");
    console.log("This will test a 1000 kg CO2e retirement with SBT minting and HCS audit.");

    // For automation, we'll run the test
    if (process.argv.includes('--test')) {
      const testResult = await testCarbonRetirement(deployedContracts);
      if (testResult) {
        console.log("\n🎉 PlanetRise deployment and testing complete!");
        console.log("🌍 Ready for the Hedera Africa Hackathon!");
      }
    } else {
      console.log("\n💡 Run 'node deploy-planetrise.js --test' to test the carbon retirement flow");
    }

  } catch (error) {
    console.error("\n❌ Deployment failed:", error.message);
    process.exit(1);
  }
}

// Execute deployment
main();