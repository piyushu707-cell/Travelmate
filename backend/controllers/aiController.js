import { GoogleGenAI } from "@google/genai";

export const chatWithAssistant = async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                success: false,
                message: "Gemini API key is not configured."
            });
        }

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid message."
            });
        }

        if (!Array.isArray(history)) {
            return res.status(400).json({
                success: false,
                message: "Invalid conversation history."
            });
        }

        console.log("Context-aware Gemini request received.");

        const ai = new GoogleGenAI({ apiKey });

        const systemInstruction = `
You are TravelMate AI, a helpful travel planning assistant.

Help users with:
- Travel destinations and tourist attractions
- Day-wise itineraries
- Approximate budgets in Indian Rupees
- Road trips and travel routes
- Local food and activities
- Best time to visit
- Packing lists and travel tips

Remember previous messages in the conversation.
Use previous travel details when answering follow-up questions.
Do not ask users to repeat information they have already provided.

Give useful, detailed and easy-to-understand answers.
Use headings and bullet points where appropriate.
Clearly label estimated prices and budgets.
Never claim to book tickets, hotels or transport.
Do not invent live prices or availability.
`;

        const conversationHistory = history
            .filter(
                (item) =>
                    ["user", "assistant"].includes(item.role) &&
                    typeof item.text === "string" &&
                    item.text.trim()
            )
            .slice(-20)
            .map((item) => ({
                role: item.role === "assistant" ? "model" : "user",
                parts: [{ text: item.text }]
            }));

        const contents = [
            ...conversationHistory,
            {
                role: "user",
                parts: [{ text: message.trim() }]
            }
        ];

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            config: {
                systemInstruction
            },
            contents
        });

        const reply = response.text;

        if (!reply) {
            throw new Error("Gemini returned an empty response.");
        }

        console.log("Context-aware Gemini response generated.");

        return res.status(200).json({
            success: true,
            reply
        });

    } catch (error) {
        console.error("========== GEMINI API ERROR ==========");
        console.error("Message:", error.message);
        console.error("Status:", error.status);
        console.error("Details:", error.errorDetails);
        console.error("Response:", error.response?.data);
        console.error("======================================");

        return res.status(500).json({
            success: false,
            message: "TravelMate AI could not generate a response. Please try again."
        });
    }
};