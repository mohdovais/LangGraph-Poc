import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { agent } from "./agents/react/agent.js";
import { getSystemPrompt } from "./agents/react/prompts.js";
import { v7 as uuid7 } from "uuid";

const thread_id = uuid7();

const state_1 = await agent.invoke(
    {
        messages: [
            new SystemMessage(
                getSystemPrompt({ system_time: new Date().toISOString() }),
            ),
            new HumanMessage("what is the current weather in brentford?"),
        ],
    },
    { configurable: { thread_id } },
);

console.log(
    state_1.messages[state_1.messages.length - 1]?.content,
);

const state_2 = await agent.invoke(
    { messages: [new HumanMessage("what about manchester")] },
    { configurable: { thread_id } },
);

console.log(
    state_2.messages[state_2.messages.length - 1]?.content,
);
