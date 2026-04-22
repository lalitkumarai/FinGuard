/**
 * Gemini AI Client
 * Wraps Google Generative AI SDK for agent use.
 * Falls back gracefully if no API key is provided.
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;

if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

/**
 * Call Gemini with a prompt, return parsed JSON response.
 * @param {string} prompt - The full prompt string
 * @returns {Promise<object>} Parsed JSON from Gemini
 */
const callGemini = async (prompt) => {
  if (!genAI) {
    throw new Error('Gemini API key not configured');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Extract JSON from response (handle markdown code blocks)
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || [null, text];
  const jsonStr = jsonMatch[1].trim();

  return JSON.parse(jsonStr);
};

module.exports = { callGemini, isGeminiAvailable: () => !!genAI };
