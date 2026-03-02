import {
  startAdvertise,
  stopAdvertise,
  startDiscovery,
  stopDiscovery,
  onPeerFound,
  onPeerLost,
  type Strategy,
} from "expo-nearby-connections";

export const SERVICE_STRATEGY: Strategy = 2; // P2P_STAR (per library enum in README)
export const DEVICE_NAME_PREFIX = "QPL";

export type PeerFoundCb = (peer: { peerId: string; name: string }) => void;
export type PeerLostCb = (peer: { peerId: string }) => void;

export async function startAdvertising(displayName: string): Promise<string> {
  // Returns local peerId
  return await startAdvertise(
    `${DEVICE_NAME_PREFIX}:${displayName}`,
    SERVICE_STRATEGY,
  );
}

export async function stopAdvertising(): Promise<void> {
  await stopAdvertise();
}

export async function startDiscovering(displayName: string): Promise<string> {
  return await startDiscovery(
    `${DEVICE_NAME_PREFIX}:${displayName}`,
    SERVICE_STRATEGY,
  );
}

export async function stopDiscovering(): Promise<void> {
  await stopDiscovery();
}

export function subscribePeers(
  onFound: PeerFoundCb,
  onLost: PeerLostCb,
): () => void {
  const unsubFound = onPeerFound(({ peerId, name }) =>
    onFound({ peerId, name }),
  );
  const unsubLost = onPeerLost(({ peerId }) => onLost({ peerId }));

  return () => {
    unsubFound?.();
    unsubLost?.();
  };
}

export function normalizePeerName(raw: string): string {
  // Expected format: "QPL:Name"
  const idx = raw.indexOf(":");
  if (idx === -1) return raw;
  return raw.slice(idx + 1).trim() || raw;
}
