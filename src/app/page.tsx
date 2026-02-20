"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { MarketsList } from "@/components/MarketsList";
import { OrderForm } from "@/components/OrderForm";
import { PositionsTable } from "@/components/PositionsTable";
import { OpenOrdersTable } from "@/components/OpenOrdersTable";
import { Balances } from "@/components/Balances";
import { ConnectExchange } from "@/components/ConnectExchange";
import type { Exchange, Market } from "@/lib/vooi/types";
import {
  getMarkets,
  getOpenOrders,
  getPositions,
  getAccounts,
  getConnectedExchanges,
} from "@/lib/vooi/api";
import { hasSessionToken } from "@/lib/vooi/client";
import { useVooiUpdates } from "@/hooks/useVooiUpdates";

type Tab = "positions" | "orders";

export default function Home() {
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
  const [tab, setTab] = useState<Tab>("positions");

  const isLoggedIn = hasSessionToken();
  useVooiUpdates();

  const { data: markets = [], isLoading: marketsLoading } = useQuery({
    queryKey: ["markets"],
    queryFn: () => getMarkets(),
  });

  const { data: connectedExchanges = [] } = useQuery({
    queryKey: ["connectedExchanges"],
    queryFn: async () => {
      const list = await getConnectedExchanges();
      return list.map((x) => x.exchange) as Exchange[];
    },
    enabled: isLoggedIn,
  });

  const { data: openOrders = [] } = useQuery({
    queryKey: ["openOrders"],
    queryFn: () => getOpenOrders(),
    refetchInterval: 10_000,
    enabled: isLoggedIn,
  });

  const { data: positions = [] } = useQuery({
    queryKey: ["positions"],
    queryFn: () => getPositions(),
    refetchInterval: 10_000,
    enabled: isLoggedIn,
  });

  const { data: accounts = [] } = useQuery({
    queryKey: ["accounts"],
    queryFn: () => getAccounts(),
    refetchInterval: 10_000,
    enabled: isLoggedIn,
  });

  const market = selectedMarket ?? markets[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-56 border-r border-border bg-surface-elevated flex flex-col shrink-0">
          <MarketsList
            markets={markets}
            selected={market}
            onSelect={setSelectedMarket}
          />
          {isLoggedIn && (
            <>
              <div className="border-t border-border mt-auto">
                <div className="px-3 py-2 border-b border-border text-muted text-xs uppercase tracking-wider">
                  Balance
                </div>
                <Balances accounts={accounts} />
              </div>
              <ConnectExchange connected={connectedExchanges} />
            </>
          )}
        </aside>
        <main className="flex-1 overflow-auto p-4 flex flex-col lg:flex-row gap-4">
          {marketsLoading ? (
            <div className="flex-1 flex items-center justify-center text-muted">
              Loading markets…
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 min-w-0 lg:max-w-md">
                {market && (
                  <div className="shrink-0">
                    <h2 className="text-xl font-semibold mb-1">
                      {market.baseSymbol}-PERP
                    </h2>
                    <p className="text-muted text-sm">
                      {Number(market.price).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{" "}
                      · {market.exchange}
                    </p>
                  </div>
                )}
                {market && isLoggedIn && (
                  <OrderForm
                    market={market}
                    connectedExchanges={connectedExchanges}
                  />
                )}
                {!isLoggedIn && (
                  <div className="p-4 rounded-lg border border-border bg-surface-elevated text-muted text-sm">
                    Connect wallet and sign in to place orders.
                  </div>
                )}
              </div>
              {isLoggedIn && (
                <div className="flex-1 min-w-0 border border-border rounded-lg bg-surface-elevated flex flex-col">
                  <div className="flex border-b border-border">
                    <button
                      type="button"
                      onClick={() => setTab("positions")}
                      className={`px-4 py-3 text-sm font-medium ${
                        tab === "positions"
                          ? "border-b-2 border-green text-green -mb-px"
                          : "text-muted hover:text-zinc-300"
                      }`}
                    >
                      Positions
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("orders")}
                      className={`px-4 py-3 text-sm font-medium ${
                        tab === "orders"
                          ? "border-b-2 border-green text-green -mb-px"
                          : "text-muted hover:text-zinc-300"
                      }`}
                    >
                      Open Orders
                    </button>
                  </div>
                  <div className="flex-1 overflow-auto">
                    {tab === "positions" && (
                      <PositionsTable positions={positions} />
                    )}
                    {tab === "orders" && (
                      <OpenOrdersTable orders={openOrders} />
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
