import { Ollama } from "ollama";

const ollama = new Ollama({
  host: "https://ollama.com", // official cloud host
  headers: {
    Authorization: `Bearer ${process.env.OLLAMA_API_KEY}`,
  },
});

export async function getBotReply(message) {
  const response = await ollama.chat({
    model: "gpt-oss:120b",
    messages: [{ role: "user", content: message }],
  });

  return response.message.content;
}
