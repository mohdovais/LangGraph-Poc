import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import type { OAuthClientProvider } from "@modelcontextprotocol/sdk/client/auth.js";

function getMcpToolsAsync(url: string, authProvider: OAuthClientProvider) {
    const mcpClient = new MultiServerMCPClient({
        mcpServers: {
            weather: {
                url,
                transport: "sse",
                authProvider,
            },
        },
    });

    return mcpClient.getTools();
}

export { getMcpToolsAsync };
