import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const WORKER_URL = "https://old-cell-2153.sagaryadav505742.workers.dev";
const MCP_URL = `${WORKER_URL}/mcp`;

function createServer() {
  const server = new McpServer({
    name: "SAGAR AI MCP Server",
    version: "1.0.2"
  });

  server.registerTool("hello", {
    description: "Test the SAGAR AI MCP connection",
    inputSchema: { name: z.string().optional().describe("Your name") }
  }, async ({ name }) => ({
    content: [{ type: "text", text: `Hello ${name ?? "there"}! SAGAR AI MCP is connected and working.` }]
  }));

  server.registerTool("get_current_time", {
    description: "Get the current UTC date and time"
  }, async () => ({
    content: [{ type: "text", text: new Date().toISOString() }]
  }));

  server.registerTool("text_counter", {
    description: "Count characters, words, and lines in supplied text",
    inputSchema: { text: z.string().describe("Text to analyze") }
  }, async ({ text }) => ({
    content: [{
      type: "text",
      text: JSON.stringify({
        characters: text.length,
        words: text.trim() ? text.trim().split(/\\s+/).length : 0,
        lines: text.length ? text.split(/\\r?\\n/).length : 0
      }, null, 2)
    }]
  }));

  return server;
}

const mcpHandler = createMcpHandler(createServer);

const dashboard = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#090d18"><title>SAGAR AI MCP — Control Center</title>
<style>
:root{color-scheme:dark;--bg:#090d18;--panel:#111827;--line:#263248;--muted:#94a3b8;--text:#f8fafc;--cyan:#67e8f9;--blue:#818cf8;--green:#4ade80}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -20%,#23345b 0,transparent 55%),var(--bg);color:var(--text);font:15px/1.6 Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif}
.wrap{width:min(1050px,92%);margin:auto;padding:28px 0 56px}.top{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:54px}.brand{display:flex;align-items:center;gap:12px;font-weight:800;letter-spacing:.3px}.logo{width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,#22d3ee,#6366f1);display:grid;place-items:center;color:#07111f;font-size:22px}.pill{border:1px solid #28533e;background:#10271e;color:#86efac;padding:6px 12px;border-radius:999px;font-size:12px}
.hero{text-align:center;max-width:760px;margin:0 auto 38px}.eyebrow{color:var(--cyan);font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase}.hero h1{font-size:clamp(36px,7vw,64px);line-height:1.08;letter-spacing:-2px;margin:12px 0}.grad{background:linear-gradient(90deg,#67e8f9,#a5b4fc);-webkit-background-clip:text;background-clip:text;color:transparent}.hero p{color:var(--muted);font-size:17px;margin:14px auto 0}
.grid{display:grid;grid-template-columns:1.2fr .8fr;gap:18px}.card{background:linear-gradient(145deg,#151f31,#0e1523);border:1px solid var(--line);border-radius:20px;padding:24px;box-shadow:0 16px 50px #0002}.card h2{font-size:18px;margin:0 0 5px}.sub{color:var(--muted);font-size:13px;margin:0 0 18px}.endpoint{display:flex;gap:10px;align-items:center;background:#080e19;border:1px solid #34445e;border-radius:12px;padding:12px;margin:12px 0 14px}.endpoint code{overflow-wrap:anywhere;color:#a5f3fc;font-size:13px;flex:1}.btn{border:0;border-radius:10px;padding:10px 15px;font-weight:750;cursor:pointer;background:linear-gradient(100deg,#67e8f9,#818cf8);color:#08111f}.btn.secondary{background:#202d43;color:#e2e8f0;border:1px solid #35445d}.actions{display:flex;gap:10px;flex-wrap:wrap}.hint{font-size:12px;color:var(--muted);margin-top:12px}.tools{display:grid;gap:10px}.tool{display:flex;gap:12px;align-items:flex-start;padding:13px;border:1px solid #27364d;border-radius:13px;background:#0b1321}.ico{width:34px;height:34px;border-radius:10px;background:#1c3150;display:grid;place-items:center;color:var(--cyan);flex:none}.tool b{display:block;font-size:14px}.tool small{color:var(--muted)}.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:18px}.step{border:1px solid var(--line);background:#101827;border-radius:14px;padding:16px}.num{color:var(--cyan);font-size:12px;font-weight:800}.step b{display:block;margin:5px 0}.step p{margin:0;color:var(--muted);font-size:13px}.footer{text-align:center;color:#718096;font-size:12px;margin-top:32px}.toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#dcfce7;color:#14532d;padding:10px 16px;border-radius:999px;font-weight:700;opacity:0;pointer-events:none;transition:.2s}.toast.show{opacity:1}
@media(max-width:720px){.top{margin-bottom:38px}.grid{grid-template-columns:1fr}.steps{grid-template-columns:1fr}.card{padding:19px}.hero p{font-size:15px}.endpoint{align-items:flex-start;flex-direction:column}.endpoint .btn{width:100%}}
</style></head>
<body><main class="wrap">
<header class="top"><div class="brand"><div class="logo">✦</div><span>SAGAR AI <span class="grad">MCP</span></span></div><span class="pill">● Control Center</span></header>
<section class="hero"><div class="eyebrow">Model Context Protocol</div><h1>Your AI tools.<br><span class="grad">One connection.</span></h1><p>Welcome to SAGAR AI MCP. Connect this server to a compatible AI assistant and use its tools directly in your conversations.</p></section>
<section class="grid">
<div class="card"><h2>Connect your assistant</h2><p class="sub">Use this Streamable HTTP MCP endpoint in your client.</p><div class="endpoint"><code id="url">${MCP_URL}</code><button class="btn" onclick="copyText('url')">Copy URL</button></div><div class="actions"><button class="btn" onclick="copyText('url')">Copy MCP address</button><button class="btn secondary" onclick="window.open('https://claude.ai/settings/connectors','_blank')">Open Claude settings ↗</button></div><p class="hint">Keep this URL private if you later add authentication. Never share API tokens or secrets in chat.</p></div>
<div class="card"><h2>Available MCP tools</h2><p class="sub">These tools are provided by this server.</p><div class="tools">
<div class="tool"><div class="ico">✳</div><div><b>hello</b><small>Test the connection and receive a greeting.</small></div></div>
<div class="tool"><div class="ico">◷</div><div><b>get_current_time</b><small>Get the current UTC date and time.</small></div></div>
<div class="tool"><div class="ico">#</div><div><b>text_counter</b><small>Count characters, words, and lines in text.</small></div></div>
</div></div></section>
<section class="card" style="margin-top:18px"><h2>Connect to Claude</h2><p class="sub">After the server is deployed and reachable, follow these steps in Claude.</p><div class="steps">
<div class="step"><span class="num">STEP 01</span><b>Open Connectors</b><p>Go to Claude Settings → Connectors.</p></div>
<div class="step"><span class="num">STEP 02</span><b>Add custom connector</b><p>Choose the option to add a custom remote MCP server.</p></div>
<div class="step"><span class="num">STEP 03</span><b>Paste the URL</b><p>Paste the MCP address shown above and save.</p></div>
</div></section>
<div class="footer">SAGAR AI MCP · Hosted on Cloudflare Workers · Endpoint: /mcp</div></main><div class="toast" id="toast">Copied to clipboard ✓</div>
<script>
function copyText(id){const value=document.getElementById(id).textContent.trim();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(showToast).catch(()=>fallback(value))}else fallback(value)}
function fallback(value){const el=document.createElement('textarea');el.value=value;document.body.appendChild(el);el.select();try{document.execCommand('copy');showToast()}catch(e){alert(value)}el.remove()}
function showToast(){const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
</script></body></html>`;

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/dashboard") {
      return new Response(dashboard, {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" }
      });
    }
    if (url.pathname === "/health") {
      return Response.json({ name: "SAGAR AI MCP Server", status: "online", endpoint: MCP_URL, tools: ["hello", "get_current_time", "text_counter"] });
    }
    if (url.pathname !== "/mcp") return new Response("Not found", { status: 404 });
    return mcpHandler(request, env, ctx);
  }
} satisfies ExportedHandler;
