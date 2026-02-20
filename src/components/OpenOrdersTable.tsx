"use client";

import type { Order } from "@/lib/vooi/types";
import { cancelOrder } from "@/lib/vooi/api";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface Props {
  orders: Order[];
}

export function OpenOrdersTable({ orders }: Props) {
  const qc = useQueryClient();
  const [canceling, setCanceling] = useState<string | null>(null);

  const handleCancel = async (o: Order) => {
    setCanceling(o.id);
    try {
      await cancelOrder(o.exchange, o.baseSymbol, o.id);
      await qc.invalidateQueries({ queryKey: ["openOrders"] });
    } finally {
      setCanceling(null);
    }
  };

  if (!orders.length) {
    return (
      <div className="p-4 text-muted text-sm text-center">No open orders</div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-muted text-xs uppercase tracking-wider border-b border-border">
            <th className="text-left py-2 px-3">Market</th>
            <th className="text-left py-2 px-3">Side</th>
            <th className="text-right py-2 px-3">Size</th>
            <th className="text-right py-2 px-3">Trigger</th>
            <th className="text-left py-2 px-3">Type</th>
            <th className="text-left py-2 px-3">Exchange</th>
            <th className="w-20" />
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr
              key={o.id}
              className="border-b border-border/50"
            >
              <td className="py-2 px-3 font-medium">{o.baseSymbol}</td>
              <td className="py-2 px-3">
                <span className={o.side === "buy" ? "text-green" : "text-red"}>
                  {o.side}
                </span>
              </td>
              <td className="py-2 px-3 text-right font-mono">{o.size}</td>
              <td className="py-2 px-3 text-right font-mono">
                {o.triggerPrice ?? "—"}
              </td>
              <td className="py-2 px-3 text-muted capitalize">{o.type}</td>
              <td className="py-2 px-3 text-muted capitalize">{o.exchange}</td>
              <td className="py-2 px-3">
                <button
                  type="button"
                  onClick={() => handleCancel(o)}
                  disabled={canceling === o.id}
                  className="text-red text-xs hover:underline disabled:opacity-50"
                >
                  {canceling === o.id ? "…" : "Cancel"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
