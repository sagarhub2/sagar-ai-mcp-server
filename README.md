# SAGAR AI MCP Server

Cloudflare Worker hosting a stateless MCP server with Streamable HTTP.

## Endpoint

After deployment, connect your MCP client to:

`https://<worker-name>.<your-subdomain>.workers.dev/mcp`

## Tools

- `hello` — connection test
- `get_current_time` — current UTC time
- `text_counter` — count characters, words, and lines

## Deploy

Connect this GitHub repository to Cloudflare Workers Builds, with build command `npm ci` and deploy command `npx wrangler deploy`.

Alternatively, use the GitHub Actions workflow after adding `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as repository Actions secrets. Never put tokens in source files.

Open the Worker root URL for its health response. The MCP client must use `/mcp`; opening `/mcp` directly in a browser is not a valid protocol test.
