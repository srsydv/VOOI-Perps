import type {
  Account,
  CreateOrderBody,
  Exchange,
  Market,
  Order,
  Position,
  SignInResult,
} from "./types";
import { vooiFetch, setSessionToken } from "./client";

const PASSWORD = process.env.NEXT_PUBLIC_VOOI_BETA_PASSWORD ?? "";

export function getSignInMessage(address: string): string {
  const timestamp = Math.floor(Date.now() / 1000);
  return `Login to VOOI Unified Pro Perps\nAddress: ${address}\nTimestamp: ${timestamp}`;
}

export async function signIn(
  address: string,
  signature: `0x${string}`,
  timestamp: number
): Promise<SignInResult> {
  const result = await vooiFetch<SignInResult>("/user/sign-in", {
    method: "POST",
    body: JSON.stringify({
      address,
      signature,
      password: PASSWORD,
      timestamp,
    }),
  });
  setSessionToken(result.session.id);
  return result;
}

export async function getMarkets(exchanges?: Exchange[]): Promise<Market[]> {
  const q = exchanges?.length
    ? "?exchanges=" + exchanges.join("&exchanges=")
    : "";
  return vooiFetch<Market[]>(`/exchange/markets${q}`);
}

export async function getOpenOrders(exchanges?: Exchange[]): Promise<Order[]> {
  const q = exchanges?.length
    ? "?exchanges=" + exchanges.join("&exchanges=")
    : "";
  return vooiFetch<Order[]>(`/exchange/open-orders${q}`);
}

export async function getPositions(exchanges?: Exchange[]): Promise<Position[]> {
  const q = exchanges?.length
    ? "?exchanges=" + exchanges.join("&exchanges=")
    : "";
  return vooiFetch<Position[]>(`/exchange/positions${q}`);
}

export async function getAccounts(exchanges?: Exchange[]): Promise<Account[]> {
  const q = exchanges?.length
    ? "?exchanges=" + exchanges.join("&exchanges=")
    : "";
  return vooiFetch<Account[]>(`/exchange/accounts${q}`);
}

export async function createOrder(body: CreateOrderBody): Promise<void> {
  await vooiFetch("/exchange/orders", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function cancelOrder(
  exchange: Exchange,
  symbol: string,
  orderId: string
): Promise<void> {
  await vooiFetch("/exchange/orders", {
    method: "DELETE",
    body: JSON.stringify({ exchange, symbol, orderId }),
  });
}

export async function setLeverage(
  exchange: Exchange,
  marketId: string,
  leverage: number
): Promise<void> {
  await vooiFetch("/exchange/leverage", {
    method: "POST",
    body: JSON.stringify({ exchange, marketId, leverage }),
  });
}

export async function getUpdatesToken(): Promise<{ token: string }> {
  return vooiFetch<{ token: string }>("/exchange/updates-token", {
    method: "POST",
  });
}

export function getUpdatesStreamUrl(token: string, exchanges?: Exchange[]): string {
  const base = process.env.NEXT_PUBLIC_VOOI_API_URL ?? "https://perps-api.vooi.io";
  const q = new URLSearchParams({ token });
  if (exchanges?.length) exchanges.forEach((e) => q.append("exchanges", e));
  return `${base}/exchange/updates?${q.toString()}`;
}

export async function connectHyperliquid(
  apiWalletPrivateKey: string,
  userAddress: string
): Promise<void> {
  await vooiFetch("/user-exchange/hyperliquid", {
    method: "POST",
    body: JSON.stringify({ apiWalletPrivateKey, userAddress }),
  });
}

export async function getConnectedExchanges(): Promise<{ exchange: Exchange }[]> {
  return vooiFetch("/user-exchange");
}
