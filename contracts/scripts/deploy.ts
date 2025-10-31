/**
 * PlanetRise Deployment Script
 *
 * Deploys all required contracts to Hedera network:
 * 1. CO2EToken - Fungible token for carbon credits
 * 2. RetireSBT - Soulbound token for retirement receipts
 * 3. CarbonRegistry - Registry interface contract (optional)
 */

import { ethers } from "hardhat";
import { ContractFactory } from "ethers";
import fs from "fs";
import path from "path";

interface DeploymentResult {
  network: string;
  timestamp: string;
  contracts: {
    [contractName: string]: {
      address: string;
      transactionHash: string;
      gasUsed: string;
      blockNumber: number;
    };
  };
}

async function main() {
  console.log("🚀 Starting PlanetRise contract deployment...");

  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  console.log(`📡 Deploying to network: ${network.name} (Chain ID: ${network.chainId})`);
  console.log(`👤 Deployer address: ${deployer.address}`);
  console.log(`💰 Deployer balance: ${ethers.utils.formatEther(await deployer.getBalance())} ETH`);

  const deploymentResults: DeploymentResult = {
    network: network.name,
    timestamp: new Date().toISOString(),
    contracts: {},
  };

  try {
    // 1. Deploy CO2E Token
    console.log("\n📦 Deploying CO2E Token...");
    const CO2EToken: ContractFactory = await ethers.getContractFactory("CO2EToken");

    // Constructor parameters: treasuryAddress, carbonRegistry, initialSupply
    const co2eToken = await CO2EToken.deploy(
      deployer.address,  // Treasury (deployer initially)
      ethers.constants.AddressZero, // Carbon registry (can be set later)
      ethers.utils.parseUnits("1000000", 0) // 1M tokens initial supply
    );

    await co2eToken.deployed();

    console.log(`✅ CO2E Token deployed at: ${co2eToken.address}`);
    console.log(`📄 Transaction hash: ${co2eToken.deployTransaction.hash}`);

    deploymentResults.contracts["CO2EToken"] = {
      address: co2eToken.address,
      transactionHash: co2eToken.deployTransaction.hash,
      gasUsed: co2eToken.deployTransaction.gasLimit.toString(),
      blockNumber: co2eToken.deployTransaction.blockNumber || 0,
    };

    // 2. Deploy RetireSBT
    console.log("\n📦 Deploying RetireSBT...");
    const RetireSBT: ContractFactory = await ethers.getContractFactory("RetireSBT");
    const retireSBT = await RetireSBT.deploy();

    await retireSBT.deployed();

    console.log(`✅ RetireSBT deployed at: ${retireSBT.address}`);
    console.log(`📄 Transaction hash: ${retireSBT.deployTransaction.hash}`);

    deploymentResults.contracts["RetireSBT"] = {
      address: retireSBT.address,
      transactionHash: retireSBT.deployTransaction.hash,
      gasUsed: retireSBT.deployTransaction.gasLimit.toString(),
      blockNumber: retireSBT.deployTransaction.blockNumber || 0,
    };

    // 3. Set up initial token configuration
    console.log("\n⚙️ Configuring initial token settings...");

    // Grant MINTER_ROLE to the deployer
    const MINTER_ROLE = await co2eToken.MINTER_ROLE();
    const minterTx = await co2eToken.grantRole(MINTER_ROLE, deployer.address);
    await minterTx.wait();
    console.log(`✅ Granted MINTER_ROLE to deployer`);

    // Grant BURNER_ROLE to the deployer
    const BURNER_ROLE = await co2eToken.BURNER_ROLE();
    const burnerTx = await co2eToken.grantRole(BURNER_ROLE, deployer.address);
    await burnerTx.wait();
    console.log(`✅ Granted BURNER_ROLE to deployer`);

    // Grant MINTER_ROLE to the deployer for RetireSBT
    const SBT_MINTER_ROLE = await retireSBT.MINTER_ROLE();
    const sbtMinterTx = await retireSBT.grantRole(SBT_MINTER_ROLE, deployer.address);
    await sbtMinterTx.wait();
    console.log(`✅ Granted MINTER_ROLE for RetireSBT to deployer");

    // 4. Save deployment results
    console.log("\n💾 Saving deployment results...");

    const deploymentsDir = path.join(__dirname, "../../deployments");
    if (!fs.existsSync(deploymentsDir)) {
      fs.mkdirSync(deploymentsDir, { recursive: true });
    }

    const deploymentFile = path.join(deploymentsDir, `${network.name}.json`);
    fs.writeFileSync(deploymentFile, JSON.stringify(deploymentResults, null, 2));

    // 5. Generate environment file
    console.log("\n📝 Generating environment file...");
    const envContent = `
# PlanetRise Contract Addresses - ${network.name}
NEXT_PUBLIC_CO2E_TOKEN_ADDRESS=${co2eToken.address}
NEXT_PUBLIC_RETIRE_SBT_ADDRESS=${retireSBT.address}
NEXT_PUBLIC_NETWORK_NAME=${network.name}
NEXT_PUBLIC_NETWORK_CHAIN_ID=${network.chainId}

# Deployment timestamp
NEXT_PUBLIC_DEPLOYMENT_TIMESTAMP=${new Date().toISOString()}

# Deployer address
NEXT_PUBLIC_DEPLOYER_ADDRESS=${deployer.address}
    `.trim();

    const envFile = path.join(__dirname, `../../.env.${network.name}`);
    fs.writeFileSync(envFile, envContent);

    // 6. Verify contracts (if on a public network)
    if (network.name !== "hardhat" && network.name !== "localhost") {
      console.log("\n🔍 Verifying contracts on block explorer...");

      try {
        // Wait for a few blocks before verification
        console.log("⏳ Waiting for block confirmations...");
        await new Promise(resolve => setTimeout(resolve, 30000)); // 30 seconds

        // Verify CO2E Token
        await hre.run("verify:verify", {
          address: co2eToken.address,
          constructorArguments: [
            deployer.address,
            ethers.constants.AddressZero,
            ethers.utils.parseUnits("1000000", 0)
          ],
        });
        console.log("✅ CO2E Token verified");

        // Verify RetireSBT
        await hre.run("verify:verify", {
          address: retireSBT.address,
          constructorArguments: [],
        });
        console.log("✅ RetireSBT verified");
      } catch (error) {
        console.log(`⚠️ Contract verification failed: ${error}`);
      }
    }

    // 7. Display summary
    console.log("\n🎉 Deployment completed successfully!");
    console.log("\n📋 Deployment Summary:");
    console.log("==================");
    console.log(`Network: ${network.name}`);
    console.log(`Deployer: ${deployer.address}`);
    console.log(`Timestamp: ${deploymentResults.timestamp}`);
    console.log("\nContract Addresses:");
    console.log(`CO2E Token: ${co2eToken.address}`);
    console.log(`RetireSBT: ${retireSBT.address}`);
    console.log("\n📄 Files created:");
    console.log(`- Deployment: ${deploymentFile}`);
    console.log(`- Environment: ${envFile}`);

    console.log("\n🔗 Next steps:");
    console.log("1. Update your frontend environment variables");
    console.log("2. Test the contracts with the provided scripts");
    console.log("3. Start building the frontend integration");

  } catch (error) {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  }
}

// Execute deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment script failed:", error);
    process.exit(1);
  });