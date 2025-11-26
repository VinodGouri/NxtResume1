require("dotenv").config();
const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.getAIResponse = async (resume) => {
  const prompt = `
Improve this resume with better summary, skills, and bullet points.
Return JSON {summary, skills, experience}.
Resume: ${JSON.stringify(resume)}
`;

  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 500
  });

  return JSON.parse(response.choices[0].message.content);
};
