import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "sagar-ai-mcp-server",
    version: "1.0.0"
  });

  server.registerTool(
    "hello",
    {
      description: "Test the SAGAR AI MCP connection",
      inputSchema: z.object({
        name: z.string().optional().describe("Your name")
      })
    },
    async ({ name }) => ({
      content: [{
        type: "text",
        text: `Hello ${name ?? "there"}! SAGAR AI MCP is connected and working.`
      }]
    })
  );

  server.registerTool(
    "get_current_time",
    { description: "Get the current UTC date and time" },
    async () => ({
      content: [{ type: "text", text: new Date().toISOString() }]
    })
  );

  server.registerTool(
    "text_counter",
    {
      description: "Count characters, words, and lines in supplied text",
      inputSchema: z.object({
        text: z.string().describe("Text to analyze")
      })
    },
    async ({ text }) => ({
      content: [{
        type: "text",
        text: JSON.stringify({
          characters: text.length,
          words: text.trim() ? text.trim().split(/\\s+/).length : 0,
          lines: text.length ? text.split(/\\r?\\n/).length : 0
        }, null, 2)
      }]
    })
  );

  return server;
}

const mcpHandler = createMcpHandler(createServer);

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response("SAGAR AI MCP Server is running. MCP endpoint: /mcp", {
        headers: { "content-type": "text/plain; charset=utf-8" }
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not found", { status: 404 });
    }

    return mcpHandler(request, env, ctx);
  }
} satisfies ExportedHandler;
