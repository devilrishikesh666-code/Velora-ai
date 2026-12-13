# Security Policy

Velora is designed so that secrets never reach the browser or the repository:
provider API keys, the owner token, and the TOTP secret live only in private
environment variables, the owner dashboard requires two-step login, and API
routes are rate-limited with security headers on responses.

For the full picture — owner login, key protection, rate limits, and headers —
see [docs/SECURITY.md](docs/SECURITY.md).

## Reporting a vulnerability

Please do not open a public issue with exploit details, and never post real
keys, tokens, or TOTP secrets anywhere.

Instead, contact the maintainer privately through the repository owner's
GitHub profile with:

- a description of the issue,
- steps to reproduce (with all secrets removed), and
- the potential impact.

You will get an acknowledgement as soon as reasonably possible. Please allow
time for a fix before any public disclosure.

## Supported versions

The latest release on `main` is supported with security fixes.

---

Made by Rishikesh
