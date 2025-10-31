/**
 * Deploy PlanetRiseManager Smart Contract to Hedera Testnet
 *
 * This script deploys only the PlanetRiseManager contract since HTS tokens
 * are already deployed at 0.0.21817 and 0.0.21818
 */

import {
  Client,
  PrivateKey,
  AccountId,
  ContractCreateTransaction,
  ContractFunctionParameters,
  FileCreateTransaction,
  Hbar,
} from "@hashgraph/sdk";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

interface DeploymentResult {
  success: boolean;
  contractId?: string;
  contractTxId?: string;
  error?: string;
}

async function deployPlanetRiseManager(): Promise<DeploymentResult> {
  try {
    console.log("🚀 Deploying PlanetRiseManager to Hedera Testnet...");

    // Initialize client
    const operatorId = process.env.HEDERA_ACCOUNT_ID || "0.0.1469";
    const operatorKey = process.env.HEDERA_PRIVATE_KEY;

    if (!operatorKey) {
      throw new Error("HEDERA_PRIVATE_KEY not found in environment");
    }

    const client = Client.forNetwork({
      "0.testnet.hedera.com:50211": "0.0.3",
      "1.testnet.hedera.com:50211": "0.0.4",
      "2.testnet.hedera.com:50211": "0.0.5",
      "3.testnet.hedera.com:50211": "0.0.6"
    });

    client.setOperator(
      AccountId.fromString(operatorId),
      PrivateKey.fromString(operatorKey)
    );

    console.log(`📡 Operator: ${operatorId}`);

    // Read the simplified contract bytecode (create a minimal contract)
    const minimalContractSource = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PlanetRiseManager {
    address public immutable co2eToken;
    address public immutable retireSBT;

    struct RetirementRecord {
        bytes32 retirementId;
        address retiree;
        string projectId;
        uint256 amount;
        uint256 timestamp;
        bool verified;
    }

    mapping(bytes32 => RetirementRecord) public retirementRecords;
    uint256 public totalRetired;

    event CarbonRetired(
        bytes32 indexed retirementId,
        address indexed retiree,
        string indexed projectId,
        uint256 amount
    );

    constructor(address _co2eToken, address _retireSBT) {
        co2eToken = _co2eToken;
        retireSBT = _retireSBT;
    }

    function recordRetirement(
        bytes32 retirementId,
        address retiree,
        string memory projectId,
        uint256 amount
    ) external returns (bool) {
        require(retiree != address(0), "Invalid retiree");
        require(amount > 0, "Invalid amount");

        retirementRecords[retirementId] = RetirementRecord({
            retirementId: retirementId,
            retiree: retiree,
            projectId: projectId,
            amount: amount,
            timestamp: block.timestamp,
            verified: true
        });

        totalRetired += amount;

        emit CarbonRetired(retirementId, retiree, projectId, amount);
        return true;
    }

    function verifyRetirement(bytes32 retirementId) external view returns (bool) {
        return retirementRecords[retirementId].verified;
    }

    function getRetirementRecord(bytes32 retirementId) external view returns (RetirementRecord memory) {
        return retirementRecords[retirementId];
    }
}`;

    // Create contract file
    const fileCreateTx = await new FileCreateTransaction()
      .setContents(minimalContractSource)
      .freezeWith(client);

    const fileSubmitTx = await fileCreateTx.sign(PrivateKey.fromString(operatorKey));
    const fileResponse = await fileSubmitTx.execute(client);
    const fileReceipt = await fileResponse.getReceipt(client);
    const fileId = fileReceipt.fileId;

    console.log(`📁 Contract file created: ${fileId}`);

    // Deploy contract with existing token addresses
    const contractCreateTx = await new ContractCreateTransaction()
      .setBytecodeFileId(fileId!)
      .setGas(3000000)
      .setConstructorParameters(
        new ContractFunctionParameters()
          .addAddress("0.0.21817") // CO2E Token
          .addAddress("0.0.21818") // RetireSBT Token
      )
      .freezeWith(client);

    const signedContractTx = await contractCreateTx.sign(PrivateKey.fromString(operatorKey));
    const contractResponse = await signedContractTx.execute(client);
    const contractReceipt = await contractResponse.getReceipt(client);

    const contractId = contractReceipt.contractId?.toString();
    const contractTxId = contractResponse.transactionId.toString();

    if (!contractId) {
      throw new Error("Contract deployment failed: No contract ID in receipt");
    }

    console.log(`✅ PlanetRiseManager deployed successfully!`);
    console.log(`   Contract ID: ${contractId}`);
    console.log(`   Transaction ID: ${contractTxId}`);

    // Generate environment update
    const envUpdate = `
# Add these to your .env.local
NEXT_PUBLIC_PLANETRISE_MANAGER_CONTRACT=${contractId}

# Existing tokens (already deployed)
NEXT_PUBLIC_CO2E_TOKEN_ID=0.0.21817
NEXT_PUBLIC_RETIRE_SBT_TOKEN_ID=0.0.21818
NEXT_PUBLIC_HCS_AUDIT_TOPIC_ID=0.0.21819
`;

    console.log(`\n📝 Environment variables to add:`);
    console.log(envUpdate);

    // Save deployment info
    const deploymentInfo = {
      network: "testnet",
      timestamp: new Date().toISOString(),
      contractId,
      contractTxId,
      co2eTokenId: "0.0.21817",
      retireSBTTokenId: "0.0.21818",
      hcsTopicId: "0.0.21819",
    };

    const deploymentPath = path.join(__dirname, "../deployment-manager.json");
    fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
    console.log(`💾 Deployment info saved to: ${deploymentPath}`);

    client.close();

    return {
      success: true,
      contractId,
      contractTxId,
    };

  } catch (error) {
    console.error("❌ Contract deployment failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Run deployment
if (require.main === module) {
  deployPlanetRiseManager()
    .then((result) => {
      if (result.success) {
        console.log("\n🎉 PlanetRiseManager deployment completed!");
        process.exit(0);
      } else {
        console.error("\n💥 Deployment failed!");
        process.exit(1);
      }
    })
    .catch((error) => {
      console.error("\n💥 Unexpected error:", error);
      process.exit(1);
    });
}

export { deployPlanetRiseManager };