"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAccount } from "wagmi";
import { connectHyperliquid } from "@/lib/vooi/api";

interface Props {
  connected: string[];
}

export function ConnectExchange({ connected }: Props) {
  const { address } = useAccount();
  const qc = useQueryClient();
  const [expanded, setExpanded] = useState(false);
  const [hlKey, setHlKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConnectHyperliquid = async () => {
    if (!address || !hlKey.trim()) return;
    setError(null);
    setLoading(true);
    try {
      const key = hlKey.startsWith("0x") ? hlKey.trim() : `0x${hlKey.trim()}`;
      await connectHyperliquid(key, address);
      setHlKey("");
      await qc.invalidateQueries({ queryKey: ["connectedExchanges"] });
      await qc.invalidateQueries({ queryKey: ["accounts"] });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-t border-border">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-3 py-2 text-left text-muted text-xs uppercase tracking-wider hover:bg-surface-overlay"
      >
        {expanded ? "−" : "+"} Connect exchange
      </button>
      {expanded && (
        <div className="px-3 pb-3 space-y-2">
          <p className="text-muted text-xs">
            Connected: {connected.length ? connected.join(", ") : "none"}
          </p>
          <div>
            <label className="text-muted text-xs block mb-1">
              Hyperliquid API wallet (private key)
            </label>
            <input
              type="password"
              placeholder="0x..."
              value={hlKey}
              onChange={(e) => setHlKey(e.target.value)}
              className="w-full px-2 py-1.5 rounded bg-surface border border-border text-sm font-mono focus:outline-none focus:ring-1 focus:ring-zinc-500"
            />
          </div>
          {error && <p className="text-red text-xs">{error}</p>}
          <button
            type="button"
            onClick={handleConnectHyperliquid}
            disabled={loading || !hlKey.trim()}
            className="w-full py-1.5 rounded bg-zinc-600 hover:bg-zinc-500 disabled:opacity-50 text-xs"
          >
            {loading ? "Connecting…" : "Connect Hyperliquid"}
          </button>
          <p className="text-muted text-[10px]">
            Create an API wallet at{" "}
            <a
              href="https://app.hyperliquid.xyz/API"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green hover:underline"
            >
              app.hyperliquid.xyz/API
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
