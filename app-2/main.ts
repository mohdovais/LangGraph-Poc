import { HumanMessage } from "@langchain/core/messages";
import { workflow } from "./workflow.js";

const graph = workflow.compile();

const streamResults = await graph.stream(
    {
        messages: [
            new HumanMessage({
                content:
                    "Generate a bar chart of the US gdp over the past 3 years.",
            }),
        ],
    },
    { recursionLimit: 15 },
);

const prettifyOutput = (output: Record<string, any>) => {
    const keys = Object.keys(output);

    if (keys[0] == null) {
        return;
    }

    const firstItem = output[keys[0]];

    if ("messages" in firstItem && Array.isArray(firstItem.messages)) {
        const lastMessage = firstItem.messages[firstItem.messages.length - 1];
        console.dir({
            type: lastMessage._getType(),
            content: lastMessage.content,
            tool_calls: lastMessage.tool_calls,
        }, { depth: null });
    }

    if ("sender" in firstItem) {
        console.log({
            sender: firstItem.sender,
        });
    }
};

for await (const output of streamResults) {
    if (!Object.hasOwn(output, "__end__")) {
        prettifyOutput(output);
        console.log("\n\n");
    }
}
