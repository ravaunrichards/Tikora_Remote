import { randomInt } from "node:crypto";

export type AccessProfile = "default" | "screen_sharing" | "full_access" | "unattended_access";
export type SessionCapability = "view_screen" | "control_input" | "file_transfer" | "clipboard" | "audio" | "recording";

export interface SessionGrant {
  sessionId: string;
  ownerId: string;
  deviceId: string;
  peerId: string;
  capabilities: SessionCapability[];
  expiresAt: number;
  consumedAt?: number;
  revokedAt?: number;
}

export function isValidSessionGrant(
  grant: SessionGrant,
  request: { sessionId: string; ownerId: string; deviceId: string; peerId: string; capability: SessionCapability },
  now = Date.now()
): boolean {
  return grant.sessionId === request.sessionId
    && grant.ownerId === request.ownerId
    && grant.deviceId === request.deviceId
    && grant.peerId === request.peerId
    && grant.capabilities.includes(request.capability)
    && grant.expiresAt > now
    && grant.consumedAt === undefined
    && grant.revokedAt === undefined;
}

export function profileAllows(profile: AccessProfile, capability: SessionCapability): boolean {
  if (profile === "default" || profile === "screen_sharing") return capability === "view_screen";
  if (profile === "full_access") return true;
  return false; // unattended access remains fail-closed until separately implemented and reviewed
}

export async function createUniqueDeviceAddress(
  exists: (address: string) => Promise<boolean>,
  attempts = 20
): Promise<string> {
  for (let i = 0; i < attempts; i += 1) {
    const address = String(randomInt(0, 1_000_000_000)).padStart(9, "0").padStart(10, "0");
    if (!(await exists(address))) return address;
  }
  throw new Error("Could not allocate a unique device address; retry later");
}
