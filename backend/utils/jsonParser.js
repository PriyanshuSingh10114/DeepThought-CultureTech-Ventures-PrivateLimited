/**
 * Safely extracts and parses JSON from a string that might contain markdown blocks
 * or conversational filler (e.g., "Here is your output: ```json { ... } ```").
 * 
 * @param {string} text - The raw text response from the LLM.
 * @returns {object|null} - The parsed JSON object or null if parsing fails.
 */
function extractAndParseJSON(text) {
    if (!text) return null;

    // 1. Try direct parsing first
    try {
        return JSON.parse(text);
    } catch (e) {
        // Direct parsing failed, proceed to extraction
    }

    // 2. Look for markdown code blocks (```json ... ``` or just ``` ... ```)
    const markdownRegex = /```(?:json)?\s*([\s\S]*?)\s*```/i;
    const match = text.match(markdownRegex);
    
    if (match && match[1]) {
        try {
            return JSON.parse(match[1]);
        } catch (e) {
            // Extracted block wasn't valid JSON, fallback to brute force
        }
    }

    // 3. Brute force approach: find the first '{' and last '}'
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        const jsonCandidate = text.substring(firstBrace, lastBrace + 1);
        try {
            return JSON.parse(jsonCandidate);
        } catch (e) {
            console.error("Failed to parse brute-force extracted JSON");
        }
    }

    // If all fail, return null
    return null;
}

module.exports = {
    extractAndParseJSON
};
