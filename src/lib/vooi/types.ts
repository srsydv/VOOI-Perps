export type Exchange = "hyperliquid" | "lighter" | "aster";

export interface Market {
  id: string;
  exchange: Exchange;
  baseSymbol: string;
  quoteSymbol: string;
  price: string;
  priceDecimals: number;
  baseDecimals: number;
  quoteDecimals: number;
  maxLeverage: number;
  volume24h: number;
  open: boolean;
}

export interface SignInResult {
  user: { id: number; address: string };
  session: { id: string; expiresAt: string };
}

export interface Order {
  id: string;
  exchange: Exchange;
  baseSymbol: string;
  quoteSymbol: string;
  side: "buy" | "sell";
  size: string;
  type: "limit" | "market" | "stopLoss" | "takeProfit" | "liquidation";
  status: "created" | "executed" | "canceled" | "error";
  positionSide: "both" | "long" | "short";
  triggerPrice: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface Position {
  baseSymbol: string;
  quoteSymbol: string;
  exchange: Exchange;
  positionSide: "both" | "long" | "short";
  size: string;
  entryPrice: string;
  realizedPnl: string | null;
  updatedAt: string | null;
}

export interface Account {
  exchange: Exchange;
  availableBalance: string;
}

export interface CreateOrderBody {
  exchange: Exchange;
  symbol: string;
  side: "buy" | "sell";
  size: string;
  price?: string;
  reduceOnly?: boolean;
  trigger?: { type: "sl" | "tp"; price: string };
  takeProfit?: { triggerPrice: string; limitPrice?: string; size?: string };
  stopLoss?: { triggerPrice: string; limitPrice?: string; size?: string };
}

export interface ConnectHyperliquidBody {
  apiWalletPrivateKey: string;
  userAddress: string;
}
