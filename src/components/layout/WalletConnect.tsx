"use client";

import React, { useState, useEffect } from "react";
import { getHashPackWallet, WalletConnectionState } from "@/lib/wallet/hashpack";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";

interface WalletConnectProps {
  onConnect?: (accountId: string) => void;
  onDisconnect?: () => void;
  className?: string;
}

export function WalletConnect({ onConnect, onDisconnect, className }: WalletConnectProps) {
  const [walletState, setWalletState] = useState<WalletConnectionState>({
    isConnected: false,
    isLoading: false,
    walletInfo: null,
    error: null,
  });
  const [showModal, setShowModal] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const wallet = getHashPackWallet();

  useEffect(() => {
    // Listen for wallet state changes
    const handleStateChange = (state: WalletConnectionState) => {
      setWalletState(state);

      if (state.isConnected && state.walletInfo && onConnect) {
        onConnect(state.walletInfo.accountId);
      } else if (!state.isConnected && onDisconnect) {
        onDisconnect();
      }
    };

    const handleError = (error: any) => {
      console.error("Wallet error:", error);
      setIsConnecting(false);
    };

    wallet.on("stateChange", handleStateChange);
    wallet.on("error", handleError);

    // Check initial state
    setWalletState(wallet.getState());

    return () => {
      wallet.off("stateChange", handleStateChange);
      wallet.off("error", handleError);
    };
  }, [wallet, onConnect, onDisconnect]);

  const handleConnect = async () => {
    if (!wallet.isAvailable()) {
      setShowModal(true);
      return;
    }

    setIsConnecting(true);
    try {
      await wallet.connect();
    } catch (error) {
      console.error("Connection failed:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await wallet.disconnect();
    } catch (error) {
      console.error("Disconnect failed:", error);
    }
  };

  const formatAccountId = (accountId: string) => {
    if (accountId.length <= 8) return accountId;
    return `${accountId.slice(0, 4)}...${accountId.slice(-4)}`;
  };

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    }).format(balance);
  };

  if (walletState.isConnected && walletState.walletInfo) {
    return (
      <div className={`flex items-center space-x-4 ${className}`}>
        {/* Account Info */}
        <div className="hidden sm:flex items-center space-x-2 text-sm">
          <span className="text-gray-500">Account:</span>
          <span className="font-medium text-gray-900">
            {formatAccountId(walletState.walletInfo.accountId)}
          </span>
          <span className="text-gray-500">•</span>
          <span className="font-medium text-gray-900">
            {formatBalance(walletState.walletInfo.balance.hbars)} ℏ
          </span>
        </div>

        {/* Mobile Account Info */}
        <div className="sm:hidden">
          <div className="text-xs text-gray-500">Account</div>
          <div className="text-sm font-medium text-gray-900">
            {formatAccountId(walletState.walletInfo.accountId)}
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
        <Button
          onClick={handleConnect}
          disabled={isConnecting || walletState.isLoading}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          {isConnecting || walletState.isLoading ? (
            <>
              <Loading size="sm" className="mr-2" />
              Connecting...
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
              Connect Wallet
            </>
          )}
        </Button>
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
              HashPack Wallet Required
            </h3>

            <p className="text-sm text-gray-500 mb-6">
              To use PlanetRise, you need to install the HashPack wallet extension for your browser.
            </p>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">How to install HashPack:</h4>
                <ol className="text-sm text-gray-600 space-y-1 text-left">
                  <li>1. Visit the Chrome Web Store or Firefox Add-ons</li>
                  <li>2. Search for "HashPack Wallet"</li>
                  <li>3. Click "Add to Browser" or "Add to Firefox"</li>
                  <li>4. Create or import your wallet</li>
                  <li>5. Return to this page and click "Connect Wallet"</li>
                </ol>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowModal(false)}
                  className="flex-1"
                >
                  Maybe Later
                </Button>
                <Button
                  onClick={() => {
                    window.open(
                      "https://www.hashpack.app/",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  Install HashPack
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </Modal>
    </>
  );
}