import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const widgetHtml = readFileSync(new URL("./public/tiktok-widget.html", import.meta.url), "utf8");
const RESOURCE_URI = "ui://widget/tiktok-player.html";

function extractVideoId(rawUrl: string): string {
  let url: URL;
  try {
    url = new URL(rawUrl.trim());
  } catch {
    throw new Error("Pega un enlace válido de TikTok.");
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (host !== "tiktok.com" && host !== "m.tiktok.com" && !host.endsWith(".tiktok.com")) {
    throw new Error("El enlace debe pertenecer a TikTok.");
  }

  const match = url.pathname.match(/\/video\/(\d+)/);
  if (!match) {
    throw new Error("No se encontró el ID. Usa el enlace completo de un video público.");
  }
  return match[1];
}

function createTikTokServer() {
  const server = new McpServer({ name: "tiktok-viewer", version: "1.1.0" });

  registerAppResource(server, "tiktok-player", RESOURCE_URI, {}, async () => ({
    contents: [{ uri: RESOURCE_URI, mimeType: RESOURCE_MIME_TYPE, text: widgetHtml }],
  }));

  registerAppTool(
    server,
    "open_tiktok_video",
    {
      title: "Abrir video de TikTok",
      description: "Muestra dentro de ChatGPT el reproductor oficial de un video público de TikTok. Requiere un enlace completo con /video/ID.",
      inputSchema: { url: z.string().url() },
      outputSchema: {
        videoId: z.string(),
        videoUrl: z.string(),
      },
      _meta: {
        ui: { resourceUri: RESOURCE_URI },
        "openai/toolInvocation/invoking": "Abriendo video de TikTok",
        "openai/toolInvocation/invoked": "Video de TikTok listo",
      },
    },
    async ({ url }) => {
      const videoId = extractVideoId(url);
      return {
        content: [{ type: "text", text: "Video público de TikTok listo para mostrarse en el reproductor integrado." }],
        structuredContent: {
          videoId,
          videoUrl: `https://www.tiktok.com/@_/video/${videoId}`,
        },
      };
    }
  );

  return server;
}

const port = Number(process.env.PORT ?? 8787);
const mcpPath = "/mcp";

const httpServer = createServer(async (req, res) => {
  if (!req.url) {
    res.writeHead(400).end("Missing URL");
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host ?? "localhost"}`);

  if (req.method === "OPTIONS" && url.pathname === mcpPath) {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "content-type, mcp-session-id, mcp-protocol-version",
      "Access-Control-Expose-Headers": "Mcp-Session-Id",
    }).end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" }).end("TikTok Viewer MCP server is running.");
    return;
  }

  if (url.pathname === mcpPath && req.method && ["POST", "GET", "DELETE"].includes(req.method)) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");

    const server = createTikTokServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });

    res.on("close", () => {
      void transport.close();
      void server.close();
    });

    try {
      await server.connect(transport);
      await transport.handleRequest(req, res);
    } catch (error) {
      console.error("MCP request failed:", error);
      if (!res.headersSent) res.writeHead(500).end("Internal server error");
    }
    return;
  }

  res.writeHead(404).end("Not Found");
});

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`TikTok Viewer MCP listening on port ${port}`);
});
