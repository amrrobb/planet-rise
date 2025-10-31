require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-verify");
require("hardhat-gas-reporter");
require("solidity-coverage");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      viaIR: true,
    },
  },
  networks: {
    hardhat: {
      chainId: 1337,
      accounts: {
        count: 20,
        accountsBalance: "100000000000000000000000", // 100k ETH
      },
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 1337,
    },
    // Hedera Testnet (Previewnet)
    previewnet: {
      url: process.env.HEDERA_PREVIEWNET_URL || "https://previewnet.hashio.io/api",
      accounts: process.env.HEDERA_OPERATOR_KEY ? [process.env.HEDERA_OPERATOR_KEY] : [],
      chainId: 297,
    },
    // Hedera Mainnet
    mainnet: {
      url: process.env.HEDERA_MAINNET_URL || "https://mainnet.hashio.io/api",
      accounts: process.env.HEDERA_OPERATOR_KEY ? [process.env.HEDERA_OPERATOR_KEY] : [],
      chainId: 295,
    },
  },
  etherscan: {
    apiKey: {
      // Hedera previewnet API key
      hederaPreviewnet: process.env.HEDERA_API_KEY || "",
      // Hedera mainnet API key
      mainnet: process.env.HEDERA_API_KEY || "",
    },
    customChains: [
      {
        network: "hederaPreviewnet",
        chainId: 297,
        urls: {
          apiURL: "https://previewnet.hashscan.io/api",
          browserURL: "https://previewnet.hashscan.io",
        },
      },
      {
        network: "mainnet",
        chainId: 295,
        urls: {
          apiURL: "https://hashscan.io/api",
          browserURL: "https://hashscan.io",
        },
      },
    ],
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS !== undefined,
    currency: "USD",
    gasPrice: 20,
    coinmarketcap: process.env.COINMARKETCAP_API_KEY,
    excludeContracts: ["test/"],
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 40000, // 40 seconds for Hedera transactions
  },
  // Contract verification settings
  verify: {
    etherscan: {
      apiKey: process.env.HEDERA_API_KEY,
    },
  },
};

// Helper function to get Hedera account ID from private key
function getHederaAccountId() {
  const privateKey = process.env.HEDERA_OPERATOR_KEY;
  if (!privateKey) {
    throw new Error("HEDERA_OPERATOR_KEY not set in environment variables");
  }
  // Convert private key to account ID logic here
  // This depends on your specific setup
  return process.env.HEDERA_OPERATOR_ID;
}