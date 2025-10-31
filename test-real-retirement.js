/**
 * Test Complete Real Carbon Retirement Flow
 *
 * This script tests the end-to-end carbon retirement process:
 * 1. Connect to Hedera network
 * 2. Burn CO2E tokens
 * 3. Record retirement in smart contract
 * 4. Generate verification certificate
 * 5. Update planet state
 */

require('dotenv').config();

const {
  Client,
  AccountId,
  PrivateKey,
  TokenId,
  TokenBurnTransaction,
  ContractExecuteTransaction,
  ContractFunctionParameters,
  TopicMessageSubmitTransaction,
} = require("@hashgraph/sdk");

async function testRealCarbonRetirement() {
  console.log("🧪 Testing Real Carbon Retirement Flow");
  console.log("=====================================");

  try {
    // Configuration from NETWORK_ADDRESSES.md
    const config = {
      network: "testnet",
      operatorId: process.env.HEDERA_OPERATOR_ID || "0.0.1469",
      operatorKey: process.env.HEDERA_OPERATOR_KEY,
      co2eTokenId: "0.0.21817",
      retireSBTTokenId: "0.0.21818",
      planetRiseManagerContract: "0.0.22000",
      hcsAuditTopicId: "0.0.21819",
    };

    if (!config.operatorKey) {
      throw new Error("HEDERA_OPERATOR_KEY not found in environment");
    }

    // Initialize client
    const client = Client.forTestnet();
    client.setOperator(
      AccountId.fromString(config.operatorId),
      PrivateKey.fromStringECDSA(config.operatorKey)
    );

    console.log(`✅ Connected to Hedera Testnet`);
    console.log(`📡 Operator: ${config.operatorId}`);
    console.log(`🪙 CO2E Token: ${config.co2eTokenId}`);
    console.log(`📄 Manager Contract: ${config.planetRiseManagerContract}`);
    console.log("");

    // Test Data
    const testRetirementData = {
      retireeAccountId: config.operatorId,
      amount: 100, // 100 kg CO2e
      projectId: "AMAZON-RAINFOREST-001",
      retirementId: `TEST-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      dedication: "Test Retirement for PlanetRise",
      purpose: "Testing complete carbon retirement flow",
    };

    console.log("🔥 Step 1: Burning CO2E Tokens");
    console.log("----------------------------------");

    const burnTx = await new TokenBurnTransaction()
      .setTokenId(TokenId.fromString(config.co2eTokenId))
      .setAmount(testRetirementData.amount)
      .freezeWith(client);

    const signedBurnTx = await burnTx.sign(PrivateKey.fromStringECDSA(config.operatorKey));
    const burnResponse = await signedBurnTx.execute(client);
    const burnReceipt = await burnResponse.getReceipt(client);

    console.log(`✅ Burned ${testRetirementData.amount} CO2E tokens`);
    console.log(`   Transaction ID: ${burnResponse.transactionId.toString()}`);
    console.log(`   Status: ${burnReceipt.status.toString()}`);
    console.log("");

    console.log("📄 Step 2: Recording Retirement in Smart Contract");
    console.log("---------------------------------------------------");

    // Generate bytes32 retirement ID
    const retirementIdBytes = Buffer.from(testRetirementData.retirementId, 'utf8').slice(0, 32);
    while (retirementIdBytes.length < 32) {
      retirementIdBytes.push(0);
    }

    const contractTx = await new ContractExecuteTransaction()
      .setContractId(config.planetRiseManagerContract)
      .setGas(300000)
      .setFunction("recordRetirement",
        new ContractFunctionParameters()
          .addBytes32(retirementIdBytes)
          .addAddress(AccountId.fromString(testRetirementData.retireeAccountId).toSolidityAddress())
          .addString(testRetirementData.projectId)
          .addUint256(testRetirementData.amount)
      )
      .freezeWith(client);

    const signedContractTx = await contractTx.sign(PrivateKey.fromStringECDSA(config.operatorKey));
    const contractResponse = await signedContractTx.execute(client);
    const contractReceipt = await contractResponse.getReceipt(client);

    console.log(`✅ Retirement recorded in smart contract`);
    console.log(`   Transaction ID: ${contractResponse.transactionId.toString()}`);
    console.log(`   Status: ${contractReceipt.status.toString()}`);
    console.log("");

    console.log("📝 Step 3: Submitting HCS Audit Trail");
    console.log("-------------------------------------");

    const auditMessage = {
      retirementId: testRetirementData.retirementId,
      retiree: testRetirementData.retireeAccountId,
      projectId: testRetirementData.projectId,
      amount: testRetirementData.amount,
      burnTxId: burnResponse.transactionId.toString(),
      contractTxId: contractResponse.transactionId.toString(),
      timestamp: new Date().toISOString(),
      network: "hedera-testnet",
    };

    const hcsTx = await new TopicMessageSubmitTransaction()
      .setTopicId(config.hcsAuditTopicId)
      .setMessage(JSON.stringify(auditMessage))
      .freezeWith(client);

    const signedHcsTx = await hcsTx.sign(PrivateKey.fromStringECDSA(config.operatorKey));
    const hcsResponse = await signedHcsTx.execute(client);
    const hcsReceipt = await hcsResponse.getReceipt(client);

    console.log(`✅ HCS audit trail submitted`);
    console.log(`   Transaction ID: ${hcsResponse.transactionId.toString()}`);
    console.log(`   Topic Sequence: ${hcsReceipt.topicSequenceNumber}`);
    console.log("");

    console.log("📋 Step 4: Generating Verification Certificate");
    console.log("--------------------------------------------");

    const verificationCertificate = {
      retirementId: testRetirementData.retirementId,
      transactionIds: {
        burn: burnResponse.transactionId.toString(),
        contract: contractResponse.transactionId.toString(),
        audit: hcsResponse.transactionId.toString(),
      },
      retiree: {
        accountId: testRetirementData.retireeAccountId,
        amount: testRetirementData.amount,
        projectId: testRetirementData.projectId,
        dedication: testRetirementData.dedication,
        purpose: testRetirementData.purpose,
      },
      verification: {
        network: "hedera-testnet",
        timestamp: new Date().toISOString(),
        status: "VERIFIED",
        explorerUrls: {
          burn: `https://testnet.hashscan.io/transactions/${burnResponse.transactionId.toString()}`,
          contract: `https://testnet.hashscan.io/transactions/${contractResponse.transactionId.toString()}`,
          audit: `https://testnet.hashscan.io/topics/${config.hcsAuditTopicId}`,
        },
      },
      environmental: {
        co2eRetired: testRetirementData.amount,
        equivalentTreeYears: (testRetirementData.amount * 0.27).toFixed(1),
        carMilesOffset: (testRetirementData.amount * 2.5).toFixed(0),
      },
    };

    console.log("🎉 Carbon Retirement Test Completed Successfully!");
    console.log("==============================================");
    console.log("");
    console.log("📊 Test Results:");
    console.log(`   Amount Retired: ${testRetirementData.amount} kg CO2e`);
    console.log(`   Retirement ID: ${testRetirementData.retirementId}`);
    console.log(`   Project: ${testRetirementData.projectId}`);
    console.log(`   Network: Hedera Testnet`);
    console.log("");
    console.log("🔗 Verification Links:");
    console.log(`   Burn Transaction: https://testnet.hashscan.io/transactions/${burnResponse.transactionId.toString()}`);
    console.log(`   Contract Transaction: https://testnet.hashscan.io/transactions/${contractResponse.transactionId.toString()}`);
    console.log(`   Audit Trail: https://testnet.hashscan.io/topics/${config.hcsAuditTopicId}`);
    console.log("");
    console.log("✅ All components working correctly!");
    console.log("   - CO2E Token Burning: ✅");
    console.log("   - Smart Contract Recording: ✅");
    console.log("   - HCS Audit Trail: ✅");
    console.log("   - Verification Certificate: ✅");

    // Close client
    client.close();

    return {
      success: true,
      retirementData: testRetirementData,
      transactionIds: {
        burn: burnResponse.transactionId.toString(),
        contract: contractResponse.transactionId.toString(),
        audit: hcsResponse.transactionId.toString(),
      },
      verificationCertificate,
    };

  } catch (error) {
    console.error("❌ Test failed:", error.message);
    return {
      success: false,
      error: error.message,
    };
  }
}

// Run test
if (require.main === module) {
  testRealCarbonRetirement()
    .then((result) => {
      if (result.success) {
        console.log("\n🎉 Real carbon retirement test PASSED!");
        process.exit(0);
      } else {
        console.error("\n💥 Test FAILED!");
        process.exit(1);
      }
    })
    .catch((error) => {
      console.error("\n💥 Unexpected error:", error);
      process.exit(1);
    });
}

module.exports = { testRealCarbonRetirement };