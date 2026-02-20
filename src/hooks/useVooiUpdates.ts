"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getUpdatesToken, getUpdatesStreamUrl } from "@/lib/vooi/api";
import { hasSessionToken } from "@/lib/vooi/client";

export function useVooiUpdates() {
  const qc = useQueryClient();
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!hasSessionToken()) return;

    let mounted = true;

    const connect = async () => {
      try {
        const { token } = await getUpdatesToken();
        if (!mounted) return;
        const url = getUpdatesStreamUrl(token);
        const es = new EventSource(url);
        eventSourceRef.current = es;

        es.addEventListener("order", () => {
          qc.invalidateQueries({ queryKey: ["openOrders"] });
        });
        es.addEventListener("position", () => {
          qc.invalidateQueries({ queryKey: ["positions"] });
        });
        es.addEventListener("account", () => {
          qc.invalidateQueries({ queryKey: ["accounts"] });
        });
        es.onerror = () => {
          es.close();
          eventSourceRef.current = null;
          setTimeout(connect, 5000);
        };
      } catch {
        if (mounted) setTimeout(connect, 5000);
      }
    };

    connect();
    return () => {
      mounted = false;
      eventSourceRef.current?.close();
      eventSourceRef.current = null;
    };
  }, [qc]);
}
