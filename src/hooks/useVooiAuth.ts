"use client";

import { useCallback, useState } from "react";
import { useAccount, useSignMessage } from "wagmi";
import { signIn, getSignInMessage } from "@/lib/vooi/api";
import { clearSessionToken } from "@/lib/vooi/client";

export function useVooiAuth() {
  const { address, isConnected } = useAccount();
  const { signMessageAsync, isPending: isSigning } = useSignMessage();
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async () => {
    if (!address) return;
    setError(null);
    try {
      const timestamp = Math.floor(Date.now() / 1000);
      const message = getSignInMessage(address);
      const signature = await signMessageAsync({ message });
      await signIn(address, signature as `0x${string}`, timestamp);
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign-in failed");
      return false;
    }
  }, [address, signMessageAsync]);

  const logout = useCallback(() => {
    clearSessionToken();
  }, []);

  return { login, logout, isSigning, error, address, isConnected };
}
