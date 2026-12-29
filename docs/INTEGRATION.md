# TIKORA integration contract

- Reuse the canonical TIKORA Supabase Auth session and profile identity; no second login.
- Enroll devices explicitly and store only public device keys and required metadata server-side.
- Reuse approved infrastructure and existing deployment services. Do not create another Render service.
- Do not create or apply database migrations until production migration history is reconciled with repository history.
- Add the module to TIKORA navigation only behind a feature flag until enrollment, consent, signaling, transport, revocation, and audit checks pass.
- Preserve existing .gitmodules entries and use a reviewed repository reference for this module.
- No remote-control agent, relay, or production endpoint is enabled by this documentation baseline.
