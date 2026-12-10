import { tunnelAppelGarde, type TunnelAppel } from "@/lib/tunnel-appel";
import { useEffect, useState } from "react";

/** Le tunnel de la réservation, lu une fois la page dans le navigateur. */
export function useTunnelAppel() {
  const [tunnel, setTunnel] = useState<TunnelAppel | null>(null);
  useEffect(() => setTunnel(tunnelAppelGarde()), []);
  return tunnel;
}
