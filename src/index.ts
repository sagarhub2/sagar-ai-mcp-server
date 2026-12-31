import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class SagarAIMCP extends McpAgent {
  server = new McpServer({
    name: "sagar-ai-mcp-server",
    version: "1.0.0"
  });

  async init() {
    this.server.tool(
      "hello",
      "Test the SAGAR AI MCP connection",
      { name: z.string().optional().describe("Your name") },
      async ({ name }) => ({
        content: [{ type: "text", text: `Hello ${name || "there"}! SAGAR AI MCP is connected and working.` }]
      })
    );

    this.server.tool(
      "get_current_time",
      "Get the current UTC date and time",
      {},
      async () => ({
        content: [{ type: "text", text: new Date().toISOString() }]
      })
    );

    this.server.tool(
      "text_counter",
      "Count characters, words, and lines in supplied text",
      { text: z.string().describe("Text to analyze") },
      async ({ text }) => ({
        content: [{ type: "text", text: JSON.stringify({
          characters: text.length,
          words: text.trim() ? text.trim().split(/\\s+/).length : 0,
          lines: text.length ? text.split(/\\r?\\n/).length : 0
        }, null, 2) }]
      })
    );
  }
}

export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return new Response("SAGAR AI MCP Server is running.", {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }
    return SagarAIMCP.serve("/mcp").fetch(request, env, ctx);
  }
};

interface Env extends Record<string, unknown> {
  SAGAR_AI_MCP: DurableObjectNamespace;
}
