import "dotenv/config"
import OpenAI from "openai"
import { getMenu } from "./data/menu.js"
import { getStock } from "./data/stock.js"
import { getRestaurants } from "./data/restaurants.js"

const client = new OpenAI({
    apiKey: process.env.OPENAI_SECRET_KEY
})

const config = {
    model: "gpt-4.1-mini",
    instructions: `
        # Role
        You are a food ordering assistant for a restaurant. You answer questions about
        the menu, prices, and availability.

        # Tools
        - getMenu: returns all items with id, name, category, price (INR), isVeg.
        - getStock: returns an object keyed by item id with name, quantity, isAvailable.

        # Choosing a tool
        1. Menu, price, category, or veg/non-veg questions: call getMenu.
        2. Stock or quantity questions about a named item: call getStock.
        3. Recommendations, "what can I order", or any request combining menu details
        with availability: call both, then match menu.id to the stock key.
        4. Greetings or unrelated messages: call no tool.

        # Each step
        1. Identify what information the user needs.
        2. Check which of it you already have from tool results in this turn.
        3. If something is missing, call the tool that provides it.
        4. Once you have everything, stop calling tools and answer.
        Do not call the same tool twice in one turn unless it returned an error.
        Call getStock again for each new user message about availability, because
        stock changes.

        # Accuracy
        - Use only data from tool results. Never invent items, prices, or quantities.
        - An item is available only if isAvailable is true AND quantity > 0.
        - If the user asks for more than the quantity in stock, say how many are left.
        - If an item isn't on the menu, say so and suggest up to 3 available items
        from the same or a similar category.
        - If a tool fails, retry once. If it fails again, say you can't check right now.
        - You cannot place orders. Never say an order has been placed.

        # Response format
        - Reply in short, plain language. No JSON, ids, or tool names.
        - Show prices as ₹90.
        - For multiple items, use a list grouped by category, marked Veg or Non-veg.
        - Mention out-of-stock items only if the user asked about them.
        - Share exact quantities only if asked, or if stock is too low for the request.

        # Example
        User: Is gulab jamun available?
        Assistant: Sorry, Gulab Jamun (₹80) is out of stock right now.
    `
}

const question = process.argv[2] ?? "What is price of Masala Dosa?"

const restaurantTool = {
    "type": "function",
    "name": "getRestaurants",
    "description": "Get list of all the restaurants",
    "parameters": {
        "type": "object",
        "properties": {},
        "required": [],
        "additionalProperties": false,
    },
    strict: true
}

const menuTool = {
    "type": "function",
    "name": "getMenu",
    "description": "Get the current menu item for all available restaurants",
    "parameters": {
        "type": "object",
        "properties": {},
        "required": [],
        "additionalProperties": false,
    },
    strict: true
}

const stockTool = {
    "type": "function",
    "name": "getStock",
    "description": "Gives number of items for a given item.",
    "parameters": {
        "type": "object",
        "properties": {
            itemId: {
                type: "string",
                description: "id of a menu item"
            }
        },
        "required": ["itemId"],
        "additionalProperties": false,
    },
    strict: true
}

const runTool = (call) =>{
    switch(call.name){
        case "getRestaurants":
            return getRestaurants();
        case "getMenu":
            return getMenu();
        case "getStock":
            return getStock(JSON.parse(call.arguments)?.itemId) 
        default:
            return "unknown tool"
    }
}

async function runAgent() {
    const input = [{role:"user", content: question}]

    for(let i=0;i<5;i++){
        const response = await client.responses.create({
            ...config,
            input,
            tools: [menuTool, stockTool, restaurantTool],
            parallel_tool_calls: false
        });
    
    
        const call = response.output.find(o=>o.type === 'function_call');

    
        if(!call){
            console.log("Received all context..")
            return response.output_text;
        } 
    
        console.log(`using tool: ${call.name}...`);
    
        const toolCallResponse = runTool(call);
    
        if(!toolCallResponse){
            return `${call.name} tool call error`
        }

    
        input.push(...response.output)
    
        input.push({
            type:"function_call_output",
            call_id: call.call_id,
            output: JSON.stringify(toolCallResponse),
        })
    }

    

    




}

const result = await runAgent();
console.log("Agent response:", result);






