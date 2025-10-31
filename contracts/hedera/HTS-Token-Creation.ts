/**
 * Hedera Token Service (HTS) Token Creation for PlanetRise
 *
 * This script creates native Hedera tokens using HTS:
 * - CO2E Token (Fungible Token)
 * - RetireSBT (NFT Token)
 *
 * Benefits of HTS over Solidity contracts:
 * - Native performance (10,000+ TPS)
 * - Lower gas costs
 * - Built-in token standards
 * - Native Hedera security
 * - No smart contract deployment needed
 */

import {
  Client,
  PrivateKey,
  AccountId,
  TokenCreateTransaction,
  TokenInfoQuery,
  TokenType,
  TokenSupplyType,
  CustomFeeList,
  CustomRoyaltyFee,
  NftId,
  TokenMintTransaction,
  TokenAssociateTransaction,
  TransferTransaction,
  Hbar,
  TokenBurnTransaction,
} from "@hashgraph/sdk";
import dotenv from "dotenv";

dotenv.config();

interface HTSTokenCreationResult {
  success: boolean;
  tokenId?: string;
  error?: string;
  transactionId?: string;
}

export class HTSTokenManager {
  private client: Client;
  private treasuryAccountId: AccountId;
  private treasuryKey: PrivateKey;

  constructor(network: "testnet" | "previewnet" | "mainnet" = "previewnet") {
    // Initialize Hedera client
    this.client = Client.forName(network);

    // Set up treasury account
    this.treasuryAccountId = AccountId.fromString(process.env.HEDERA_ACCOUNT_ID!);
    this.treasuryKey = PrivateKey.fromString(process.env.HEDERA_PRIVATE_KEY!);

    this.client.setOperator(this.treasuryAccountId, this.treasuryKey);
  }

  /**
   * Create CO2E Token (Fungible Token)
   * 1 token = 1 kg CO2e
   */
  async createCO2EToken(
    initialSupply: number,
    maxSupply: number = Number.MAX_SAFE_INTEGER
  ): Promise<HTSTokenCreationResult> {
    try {
      console.log("🪙 Creating CO2E Token via HTS...");

      // Create token with supply key
      const tokenCreateTx = await new TokenCreateTransaction()
        .setTokenName("PlanetRise Carbon Credit")
        .setTokenSymbol("CO2E")
        .setTokenType(TokenType.FungibleCommon)
        .setSupplyKey(this.treasuryKey)
        .setAdminKey(this.treasuryKey)
        .setPauseKey(this.treasuryKey)
        .setFreezeKey(this.treasuryKey)
        .setWipeKey(this.treasuryKey)
        .setTreasuryAccountId(this.treasuryAccountId)
        .setInitialSupply(initialSupply)
        .setMaxSupply(maxSupply)
        .setDecimals(0) // Whole tokens only (1 token = 1 kg CO2e)
        .setTokenMemo("PlanetRise CO2E - 1 token = 1 kg CO2e")
        .freezeWith(this.client);

      // Sign and execute transaction
      const signedTx = await tokenCreateTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);

      const tokenId = receipt.tokenId?.toString();
      const transactionId = txResponse.transactionId.toString();

      if (!tokenId) {
        throw new Error("Token ID not found in receipt");
      }

      console.log(`✅ CO2E Token created successfully!`);
      console.log(`   Token ID: ${tokenId}`);
      console.log(`   Initial Supply: ${initialSupply} CO2E`);
      console.log(`   Max Supply: ${maxSupply} CO2E`);
      console.log(`   Transaction ID: ${transactionId}`);

      // Verify token creation
      const tokenInfo = await new TokenInfoQuery()
        .setTokenId(receipt.tokenId!)
        .execute(this.client);

      console.log(`   Token Name: ${tokenInfo.name}`);
      console.log(`   Token Symbol: ${tokenInfo.symbol}`);
      console.log(`   Decimals: ${tokenInfo.decimals}`);

      return {
        success: true,
        tokenId,
        transactionId,
      };
    } catch (error) {
      console.error("❌ Failed to create CO2E Token:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  /**
   * Create RetireSBT Token (NFT Token - Soulbound)
   * Each NFT represents a carbon retirement certificate
   */
  async createRetireSBT(): Promise<HTSTokenCreationResult> {
    try {
      console.log("🏆 Creating RetireSBT Token via HTS...");

      // Create NFT token
      const tokenCreateTx = await new TokenCreateTransaction()
        .setTokenName("PlanetRise Carbon Retirement Certificate")
        .setTokenSymbol("SBT-CO2")
        .setTokenType(TokenType.NonFungibleUnique)
        .setSupplyKey(this.treasuryKey)
        .setAdminKey(this.treasuryKey)
        .setPauseKey(this.treasuryKey)
        .setFreezeKey(this.treasuryKey)
        .setWipeKey(this.treasuryKey)
        .setTreasuryAccountId(this.treasuryAccountId)
        .setMaxSupply(1000000) // Max 1M certificates
        .setTokenMemo("PlanetRise SBT - Soulbound Carbon Retirement Certificates")
        .freezeWith(this.client);

      // Sign and execute transaction
      const signedTx = await tokenCreateTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);

      const tokenId = receipt.tokenId?.toString();
      const transactionId = txResponse.transactionId.toString();

      if (!tokenId) {
        throw new Error("Token ID not found in receipt");
      }

      console.log(`✅ RetireSBT Token created successfully!`);
      console.log(`   Token ID: ${tokenId}`);
      console.log(`   Token Type: NFT (Soulbound)`);
      console.log(`   Max Supply: 1,000,000 certificates`);
      console.log(`   Transaction ID: ${transactionId}`);

      // Add custom fee for transfers (to make it effectively soulbound)
      const customFee = new CustomRoyaltyFee()
        .setNumerator(100) // 100% fee (makes transfers economically impractical)
        .setDenominator(100)
        .setFeeCollectorAccountId(this.treasuryAccountId)
        .setFallbackFee(new Hbar(1)); // 1 HBAR fallback fee

      const feeTx = await new TokenUpdateTransaction()
        .setTokenId(receipt.tokenId!)
        .setCustomFees([customFee])
        .freezeWith(this.client);

      const feeSignedTx = await feeTx.sign(this.treasuryKey);
      await feeSignedTx.execute(this.client);

      console.log(`   💰 Soulbound mechanism: 100% transfer fee`);

      return {
        success: true,
        tokenId,
        transactionId,
      };
    } catch (error) {
      console.error("❌ Failed to create RetireSBT Token:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  /**
   * Mint CO2E tokens (for new carbon credits)
   */
  async mintCO2ETokens(
    tokenId: string,
    amount: number,
    metadata: string
  ): Promise<HTSTokenCreationResult> {
    try {
      console.log(`🪙 Minting ${amount} CO2E tokens...`);

      const mintTx = await new TokenMintTransaction()
        .setTokenId(TokenId.fromString(tokenId))
        .setAmount(amount)
        .setMetadata(Buffer.from(metadata))
        .freezeWith(this.client);

      const signedTx = await mintTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);

      console.log(`✅ Successfully minted ${amount} CO2E tokens`);
      console.log(`   Serials: ${receipt.serials}`);

      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
      };
    } catch (error) {
      console.error("❌ Failed to mint CO2E tokens:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Mint failed",
      };
    }
  }

  /**
   * Mint RetireSBT NFT (for carbon retirement certificates)
   */
  async mintRetireSBT(
    tokenId: string,
    metadata: string
  ): Promise<HTSTokenCreationResult> {
    try {
      console.log("🏆 Minting RetireSBT certificate...");

      const mintTx = await new TokenMintTransaction()
        .setTokenId(TokenId.fromString(tokenId))
        .setMetadata([Buffer.from(metadata)])
        .freezeWith(this.client);

      const signedTx = await mintTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);

      const serial = receipt.serials?.[0];
      console.log(`✅ Successfully minted RetireSBT certificate`);
      console.log(`   Serial: ${serial}`);
      console.log(`   Metadata CID: ${JSON.parse(metadata).ipfsCid || 'N/A'}`);

      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
      };
    } catch (error) {
      console.error("❌ Failed to mint RetireSBT:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Mint failed",
      };
    }
  }

  /**
   * Burn CO2E tokens (for carbon retirement)
   */
  async burnCO2ETokens(
    tokenId: string,
    amount: number
  ): Promise<HTSTokenCreationResult> {
    try {
      console.log(`🔥 Burning ${amount} CO2E tokens...`);

      const burnTx = await new TokenBurnTransaction()
        .setTokenId(TokenId.fromString(tokenId))
        .setAmount(amount)
        .freezeWith(this.client);

      const signedTx = await burnTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);

      console.log(`✅ Successfully burned ${amount} CO2E tokens`);

      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
      };
    } catch (error) {
      console.error("❌ Failed to burn CO2E tokens:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Burn failed",
      };
    }
  }

  /**
   * Get token information
   */
  async getTokenInfo(tokenId: string) {
    try {
      const tokenInfo = await new TokenInfoQuery()
        .setTokenId(TokenId.fromString(tokenId))
        .execute(this.client);

      return {
        tokenId,
        name: tokenInfo.name,
        symbol: tokenInfo.symbol,
        decimals: tokenInfo.decimals,
        totalSupply: tokenInfo.totalSupply.toString(),
        maxSupply: tokenInfo.maxSupply?.toString(),
        supplyType: tokenInfo.supplyType,
        tokenType: tokenInfo.tokenType,
      };
    } catch (error) {
      console.error("❌ Failed to get token info:", error);
      return null;
    }
  }

  /**
   * Associate tokens with an account
   */
  async associateToken(
    accountId: string,
    tokenId: string
  ): Promise<HTSTokenCreationResult> {
    try {
      console.log(`🔗 Associating token ${tokenId} with account ${accountId}...`);

      const associateTx = await new TokenAssociateTransaction()
        .setAccountId(AccountId.fromString(accountId))
        .setTokenIds([TokenId.fromString(tokenId)])
        .freezeWith(this.client);

      const signedTx = await associateTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      await txResponse.getReceipt(this.client);

      console.log(`✅ Token association successful`);

      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
      };
    } catch (error) {
      console.error("❌ Failed to associate token:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Association failed",
      };
    }
  }

  /**
   * Transfer tokens between accounts
   */
  async transferTokens(
    tokenId: string,
    fromAccountId: string,
    toAccountId: string,
    amount?: number,
    serial?: number
  ): Promise<HTSTokenCreationResult> {
    try {
      const fromAccount = AccountId.fromString(fromAccountId);
      const toAccount = AccountId.fromString(toAccountId);
      const token = TokenId.fromString(tokenId);

      let transferTx;

      if (serial !== undefined) {
        // Transfer NFT
        transferTx = new TransferTransaction()
          .addNftTransfer(token, serial, fromAccount, toAccount)
          .freezeWith(this.client);
      } else if (amount !== undefined) {
        // Transfer fungible tokens
        transferTx = new TransferTransaction()
          .addTokenTransfer(token, fromAccount, -amount)
          .addTokenTransfer(token, toAccount, amount)
          .freezeWith(this.client);
      } else {
        throw new Error("Either amount (for fungible) or serial (for NFT) must be specified");
      }

      const signedTx = await transferTx.sign(this.treasuryKey);
      const txResponse = await signedTx.execute(this.client);
      await txResponse.getReceipt(this.client);

      console.log(`✅ Token transfer successful`);

      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
      };
    } catch (error) {
      console.error("❌ Failed to transfer tokens:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Transfer failed",
      };
    }
  }

  close() {
    this.client.close();
  }
}

// Deployment function
export async function deployPlanetRiseHTS() {
  const htsManager = new HTSTokenManager("previewnet");

  try {
    console.log("🚀 Starting PlanetRise HTS Deployment...\n");

    // 1. Create CO2E Token
    const co2eResult = await htsManager.createCO2EToken(
      1000000, // Initial supply: 1M CO2E
      10000000 // Max supply: 10M CO2E
    );

    if (!co2eResult.success || !co2eResult.tokenId) {
      throw new Error(`Failed to create CO2E token: ${co2eResult.error}`);
    }

    console.log("\n");

    // 2. Create RetireSBT Token
    const sbtResult = await htsManager.createRetireSBT();

    if (!sbtResult.success || !sbtResult.tokenId) {
      throw new Error(`Failed to create RetireSBT token: ${sbtResult.error}`);
    }

    console.log("\n");

    // 3. Save token addresses to environment
    console.log("📝 Token Addresses:");
    console.log(`CO2E_TOKEN_ID=${co2eResult.tokenId}`);
    console.log(`RETIRE_SBT_TOKEN_ID=${sbtResult.tokenId}`);

    return {
      success: true,
      co2eTokenId: co2eResult.tokenId,
      retireSBTTokenId: sbtResult.tokenId,
    };
  } catch (error) {
    console.error("❌ HTS Deployment failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Deployment failed",
    };
  } finally {
    htsManager.close();
  }
}

// Run deployment if this file is executed directly
if (require.main === module) {
  deployPlanetRiseHTS()
    .then((result) => {
      if (result.success) {
        console.log("\n🎉 HTS Deployment completed successfully!");
      } else {
        console.error("\n💥 HTS Deployment failed!");
      }
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error("💥 Unexpected error:", error);
      process.exit(1);
    });
}