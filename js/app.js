import { Chatbot } from './chatbot.js';
import { UI } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const chatbot = new Chatbot();
    const ui = new UI();

    // Landing page transition for multiple buttons
    const startButtons = document.querySelectorAll('.start-btn-trigger');
    startButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            ui.showChatInterface();
        });
    });

    // Landing page back transition
    if (ui.backBtn) {
        ui.backBtn.addEventListener('click', () => {
            ui.hideChatInterface();
        });
    }

    // Theme toggle
    if (ui.themeToggleBtn) {
        ui.themeToggleBtn.addEventListener('click', () => {
            ui.toggleTheme();
        });
    }

    const handleSend = async () => {
        const text = ui.getInputValue();
        if (!text) return;

        ui.renderMessage('user', text);
        ui.clearInput();

        ui.showTypingIndicator();

        const response = await chatbot.processUserInput(text);

        ui.hideTypingIndicator();
        ui.renderMessage('bot', response);
    };

    ui.sendBtn.addEventListener('click', handleSend);

    ui.userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });
});
