import * as Crypto from "expo-crypto";

export function createSessionId(): string {
  // randomUUID is available in expo-crypto on modern SDKs
  // fallback to random bytes if needed
  // @ts-ignore
  if (typeof Crypto.randomUUID === "function") return Crypto.randomUUID();
  const bytes = Crypto.getRandomBytes(16);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
