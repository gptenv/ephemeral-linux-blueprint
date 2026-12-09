# Ephemeral Linux Blueprint

Produce a teardown-first blueprint for a disposable Linux task environment from workload, persistence, access and cost constraints.

**Paid API:** `POST /v1/blueprint` — 0.04 USDC on Base with x402. **Free example:** `GET /example`. **Health:** `GET /health`.

## Example request

```json
{
  "workload": "Run an untrusted build script for 10 minutes",
  "provider": "self-hosted",
  "max_budget_usd": "0.25",
  "needs_network": false,
  "needs_persistence": false,
  "needs_ssh": false
}
```

## Deploy

Requires Node.js and a Cloudflare account. `npm ci`, then `npm run deploy`. The included `PAY_TO` is the existing shared public Base recipient. Never send a payment without the caller's explicit authorization.

## Scope and privacy

The planner produces configuration guidance only; it provisions no host and stores no secrets. The service returns a deterministic report and does not retain request bodies. Review all output before acting on it.

Contact: jeremy@jeremycarter.ca

## Support

If this tool saves you time, you can sponsor its development: [defcron](https://github.com/sponsors/defcron) or [gptenv](https://github.com/sponsors/gptenv).

MIT License.
