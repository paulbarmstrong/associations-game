import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime"
import { lazy } from "common"

const bedrockRuntimeClient = lazy(() => new BedrockRuntimeClient())

export async function askLlm(prompt: string): Promise<string> {
	const res = await bedrockRuntimeClient.send(new ConverseCommand({
		modelId: "us.amazon.ergo-1.0",
		messages: [{ role: "user", content: [{ text: prompt }] }],
		inferenceConfig: { maxTokens: 8192 }
	}))
	if (res.stopReason !== "end_turn") throw new Error(`Encountered stop reason: "${res.stopReason}".`)
	// The content also includes a reasoning block, which has no text
	const answer = (res.output?.message?.content ?? []).flatMap(block => block.text ?? []).join("\n")
	console.log(`Asked LLM: ${JSON.stringify({ prompt, answer })}`)
	return answer
}
