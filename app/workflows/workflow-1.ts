import { BaseMessage } from "@langchain/core/messages";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import {
    END,
    MessagesAnnotation,
    START,
    StateGraph,
} from "@langchain/langgraph";
import { ChatOllama } from "@langchain/ollama";
import { getWeatherTool } from "../tools/weather.js";

const tools = [getWeatherTool];
const toolNodeForGraph = new ToolNode(tools);

const modelWithTools = new ChatOllama({
    model: "qwen3:4b",
    temperature: 0,
}).bindTools(tools);

function shouldContinue(state: typeof MessagesAnnotation.State) {
    const messages = state.messages;
    const lastMessage = messages[messages.length - 1];
    const hasToolCalls = lastMessage != null &&
        "tool_calls" in lastMessage &&
        Array.isArray(lastMessage.tool_calls) &&
        lastMessage.tool_calls.length > 0;

    return hasToolCalls ? "tools" : END;
}

async function callModel(state: typeof MessagesAnnotation.State) {
    const response = await modelWithTools.invoke(state.messages);
    return { messages: [response] };
}

const workflow = new StateGraph(MessagesAnnotation)
    .addNode("agent", callModel)
    .addNode("tools", toolNodeForGraph)
    .addEdge(START, "agent")
    .addEdge("tools", "agent")
    .addConditionalEdges("agent", shouldContinue);

export { workflow };
