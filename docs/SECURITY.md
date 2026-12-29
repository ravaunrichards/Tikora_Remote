# Security requirements

- Device address is an identifier only; authentication uses device-bound keys and authenticated TIKORA identity.
- Enrollment requires an authenticated owner and proof of possession of the enrolled device key.
- Each session requires a short-lived, single-use authorization grant bound to both peers, device, capabilities, and session.
- Use modern authenticated encryption in transport; never implement custom cryptography.
- Verify authorization on signaling, relay allocation, input-channel opening, file transfer, clipboard, recording, and every privileged operation.
- Show a persistent session indicator and provide immediate disconnect and permission revocation.
- Default to view-only; input, file transfer, clipboard, audio, recording, and unattended access are separate opt-in capabilities.
- Protect unattended access with device-bound credentials, owner-set policy, expiry, alerts, audit logs, and revocation.
- Never provide hidden administrator bypass, stealth mode, credential harvesting, or remote control without consent.
- Rate-limit address lookup and invitation endpoints; prevent enumeration, replay, session fixation, and unauthorized relay use.
- Sign agent updates and validate update channels. Keep logs free of secrets and private screen contents.
- Test authorization denial, expired/replayed grants, revoked devices, cross-account access, relay abuse, and lost-device recovery.
