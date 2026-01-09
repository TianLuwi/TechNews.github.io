# Enable Claude Haiku 4.5 for All Clients

Repository flag `config/claude_haiku.json` is set to enable Claude Haiku 4.5 for all clients.

Important: This file only records the repository-level intent. To actually enable model access for clients you must perform provider-side steps and ensure secure handling of credentials.

Minimal admin checklist

- Provider enablement: Enable "Claude Haiku 4.5" in your model provider console or contact your provider account manager.
- Secrets: Add any API keys or service credentials as encrypted secrets (do NOT commit them). For GitHub, use repository Secrets.
- Server flags: If your backend enforces feature flags, set the equivalent server-side flag to allow client access.
- Billing: Verify billing/quotas with the provider to avoid interruptions.
- Verification: Run an integration test that calls the model with a short prompt and confirm responses.

Security notes

- Never commit API keys or private credentials. Use environment variables or secrets store.
- Keep `config/claude_haiku.json` as a public indicator only; do not place secret material in it.

Example quick verification (pseudo):

1. Ensure secret `PROVIDER_API_KEY` is set in your deployment environment.
2. From your server, call the provider API with model `claude-haiku-4.5` and assert a 200 response.

If you want, I can add a sample integration script or a GitHub Actions workflow to automate verification — tell me which provider or CI you use.
