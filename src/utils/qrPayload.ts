const PREFIX = "QPL|";

export type HostPayload = { t: "host"; sid: string; host: string };
export type GuestPayload = { t: "guest"; sid: string; name: string };

export function encodePayload(payload: HostPayload | GuestPayload): string {
  return PREFIX + JSON.stringify(payload);
}

export function decodePayload(raw: string): HostPayload | GuestPayload | null {
  if (!raw?.startsWith(PREFIX)) return null;
  try {
    const json = raw.slice(PREFIX.length);
    const obj = JSON.parse(json);
    if (obj?.t === "host" && typeof obj.sid === "string" && typeof obj.host === "string") return obj;
    if (obj?.t === "guest" && typeof obj.sid === "string" && typeof obj.name === "string") return obj;
    return null;
  } catch {
    return null;
  }
}
