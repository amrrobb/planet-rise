#!/usr/bin/env npx ts-node

/**
 * Deploy Mock USDC Token on Hedera Testnet
 * Simple script to create a stablecoin for PlanetRise carbon trading
 */

import {
  Client,
  PrivateKey,
  AccountId,
  TokenCreateTransaction,
  TokenType,
  TokenSupplyType,
  Hbar,
  TransferTransaction
} from "@hashgraph/sdk";
import dotenv from "dotenv";

dotenv.config();

interface MockUSDCResult {
  success: boolean;
  tokenId?: string;
  txId?: string;
  accountId?: string;
  error?: string;
}

async function deployMockUSDC(): Promise<MockUSDCResult> {
  try {
    // Configuration
    const network = "testnet";
    const operatorId = process.env.HEDERA_ACCOUNT_ID || process.env.HEDERA_OPERATOR_ID;
    const operatorKey = process.env.HEDERA_PRIVATE_KEY || process.env.HEDERA_OPERATOR_KEY;

    if (!operatorId || !operatorKey) {
      throw new Error("Missing Hedera credentials. Set HEDERA_ACCOUNT_ID and HEDERA_PRIVATE_KEY");
    }

    console.log("🪙 Deploying Mock USDC Token on Hedera Testnet");
    console.log("=" .repeat(50));
    console.log(`📡 Network: ${network}`);
    console.log(`👤 Operator: ${operatorId}`);
    console.log("");

    // Initialize Hedera client
    const client = Client.forName(network);
    client.setOperator(
      AccountId.fromString(operatorId),
      PrivateKey.fromString(operatorKey)
    );

    // Create Mock USDC Token
    console.log("🏗️  Creating Mock USDC Token...");

    const tokenCreateTx = await new TokenCreateTransaction()
      .setTokenName("Mock USD Coin")
      .setTokenSymbol("mUSDC")
      .setTokenType(TokenType.FUNGIBLE_COMMON)
      .setTokenSupplyType(TokenSupplyType.INFINITE)
      .setInitialSupply(100000000) // 100M tokens (6 decimals = $100M)
      .setDecimals(6) // Standard USDC decimals
      .setTreasuryAccountId(AccountId.fromString(operatorId))
      .setMaxTransactionFee(new Hbar(30)) // 30 HBAR fee
      .freezeWith(client);

    const signedTx = await tokenCreateTx.sign(PrivateKey.fromString(operatorKey));
    const response = await signedTx.execute(client);
    const receipt = await response.getReceipt(client);

    const tokenId = receipt.tokenId?.toString();
    const txId = response.transactionId.toString();

    if (!tokenId) {
      throw new Error("Token creation failed: No token ID in receipt");
    }

    console.log(`✅ Mock USDC Token created successfully!`);
    console.log(`   Token ID: ${tokenId}`);
    console.log(`   Transaction ID: ${txId}`);
    console.log("");

    // Mint additional tokens to the treasury (already done with initial supply)
    console.log("💰 Initial supply minted to treasury account");

    // Display token info
    console.log("📊 Token Information:");
    console.log(`   Name: Mock USD Coin`);
    console.log(`   Symbol: mUSDC`);
    console.log(`   Decimals: 6`);
    console.log(`   Total Supply: 100,000,000 mUSDC ($100M USD equivalent)`);
    console.log("");

    // Generate environment variables
    const envVars = `
# Mock USDC Token Configuration (Hedera Testnet)
NEXT_PUBLIC_MOCK_USDC_TOKEN_ID=${tokenId}
MOCK_USDC_TOKEN_ID=${tokenId}
MOCK_USDC_TOKEN_SYMBOL=mUSDC
MOCK_USDC_TOKEN_DECIMALS=6
MOCK_USDC_TOKEN_NAME=Mock USD Coin

# For easy testing - fund test accounts
MOCK_USDC_TREASURY_ACCOUNT=${operatorId}
`;

    console.log("📝 Add these environment variables to your .env.local:");
    console.log(envVars);

    client.close();

    return {
      success: true,
      tokenId,
      txId,
      accountId: operatorId
    };

  } catch (error) {
    console.error("❌ Mock USDC deployment failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error"
    };
  }
}

// Test function to verify token works
async function testMockUSDC(tokenId: string): Promise<void> {
  try {
    console.log("🧪 Testing Mock USDC Token...");

    const operatorId = process.env.HEDERA_ACCOUNT_ID || process.env.HEDERA_OPERATOR_ID!;
    const operatorKey = process.env.HEDERA_PRIVATE_KEY || process.env.HEDERA_OPERATOR_KEY!;

    const client = Client.forName("testnet");
    client.setOperator(
      AccountId.fromString(operatorId),
      PrivateKey.fromString(operatorKey)
    );

    // Check token balance (should have full supply)
    const balanceQuery = await new TokenInfoQuery()
      .setTokenId(tokenId)
      .execute(client);

    console.log("✅ Token verified on Hedera!");
    console.log(`   Total Supply: ${balanceQuery.totalSupply} mUSDC`);

    client.close();

  } catch (error) {
    console.error("❌ Token test failed:", error);
  }
}

// Import TokenInfoQuery
import { TokenInfoQuery } from "@hashgraph/sdk";

// Main execution
async function main() {
  const result = await deployMockUSDC();

  if (result.success && result.tokenId) {
    console.log("🎉 Mock USDC deployment completed successfully!");
    console.log("");
    console.log("🔗 HashScan Explorer:");
    console.log(`   https://hashscan.io/testnet/token/${result.tokenId}`);

    // Test the token
    await testMockUSDC(result.tokenId);

    console.log("");
    console.log("💡 Next steps:");
    console.log("   1. Update frontend .env.local with the token ID");
    console.log("   2. Update TOKEN_CONFIG in hedera-payments.ts");
    console.log("   3. Test carbon trading with mUSDC payments");

  } else {
    console.error("💥 Mock USDC deployment failed!");
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

export { deployMockUSDC, testMockUSDC };