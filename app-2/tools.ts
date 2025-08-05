import { tool } from "@langchain/core/tools";
import z from "zod";

const chartTool = tool(
    ({ data }) => {
        console.dir(data);
        return "Chart has been generated and displayed to the user!";
    },
    {
        name: "generate_bar_chart",
        description:
            "Generates a bar chart from an array of data points using D3.js and displays it for the user.",
        schema: z.object({
            data: z
                .object({
                    label: z.string(),
                    value: z.number(),
                })
                .array(),
        }),
    },
);

const tavilyTool = tool(
    ({ data }) => {
        const result = [
            {
                "title":
                    "Election Results 2024: Live Election Map | Races by State - POLITICO",
                "url": "https://www.politico.com/2024-election/results/",
                "content":
                    "Live 2024 election results and maps by state. POLITICO's coverage of 2024 primary races for President, Senate, House and Governors.",
                "score": 0.9798227,
                "raw_content": null,
            },
            {
                "title":
                    "Presidential Primary Election Results 2024 | Delegate Count Map by ...",
                "url":
                    "https://www.politico.com/2024-election/results/president/",
                "content":
                    "Live 2024 Presidential election results, maps and delegate counts by state. POLITICO's coverage of 2024 primary races for President, Senate, House and Governors.",
                "score": 0.97666925,
                "raw_content": null,
            },
            {
                "title":
                    "Election 2024: Presidential campaign news, polls and results | CNN Politics",
                "url": "https://www.cnn.com/election/2024",
                "content":
                    "2024 election guide: Presidential candidates, polls, primaries and caucuses, voter information and results for November 5, 2024",
                "score": 0.92455155,
                "raw_content": null,
            },
            {
                "title":
                    "2024 Election news: Latest on the presidential race, polls & results",
                "url": "https://www.politico.com/news/2024-elections",
                "content":
                    "POLITICO\\nPolitico Logo\\nWASHINGTON & POLITICS\\n2024 ELECTIONS\\nSTATE POLITICS & POLICY\\nGLOBAL POLITICS & POLICY\\nPOLICY NEWS\\nNEWSLETTERS\\nCOLUMNISTS\\nSERIES & MORE\\nPOLITICO Live\\nFollow us\\n2024 Elections\\nThe latest coverage of the 2024 presidential, House and Senate elections.\\n It's a question being debated in courtrooms across the country: Does the 14th Amendment of the U.S. Constitution bar Trump from running for president again because he supported or “engaged in insurrection or rebellion” for his role in the Jan. 6 attack on the Capitol?\\nRead More »\\nFormer House Speaker Kevin McCarthy has endorsed Trump in his 2024 run, but he hasn't always had the nicest things to say about the former president. By ERICA ORDEN\\n12/14/2023 03:15 PM EST\\nUpdated 12/14/2023 04:06 PM EST\\nNEW YORK — An appeals court on Thursday rejected former President Donald Trump’s effort to overturn the gag order barring him from making comments about the staff of the judge presiding over his $250 million civil fraud trial, dealing him another setback in his attempts to fight the restrictions.\\n | Charlie Neibergall/AP\\nPlaybook Deep Dive\\nHow Hunter Biden, Jack Smith, and Trump’s legal troubles are setting the stage for 2024\\nA week of new developments in impeachment, Donald Trump’s D.C. case, and Hunter Biden’s congressional inquiry showcased how the collision of law and politics will determine much of Republicans’ and Democrats’ political fortunes in 2024.\\n | Francis Chung/POLITICO\\nPolitics\\nCornel West thinks Biden won’t make it to the general election\\nThe independent candidate rejected the idea he could be a “spoiler” for Biden in an exclusive meeting with POLITICO.\\n",
                "score": 0.9069832,
                "raw_content": null,
            },
            {
                "title":
                    "DNC 2024 live updates: Walz speaks tonight ahead of Harris' remarks ...",
                "url":
                    "https://www.nbcnews.com/politics/2024-election/live-blog/election-2024-dnc-live-updates-rcna165228",
                "content":
                    "Latest news and live updates on the Democratic National Convention and the 2024 presidential election campaigns as Harris and ... Navy, Coast Guard, Air Force Space Force, or the United States ...",
                "score": 0.8344069,
                "raw_content": null,
            },
        ];

        return JSON.stringify(result);
    },
    {
        name: "tavily_search_results_json",
        description: "Search internet to get results in JSON array",
        schema: z.object({
            data: z.string(),
        }),
    },
);

export { chartTool, tavilyTool };
