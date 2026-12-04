const prompts = new Map([
  [
    "Resume Review",
    "Evaluate clarity, structure and impact. Give concrete suggestions for improvement.",
  ],
  [
    "Strengths and Weaknesses",
    "Identify the skills the resume demonstrates and any gaps. Distinguish evidence in the text from inferences.",
  ],
  [
    "Interview Preparation",
    "Suggest interview questions and points to prepare based on the experience described in the resume.",
  ],
]);

export async function askDeepSeek(resumeText, analysisType) {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY?.trim();
  const text = resumeText.trim();
  const prompt = prompts.get(analysisType);

  if (!text) throw new Error("Paste a fictional resume.");
  if (!prompt) throw new Error("Choose an analysis type.");
  if (!apiKey) throw new Error("Set the class key in .env.local.");

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "deepseek-flash",
      stream: false,
      thinking: { type: "disabled" },
      messages: [
        { role: "system", content: `Respond in English. ${prompt}` },
        { role: "user", content: text },
      ],
    }),
  });

  if (!response.ok)
    throw new Error(`DeepSeek error (HTTP ${response.status}).`);

  const data = await response.json();
  const choice = data?.choices?.[0];

  if (choice?.finish_reason === "length") {
    throw new Error("The response was incomplete. Try a shorter text.");
  }
  if (choice && choice.finish_reason !== "stop") {
    throw new Error("The analysis was interrupted. Try again.");
  }

  const analysis = choice?.message?.content?.trim();
  if (!analysis) throw new Error("DeepSeek returned an empty analysis.");
  return analysis;
}
