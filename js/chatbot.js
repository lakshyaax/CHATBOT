import { fetchAIResponse } from './api.js';

export class Chatbot {
    constructor() {
        this.history = [];
    }

    addMessage(role, text) {
        this.history.push({ role, text });
    }

    async processUserInput(userText) {
        this.addMessage('user', userText);
        
        try {
            const botResponse = await fetchAIResponse(this.history);
            this.addMessage('bot', botResponse);
            return botResponse;
        } catch (error) {
            const errorMessage = "Sorry, I had trouble generating a response. Please try again.";
            this.addMessage('bot', errorMessage);
            return errorMessage;
        }
    }

    getHistory() {
        return this.history;
    }
}
