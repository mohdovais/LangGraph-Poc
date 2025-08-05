import { END, START, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { agentState } from "./create-agent.js";
import { router } from "./router.js";
import { chartNode, researchNode } from "./nodes.js";
import { chartTool, tavilyTool } from "./tools.js";

const tools = [tavilyTool, chartTool];
const toolNode = new ToolNode<typeof agentState.State>(tools);

// 1. Create the graph
const workflow = new StateGraph(agentState)
    // 2. Add the nodes; these will do the work
    .addNode("Researcher", researchNode)
    .addNode("ChartGenerator", chartNode)
    .addNode("call_tool", toolNode);

// 3. Define the edges. We will define both regular and conditional ones
// After a worker completes, report to supervisor
workflow.addConditionalEdges("Researcher", router, {
    // We will transition to the other agent
    continue: "ChartGenerator",
    call_tool: "call_tool",
    end: END,
});

workflow.addConditionalEdges("ChartGenerator", router, {
    // We will transition to the other agent
    continue: "Researcher",
    call_tool: "call_tool",
    end: END,
});

workflow.addConditionalEdges(
    "call_tool",
    // Each agent node updates the 'sender' field
    // the tool calling node does not, meaning
    // this edge will route back to the original agent
    // who invoked the tool
    (x) => x.sender,
    {
        Researcher: "Researcher",
        ChartGenerator: "ChartGenerator",
    },
);

workflow.addEdge(START, "Researcher");

export { workflow };
