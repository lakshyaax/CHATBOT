import { CONFIG } from './config.js';

export async function fetchAIResponse(history) {
    if (CONFIG.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE' || !CONFIG.GEMINI_API_KEY) {
        return simulateAIResponse(history);
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.AI_MODEL}:generateContent?key=${CONFIG.GEMINI_API_KEY}`;
    
    const contents = history.map(msg => ({
        role: msg.role === 'bot' ? 'model' : 'user',
        parts: [{ text: msg.text }]
    }));

    const payload = {
        system_instruction: {
            parts: { text: CONFIG.SYSTEM_INSTRUCTION }
        },
        contents: contents
    };

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Failed to fetch AI response');
        }

        const data = await response.json();
        if (data.candidates && data.candidates.length > 0) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error("No response generated.");
        }
    } catch (error) {
        console.error("Error communicating with AI:", error);
        return `I'm sorry, I encountered an error connecting to the AI. (${error.message})`;
    }
}

function simulateAIResponse(history) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const lastMessage = history[history.length - 1].text.toLowerCase();
            if (lastMessage.includes('paris')) {
                resolve(`Paris is wonderful! Here are some must-visit attractions:\n\n**The Louvre**: The world's largest art museum.\n**Eiffel Tower**: Iconic wrought-iron lattice tower.\n**Montmartre**: Historic district known for art.\n\n*(Note: Add your Gemini API Key in config.js for real AI responses!)*`);
            } else if (lastMessage.includes('tokyo')) {
                resolve(`Tokyo is amazing! Check these out:\n\n**Senso-ji Temple**: Tokyo's oldest Buddhist temple.\n**Shibuya Crossing**: The famous bustling intersection.\n**Meiji Shrine**: A serene Shinto shrine.\n\n*(Note: Add your Gemini API Key in config.js for real AI responses!)*`);
            } else {
                resolve(`That sounds like a great place to explore! To get actual AI recommendations, please insert a valid Gemini API Key into the \`js/config.js\` file. I am currently running in simulation mode.`);
            }
        }, 1500);
    });
}
