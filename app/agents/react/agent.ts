import { ChatOllama } from "@langchain/ollama";
import { MemorySaver } from "@langchain/langgraph";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { getWeatherTool } from "../../tools/weather.js";

const ollama = new ChatOllama({
    model: "qwen3:4b",
    temperature: 0,
});

const x = new MemorySaver();

const agent = createReactAgent({
    llm: ollama,
    tools: [getWeatherTool],
    checkpointSaver: new MemorySaver(),
});

export { agent };
