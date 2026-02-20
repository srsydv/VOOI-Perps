"use client";

import type { Position } from "@/lib/vooi/types";

interface Props {
  positions: Position[];
}

export function PositionsTable({ positions }: Props) {
  if (!positions.length) {
    return (
      <div className="p-4 text-muted text-sm text-center">No open positions</div>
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
            <th className="text-right py-2 px-3">Entry</th>
            <th className="text-right py-2 px-3">Realized PnL</th>
            <th className="text-left py-2 px-3">Exchange</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((p, i) => (
            <tr
              key={`${p.exchange}-${p.baseSymbol}-${p.positionSide}-${i}`}
              className="border-b border-border/50"
            >
              <td className="py-2 px-3 font-medium">{p.baseSymbol}</td>
              <td className="py-2 px-3">
                <span
                  className={
                    p.positionSide === "long" || p.positionSide === "both"
                      ? "text-green"
                      : "text-red"
                  }
                >
                  {p.positionSide === "both"
                    ? parseFloat(p.size) >= 0
                      ? "Long"
                      : "Short"
                    : p.positionSide}
                </span>
              </td>
              <td className="py-2 px-3 text-right font-mono">{p.size}</td>
              <td className="py-2 px-3 text-right font-mono">{p.entryPrice}</td>
              <td className="py-2 px-3 text-right font-mono">
                {p.realizedPnl ?? "—"}
              </td>
              <td className="py-2 px-3 text-muted capitalize">{p.exchange}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
