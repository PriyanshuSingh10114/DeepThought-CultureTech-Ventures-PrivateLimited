/**
 * Generates the prompt for the LLM based on the provided transcript.
 * 
 * @param {string} transcript - The text to be analyzed.
 * @returns {string} - The formatted prompt.
 */
function getAnalyzePrompt(transcript) {
    return `
You are an expert psychology supervisor evaluating an intern's session transcript.
Analyze the provided transcript based on standard behavioral and clinical KPIs.

Your task is to provide a structured analysis in STRICT JSON format ONLY. 
Do NOT output any markdown, conversational filler, explanations, or text outside of the JSON object.

The expected JSON output structure is:
{
  "evidence": [
    {
      "quote": "An exact quote from the intern in the transcript",
      "type": "positive | negative | neutral",
      "reason": "Why this quote is significant"
    }
  ],
  "rubricScore": {
    "score": <number between 1 and 10>,
    "justification": "Brief reason for the overall score based on clinical skills shown"
  },
  "kpiMapping": [
    {
      "kpi": "e.g., Active Listening, Empathy, Boundary Setting",
      "reason": "How the intern demonstrated or failed to demonstrate this KPI"
    }
  ],
  "gapAnalysis": [
    "A concise point about what the intern missed or could improve",
    "Another point..."
  ],
  "followUpQuestions": [
    "A question the supervisor should ask the intern in their 1-on-1",
    "Another question..."
  ]
}

TRANSCRIPT TO ANALYZE:
"""
${transcript}
"""

OUTPUT STRICT JSON NOW:
`;
}

module.exports = {
    getAnalyzePrompt
};
