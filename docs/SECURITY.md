# Secure development rules

This is an initial security specification, **not a claim that a website has been audited**.

## Phase 1 safe-by-default behavior
- Pricing and contact forms may be visible but do not submit to a real destination until a secure backend is designed, implemented and approved.
- Never present a fake success state for unsent inquiries.
- Vite client environment variables and bundled JS are public. Keep secrets out of any `VITE_*` or browser code.
- No arbitrary evaluation (`eval`, `new Function`), no executable hotspot config, no `dangerouslySetInnerHTML` with untrusted content.
- Restrict hotspot dispatch to typed allowlisted actions; validate internal route paths and external URLs (e.g., prohibit `javascript:` URLs).
- Don't invent or silently transmit personal information, CV content, client messages or analytics.
- Use dependency versions known to work together, lockfile and review update risks.
- Handle failed GLB loads and unsupported WebGL gracefully.

## Later quote backend checklist
- Threat model: spam, stored/reflected XSS, CSRF depending on auth/cookie context, abusive submissions, mail/header injection and PII leakage.
- Server-side schema validation (not front-end alone), rate limits, bot/spam protection and content length limits.
- Appropriate data retention and clear privacy notice before collecting personal data.
- Only server-side credentials; least privilege for mail/contact integrations.
- Security headers/CSP and error handling appropriate to deployment.
- Explicit tests for invalid payloads, oversized content, repeated submissions and HTML-like inputs.

## Other risks
- Linking to GitHub: show verified link targets, safe protocols and `rel="noopener noreferrer"` when opening new tabs.
- Assets: track third-party licenses and avoid externally hosted scripts/textures without clear need.
- Model loading: validate paths and treat external glTF metadata as untrusted input.
- Change reviews should distinguish 'appears correct' from independently verified behavior.
