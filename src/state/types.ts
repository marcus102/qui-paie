export type Lang = "fr" | "en";
export type Role = "host" | "guest";
export type Feature = "payer" | "first";

export type DiscoveredPeer = {
  peerId: string;
  name: string;
};

export type Participant = {
  id: string;
  name: string;
  source: "nearby" | "manual";
  peerId?: string;
};

export type LastResult = {
  feature: Feature;
  winnerId: string;
  winnerName: string;
  atISO: string;
};

export type AppState = {
  lang: Lang;

  myName: string;

  role: Role | null;
  feature: Feature;
  fairMode: boolean;

  sessionId: string | null;

  discoveredPeers: DiscoveredPeer[];
  participants: Participant[];

  lastWinnerByFeature: Partial<Record<Feature, string>>;
  lastResult: LastResult | null;
};

