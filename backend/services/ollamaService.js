const { getAnalyzePrompt } = require('../prompts/analyzePrompt');
const { extractAndParseJSON } = require('../utils/jsonParser');

/**
 * Calls the local Ollama API to analyze the transcript.
 * 
 * @param {string} transcript - The intern session transcript.
 * @returns {object} - The parsed JSON analysis.
 */
async function analyzeTranscript(transcript) {
    const prompt = getAnalyzePrompt(transcript);
    
    // Retrieve environment variables with fallbacks
    const ollamaUrl = process.env.OLLAMA_API_URL || 'http://localhost:11434/api/generate';
    const model = process.env.OLLAMA_MODEL || 'llama3.2';

    try {
        const response = await fetch(ollamaUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: model,
                prompt: prompt,
                stream: false // We want the full response at once for JSON parsing
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama API error: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Extract and safely parse the JSON from the LLM's response
        const parsedAnalysis = extractAndParseJSON(data.response);

        if (!parsedAnalysis) {
            throw new Error("Failed to parse a valid JSON structure from the LLM response.");
        }

        return parsedAnalysis;

    } catch (error) {
        console.error("Error in ollamaService:", error);
        throw error;
    }
}

module.exports = {
    analyzeTranscript
};
