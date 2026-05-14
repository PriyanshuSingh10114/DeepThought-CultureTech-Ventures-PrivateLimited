const { analyzeTranscript } = require('../services/ollamaService');

/**
 * Controller to handle POST /api/analyze requests.
 */
async function analyzeFeedback(req, res) {
    const { transcript } = req.body;

    if (!transcript || transcript.trim().length === 0) {
        return res.status(400).json({
            error: "Transcript is required"
        });
    }

    try {
        // Call the service to process the transcript
        const analysis = await analyzeTranscript(transcript);

        // Return the successfully parsed JSON structure
        return res.status(200).json(analysis);

    } catch (error) {
        console.error("Error in analyzeFeedback controller:", error);
        
        // Handle specific Ollama fetch errors vs parsing errors
        if (error.code === 'ECONNREFUSED' || error.message.includes('fetch')) {
            return res.status(503).json({
                error: "Could not connect to local Ollama instance. Please ensure Ollama is running and the llama3.2 model is pulled."
            });
        }

        return res.status(500).json({
            error: "An error occurred while analyzing the transcript. Please try again."
        });
    }
}

module.exports = {
    analyzeFeedback
};
