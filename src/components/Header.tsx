"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useVooiAuth } from "@/hooks/useVooiAuth";
import { hasSessionToken } from "@/lib/vooi/client";

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { login, logout, isSigning, error } = useVooiAuth();
  const isLoggedIn = hasSessionToken();

  const shortAddress = address
    ? `${address.slice(0, 6)}…${address.slice(-4)}`
    : "";

  return (
    <header className="border-b border-border bg-surface-elevated px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold tracking-tight">VOOI Perps</h1>
        <span className="text-muted text-sm">Unified perpetuals</span>
      </div>
      <div className="flex items-center gap-3">
        {error && (
          <span className="text-red text-sm max-w-[200px] truncate" title={error}>
            {error}
          </span>
        )}
        {!isConnected ? (
          <button
            onClick={() => connect({ connector: connectors[0] })}
            disabled={isConnecting}
            className="px-4 py-2 rounded-lg bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 text-sm font-medium"
          >
            {isConnecting ? "Connecting…" : "Connect Wallet"}
          </button>
        ) : isLoggedIn ? (
          <div className="flex items-center gap-2">
            <span className="text-muted text-sm font-mono">{shortAddress}</span>
            <button
              onClick={() => { disconnect(); logout(); }}
              className="px-4 py-2 rounded-lg bg-surface-overlay hover:bg-zinc-700 text-sm"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={() => login()}
            disabled={isSigning}
            className="px-4 py-2 rounded-lg bg-green hover:bg-green/90 disabled:opacity-50 text-sm font-medium text-black"
          >
            {isSigning ? "Signing…" : "Sign in to trade"}
          </button>
        )}
      </div>
    </header>
  );
}
