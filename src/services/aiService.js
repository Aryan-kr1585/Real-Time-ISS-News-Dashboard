const MODEL_URL =
  "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

const DASHBOARD_KEYWORDS = [
  "iss",
  "station",
  "latitude",
  "longitude",
  "speed",
  "trajectory",
  "position",
  "location",
  "space",
  "astronaut",
  "crew",
  "people in space",
  "news",
  "article",
  "source",
  "author",
  "headline",
  "category",
  "dashboard",
  "chart",
];

export function isDashboardQuestion(question) {
  const lowerQuestion = question.toLowerCase();
  return DASHBOARD_KEYWORDS.some((keyword) => lowerQuestion.includes(keyword));
}

function buildPrompt(question, dashboardData) {
  return `[INST]
You are the AI assistant for an ISS Live Tracker & AI News Dashboard.
Answer only from the dashboard data below.
If the answer is not present in the dashboard data, reply exactly:
I can only answer based on the current dashboard data.

Dashboard data:
${JSON.stringify(dashboardData, null, 2)}

User question:
${question}
[/INST]`;
}

function extractGeneratedText(data) {
  if (Array.isArray(data) && data[0]?.generated_text) {
    return data[0].generated_text;
  }

  if (data?.generated_text) {
    return data.generated_text;
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return "I can only answer based on the current dashboard data.";
}

export async function askDashboardAssistant({ question, dashboardData, apiToken }) {
  if (!isDashboardQuestion(question)) {
    return "I can only answer based on the current dashboard data.";
  }

  if (!apiToken) {
    throw new Error("Missing VITE_AI_TOKEN. Add your Hugging Face token to .env and restart Vite.");
  }

  const response = await fetch(MODEL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      inputs: buildPrompt(question, dashboardData),
      parameters: {
        max_new_tokens: 180,
        temperature: 0.2,
        return_full_text: false,
      },
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "The AI service could not answer right now.");
  }

  return extractGeneratedText(data).trim();
}
