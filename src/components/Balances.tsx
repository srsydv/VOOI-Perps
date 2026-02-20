"use client";

import type { Account } from "@/lib/vooi/types";

interface Props {
  accounts: Account[];
}

export function Balances({ accounts }: Props) {
  if (!accounts.length) {
    return (
      <div className="p-3 text-muted text-sm">Connect an exchange to see balance</div>
    );
  }
  return (
    <div className="p-3 space-y-2">
      {accounts.map((a) => (
        <div
          key={a.exchange}
          className="flex justify-between items-center text-sm"
        >
          <span className="text-muted capitalize">{a.exchange}</span>
          <span className="font-mono font-medium">
            {parseFloat(a.availableBalance).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            USDC
          </span>
        </div>
      ))}
    </div>
  );
}
