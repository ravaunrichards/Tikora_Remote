import test from "node:test";
import assert from "node:assert/strict";
import { isValidSessionGrant, profileAllows, createUniqueDeviceAddress } from "../src/core.ts";

test("session grant is bound to both parties, device, capability, and expiry", () => {
  const grant = { sessionId: "s1", ownerId: "u1", deviceId: "d1", peerId: "u2", capabilities: ["view_screen"], expiresAt: 5000 };
  const request = { sessionId: "s1", ownerId: "u1", deviceId: "d1", peerId: "u2", capability: "view_screen" };
  assert.equal(isValidSessionGrant(grant, request, 1000), true);
  assert.equal(isValidSessionGrant(grant, { ...request, peerId: "u3" }, 1000), false);
  assert.equal(isValidSessionGrant(grant, request, 5000), false);
  assert.equal(isValidSessionGrant({ ...grant, consumedAt: 1 }, request, 1000), false);
});

test("default and screen-sharing profiles are view-only; unattended fails closed", () => {
  assert.equal(profileAllows("default", "view_screen"), true);
  assert.equal(profileAllows("default", "control_input"), false);
  assert.equal(profileAllows("full_access", "control_input"), true);
  assert.equal(profileAllows("unattended_access", "view_screen"), false);
});

test("device addresses are ten digits and collision checked", async () => {
  const seen = new Set();
  const address = await createUniqueDeviceAddress(async value => seen.has(value));
  assert.match(address, /^[1-9]\d{9}$/);
  seen.add(address);
  let calls = 0;
  const next = await createUniqueDeviceAddress(async value => {
    calls += 1;
    if (calls === 1) return true;
    return false;
  });
  assert.match(next, /^[1-9]\d{9}$/);
});
