# Architecture

## Components

1. TIKORA client module: device list, invitations, consent screens, session controls, and connection status.
2. Identity and enrollment API: issues a random ten-digit routing address using a cryptographically secure server-side generator; uniqueness is enforced transactionally. The address is public and never an authentication factor.
3. Signaling service: authenticated WebSocket signaling, short-lived session offers, replay protection, rate limits, and authorization on every join or renegotiation.
4. Session authorization: owner-approved, expiring grants bound to device, peer, requested capability, and session ID.
5. Transport: WebRTC with DTLS-SRTP and authenticated signaling; TURN relay where direct connectivity fails. Evaluate QUIC only after security and compatibility review.
6. Desktop agents: signed, updateable native agents with explicit OS permission prompts and a visible active-session indicator.
7. Device manager: enrollment status, last-seen, platform capability, revocation, favorites, recent sessions, and audit history.
8. Audit service: append-only session and administrative events with retention controls.

## Session lifecycle

requested -> owner approval -> authorized -> negotiating -> connected -> ended or revoked

Every transition is server-authorized. Expired, revoked, or replayed grants fail closed. Session keys are unique and ephemeral. Reconnection requires fresh authorization.

## Access profiles

- Default: owner approval; screen share only.
- Screen Sharing: view-only, no input channel.
- Full Access: explicit owner approval for keyboard/mouse or supported device input.
- Unattended Access: disabled until explicit enrollment, strong device authentication, scoped policy, visibility rules, and one-click revocation are implemented and tested.

## Platform limits

Desktop control depends on signed native agents and OS permissions. Android capabilities depend on OS version, accessibility/media-projection permissions, vendor restrictions, and user consent. iOS does not permit a general third-party app to silently control another device; supported sharing workflows must use Apple-approved APIs. Do not advertise unsupported capabilities.

## Infrastructure

Reuse approved TIKORA identity and existing infrastructure. No new Render service is assumed. TURN/relay capacity, bandwidth, region placement, abuse controls, and on-call requirements must be sized before production rollout.
