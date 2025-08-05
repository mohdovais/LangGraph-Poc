import {
    ChatPromptTemplate,
    MessagesPlaceholder,
} from "@langchain/core/prompts";
import { StructuredTool } from "@langchain/core/tools";
import { Runnable } from "@langchain/core/runnables";
import { ChatOllama } from "@langchain/ollama";
import { BaseMessage } from "@langchain/core/messages";
import { Annotation } from "@langchain/langgraph";

// https://langchain-ai.github.io/langgraphjs/tutorials/multi_agent/multi_agent_collaboration/#define-edge-logic

// This defines the object that is passed between each node
// in the graph. We will create different nodes for each agent and tool
const agentState = Annotation.Root({
    messages: Annotation<BaseMessage[]>({
        reducer: (x, y) => x.concat(y),
    }),
    sender: Annotation<string>({
        reducer: (x, y) => y ?? x ?? "user",
        default: () => "user",
    }),
});

type AgentState = typeof agentState.State;

type CreateAgentConfig = {
    llm: ChatOllama;
    tools: StructuredTool[];
    systemMessage: string;
};

async function createAgent(config: CreateAgentConfig): Promise<Runnable> {
    const { llm, tools, systemMessage } = config;
    const toolNames = tools.map((tool) => tool.name).join(", ");

    let prompt = ChatPromptTemplate.fromMessages([
        [
            "system",
            "You are a helpful AI assistant, collaborating with other assistants." +
            " Use the provided tools to progress towards answering the question." +
            " If you are unable to fully answer, that's OK, another assistant with different tools " +
            " will help where you left off. Execute what you can to make progress." +
            " If you or any of the other assistants have the final answer or deliverable," +
            " prefix your response with FINAL ANSWER so the team knows to stop." +
            " You have access to the following tools: {tool_names}.\n{system_message}",
        ],
        new MessagesPlaceholder("messages"),
    ]);

    prompt = await prompt.partial({
        system_message: systemMessage,
        tool_names: toolNames,
    });

    return prompt.pipe(llm.bindTools(tools));
}

export { agentState, createAgent };
export type { AgentState };
