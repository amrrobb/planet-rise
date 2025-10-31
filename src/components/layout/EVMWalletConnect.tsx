"use client";

import React, { useState, useEffect } from "react";
import { getEVMHederaClient } from "@/lib/hedera/evm-client";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";

interface EVMWalletConnectProps {
  onConnect?: (accountId: string) => void;
  onDisconnect?: () => void;
  className?: string;
  network?: "mainnet" | "testnet" | "previewnet";
}

export function EVMWalletConnect({
  onConnect,
  onDisconnect,
  className,
  network = "previewnet"
}: EVMWalletConnectProps) {
  const [walletState, setWalletState] = useState<{
    isConnected: boolean;
    isLoading: boolean;
    account: string | null;
    balance: string;
    error: string | null;
  }>({
    isConnected: false,
    isLoading: false,
    account: null,
    balance: "0",
    error: null,
  });

  const [showModal, setShowModal] = useState(false);
  const [walletType, setWalletType] = useState<"metamask" | "hashpack" | null>(null);

  const evmClient = getEVMHederaClient(network);

  useEffect(() => {
    checkWalletConnection();
    setupEventListeners();
  }, []);

  const checkWalletConnection = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      });

      if (accounts.length > 0) {
        const account = accounts[0];
        setWalletState(prev => ({
          ...prev,
          isConnected: true,
          account,
        }));

        if (onConnect) {
          onConnect(account);
        }

        await updateBalance(account);
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error);
    }
  };

  const setupEventListeners = () => {
    if (typeof window === "undefined" || !window.ethereum) {
      return;
    }

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        handleDisconnect();
      } else if (accounts[0] !== walletState.account) {
        setWalletState(prev => ({
          ...prev,
          account: accounts[0],
        }));
        updateBalance(accounts[0]);
      }
    };

    const handleChainChanged = () => {
      checkWalletConnection();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  };

  const updateBalance = async (account: string) => {
    try {
      const balance = await evmClient.getBalance(account);
      setWalletState(prev => ({
        ...prev,
        balance: parseFloat(balance.hbars).toFixed(4),
      }));
    } catch (error) {
      console.error("Error updating balance:", error);
    }
  };

  const connectMetaMask = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      setShowModal(true);
      return;
    }

    setWalletState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const success = await evmClient.connectWallet();

      if (success) {
        const account = await evmClient.getAccount();
        if (account) {
          setWalletState({
            isConnected: true,
            isLoading: false,
            account,
            balance: "0",
            error: null,
          });

          await updateBalance(account);

          if (onConnect) {
            onConnect(account);
          }
        }
      }
    } catch (error) {
      setWalletState({
        isConnected: false,
        isLoading: false,
        account: null,
        balance: "0",
        error: error instanceof Error ? error.message : "Connection failed",
      });
    }
  };

  const handleDisconnect = () => {
    evmClient.disconnect();
    setWalletState({
      isConnected: false,
      isLoading: false,
      account: null,
      balance: "0",
      error: null,
    });

    if (onDisconnect) {
      onDisconnect();
    }
  };

  const formatAddress = (address: string) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const openWalletWebsite = (wallet: "metamask" | "hashpack") => {
    const urls = {
      metamask: "https://metamask.io/download/",
      hashpack: "https://www.hashpack.app/download",
    };
    window.open(urls[wallet], "_blank", "noopener,noreferrer");
  };

  if (walletState.isConnected && walletState.account) {
    return (
      <div className={`flex items-center space-x-4 ${className}`}>
        {/* Account Info - Desktop */}
        <div className="hidden sm:flex items-center space-x-2 text-sm">
          <span className="text-gray-500">Account:</span>
          <span className="font-medium text-gray-900">
            {formatAddress(walletState.account)}
          </span>
          <span className="text-gray-500">•</span>
          <span className="font-medium text-gray-900">
            {walletState.balance} HBAR
          </span>
        </div>

        {/* Account Info - Mobile */}
        <div className="sm:hidden">
          <div className="text-xs text-gray-500">Account</div>
          <div className="text-sm font-medium text-gray-900">
            {formatAddress(walletState.account)}
          </div>
        </div>

        {/* Disconnect Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleDisconnect}
          className="text-red-600 border-red-300 hover:bg-red-50"
        >
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className={className}>
        <div className="flex space-x-2">
          <Button
            onClick={() => {
              setWalletType("metamask");
              connectMetaMask();
            }}
            disabled={walletState.isLoading}
            className="bg-orange-600 hover:bg-orange-700 text-white"
          >
            {walletState.isLoading && walletType === "metamask" ? (
              <>
                <Loading size="sm" className="mr-2" />
                Connecting...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                MetaMask
              </>
            )}
          </Button>

          <Button
            onClick={() => {
              setWalletType("hashpack");
              // HashPack connection would go here
              connectMetaMask(); // Using same logic for now
            }}
            disabled={walletState.isLoading}
            className="bg-planet-green-600 hover:bg-planet-green-700 text-white"
          >
            {walletState.isLoading && walletType === "hashpack" ? (
              <>
                <Loading size="sm" className="mr-2" />
                Connecting...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                </svg>
                HashPack
              </>
            )}
          </Button>
        </div>

        {/* Error Display */}
        {walletState.error && (
          <div className="mt-2 text-sm text-red-600">
            {walletState.error}
          </div>
        )}
      </div>

      {/* Wallet Installation Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <Card className="w-full max-w-md p-6">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
              <svg
                className="h-8 w-8 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>

            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Wallet Required
            </h3>

            <p className="text-sm text-gray-500 mb-6">
              To use PlanetRise on Hedera EVM, you need to install a compatible wallet.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  onClick={() => openWalletWebsite("metamask")}
                  className="flex flex-col items-center p-4"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                    <svg
                      className="w-6 h-6 text-orange-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">MetaMask</span>
                </Button>

                <Button
                  variant="outline"
                  onClick={() => openWalletWebsite("hashpack")}
                  className="flex flex-col items-center p-4"
                >
                  <div className="w-12 h-12 bg-planet-green-100 rounded-full flex items-center justify-center mb-2">
                    <svg
                      className="w-6 h-6 text-planet-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium">HashPack</span>
                </Button>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Hedera EVM Network</h4>
                <p className="text-sm text-blue-700 mb-3">
                  PlanetRise uses Hedera's EVM compatibility. After installing your wallet, it will automatically connect to the Hedera network.
                </p>
                <div className="text-xs text-blue-600">
                  <div>• Network: Hedera {network}</div>
                  <div>• Chain ID: {network === "mainnet" ? "295" : network === "testnet" ? "296" : "297"}</div>
                  <div>• Gas fees: ~$0.0001 per transaction</div>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => setShowModal(false)}
                className="w-full"
              >
                Maybe Later
              </Button>
            </div>
          </div>
        </Card>
      </Modal>
    </>
  );
}