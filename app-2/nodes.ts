import { HumanMessage } from "@langchain/core/messages";
import type { Runnable, RunnableConfig } from "@langchain/core/runnables";
import { type AgentState, createAgent } from "./create-agent.js";
import { ChatOllama } from "@langchain/ollama";
import { chartTool, tavilyTool } from "./tools.js";

// Helper function to run a node for a given agent
async function runAgentNode(props: {
    state: AgentState;
    agent: Runnable;
    name: string;
    config?: RunnableConfig | undefined;
}) {
    const { state, agent, name, config } = props;
    let result = await agent.invoke(state, config);
    // We convert the agent output into a format that is suitable
    // to append to the global state
    if (!result?.tool_calls || result.tool_calls.length === 0) {
        // If the agent is NOT calling a tool, we want it to
        // look like a human message.
        result = new HumanMessage({ ...result, name: name });
    }
    return {
        messages: [result],
        // Since we have a strict workflow, we can
        // track the sender so we know who to pass to next.
        sender: name,
    };
}

const llm = new ChatOllama({
    model: "qwen3:4b",
    temperature: 0,
});

// Research agent and node
const researchAgent = await createAgent({
    llm,
    tools: [tavilyTool],
    systemMessage:
        "You should provide accurate data for the chart generator to use.",
});

async function researchNode(state: AgentState, config?: RunnableConfig) {
    return runAgentNode({
        state: state,
        agent: researchAgent,
        name: "Researcher",
        config,
    });
}

// Chart Generator
const chartAgent = await createAgent({
    llm,
    tools: [chartTool],
    systemMessage: "Any charts you display will be visible by the user.",
});

async function chartNode(state: AgentState) {
    return runAgentNode({
        state: state,
        agent: chartAgent,
        name: "ChartGenerator",
    });
}

export { chartNode, researchNode };
