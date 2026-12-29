# TIKORA Remote

Independent remote-device access and management platform repository for TIKORA.

## Product scope

- Ten-digit device/user address as a public routing identifier, never as a credential.
- Explicit device enrollment and owner-approved connection invitations.
- Secure session negotiation, encrypted transport, revocable grants, and visible session indicators.
- Screen sharing first; input control and unattended access only where the OS agent supports them and the device owner has explicitly enabled them.
- Device inventory, favorites, recent sessions, access profiles, diagnostics, and audit history.
- Native agents for supported desktop operating systems; mobile capability is constrained by platform APIs and user consent.

## Repository status

This repository was empty when discovered. This initial commit establishes the product boundary, security requirements, and development contract. It is **not a working remote desktop service** and does not claim that device agents, signaling, relays, or production deployment are operational.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/SECURITY.md](docs/SECURITY.md), and [docs/INTEGRATION.md](docs/INTEGRATION.md).

## Local development

Requires Node.js 24 or later.

```sh
npm install
npm run typecheck
npm test
```

No remote-control session is enabled by this foundation. A production implementation must pass device-owner authorization, authenticated signaling, cryptographic key establishment, transport encryption, per-session permissions, visible consent UI, and revocation checks.

## Integration contract

The integrated TIKORA application remains the identity authority. Reuse its existing Supabase Auth session and profile identity. Do not introduce a second login, expose service-role credentials, or create a new Render service without an explicit architecture decision.
