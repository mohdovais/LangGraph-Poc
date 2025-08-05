import { HumanMessage } from "@langchain/core/messages";
import { workflow } from "./workflows/workflow-1.js";
import { MemorySaver } from "@langchain/langgraph";
import { v7 } from "uuid";

const app = workflow.compile({
    checkpointer: new MemorySaver(),
});

const config = {
    configurable: {
        threadId: v7(),
    },
};

const state_1 = await app.invoke({
    messages: [new HumanMessage("what is the weather in sf")],
}, config);

console.log(state_1.messages[state_1.messages.length - 1]?.content);

const state_2 = await app.invoke({
    messages: [...state_1.messages, new HumanMessage("what about ny")],
}, config);

console.log(state_2.messages[state_2.messages.length - 1]?.content);
