"use client";

import type { Market } from "@/lib/vooi/types";

interface Props {
  markets: Market[];
  selected: Market | null;
  onSelect: (m: Market) => void;
}

export function MarketsList({ markets, selected, onSelect }: Props) {
  const bySymbol = markets.reduce(
    (acc, m) => {
      const key = m.baseSymbol;
      if (!acc[key] || Number(m.price) > 0) acc[key] = m;
      return acc;
    },
    {} as Record<string, Market>
  );
  const list = Object.values(bySymbol).sort(
    (a, b) => (b.volume24h ?? 0) - (a.volume24h ?? 0)
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-border text-muted text-xs uppercase tracking-wider">
        Markets
      </div>
      <ul className="overflow-auto flex-1">
        {list.map((m) => {
          const isSelected =
            selected?.id === m.id && selected?.exchange === m.exchange;
          const price = Number(m.price);
          return (
            <li key={`${m.exchange}-${m.id}`}>
              <button
                type="button"
                onClick={() => onSelect(m)}
                className={`w-full px-3 py-2.5 text-left flex items-center justify-between gap-2 hover:bg-surface-overlay ${
                  isSelected ? "bg-surface-overlay" : ""
                }`}
              >
                <span className="font-medium">{m.baseSymbol}</span>
                <span className="text-muted text-sm font-mono">
                  {price.toLocaleString(undefined, {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
