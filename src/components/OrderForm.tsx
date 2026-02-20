"use client";

import { useState } from "react";
import type { Exchange, Market } from "@/lib/vooi/types";
import { createOrder } from "@/lib/vooi/api";
import { useQueryClient } from "@tanstack/react-query";

interface Props {
  market: Market;
  connectedExchanges: Exchange[];
}

export function OrderForm({ market, connectedExchanges }: Props) {
  const qc = useQueryClient();
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exchange: Exchange = connectedExchanges.includes(market.exchange)
    ? market.exchange
    : connectedExchanges[0] ?? market.exchange;
  const priceNum = Number(market.price);
  const sizeNum = parseFloat(size) || 0;
  const notional = sizeNum * (orderType === "market" ? priceNum : parseFloat(price) || priceNum);

  const submit = async () => {
    if (!size || sizeNum <= 0) return;
    setError(null);
    setLoading(true);
    try {
      await createOrder({
        exchange,
        symbol: market.baseSymbol,
        side,
        size: String(sizeNum),
        ...(orderType === "limit" && price ? { price } : {}),
      });
      setSize("");
      setPrice("");
      await qc.invalidateQueries({ queryKey: ["openOrders"] });
      await qc.invalidateQueries({ queryKey: ["positions"] });
      await qc.invalidateQueries({ queryKey: ["accounts"] });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 p-4 border border-border rounded-lg bg-surface-elevated">
      <div className="flex rounded-lg overflow-hidden border border-border">
        <button
          type="button"
          onClick={() => setSide("buy")}
          className={`flex-1 py-2 text-sm font-medium ${
            side === "buy"
              ? "bg-green/20 text-green"
              : "bg-surface-overlay text-muted hover:text-zinc-300"
          }`}
        >
          Buy
        </button>
        <button
          type="button"
          onClick={() => setSide("sell")}
          className={`flex-1 py-2 text-sm font-medium ${
            side === "sell"
              ? "bg-red/20 text-red"
              : "bg-surface-overlay text-muted hover:text-zinc-300"
          }`}
        >
          Sell
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setOrderType("market")}
          className={`flex-1 py-1.5 rounded text-xs font-medium ${
            orderType === "market"
              ? "bg-zinc-600 text-white"
              : "bg-surface-overlay text-muted"
          }`}
        >
          Market
        </button>
        <button
          type="button"
          onClick={() => setOrderType("limit")}
          className={`flex-1 py-1.5 rounded text-xs font-medium ${
            orderType === "limit"
              ? "bg-zinc-600 text-white"
              : "bg-surface-overlay text-muted"
          }`}
        >
          Limit
        </button>
      </div>
      <div>
        <label className="text-muted text-xs block mb-1">Size ({market.baseSymbol})</label>
        <input
          type="text"
          inputMode="decimal"
          placeholder="0.0"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-surface border border-border font-mono text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </div>
      {orderType === "limit" && (
        <div>
          <label className="text-muted text-xs block mb-1">Limit price</label>
          <input
            type="text"
            inputMode="decimal"
            placeholder={market.price}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-surface border border-border font-mono text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500"
          />
        </div>
      )}
      {sizeNum > 0 && (
        <p className="text-muted text-xs">
          ≈ {notional.toLocaleString(undefined, { maximumFractionDigits: 2 })} USDC
        </p>
      )}
      {error && <p className="text-red text-sm">{error}</p>}
      <button
        type="button"
        onClick={submit}
        disabled={loading || !size || sizeNum <= 0}
        className={`py-2.5 rounded-lg font-medium text-sm ${
          side === "buy"
            ? "bg-green hover:bg-green/90 text-black disabled:opacity-50"
            : "bg-red hover:bg-red/90 text-white disabled:opacity-50"
        }`}
      >
        {loading ? "Placing…" : orderType === "market" ? "Market " : "Limit "}
        {side}
      </button>
    </div>
  );
}
