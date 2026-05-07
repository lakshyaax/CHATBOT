export class UI {
    constructor() {
        this.landingPage = document.getElementById('landing-page');
        this.appContainer = document.getElementById('app-container');
        this.chatBox = document.getElementById('chat-box');
        this.userInput = document.getElementById('user-input');
        this.sendBtn = document.getElementById('send-btn');
        this.themeToggleBtn = document.getElementById('theme-toggle');
        this.backBtn = document.getElementById('back-btn');
        this.typingIndicator = null;
    }

    showChatInterface() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        this.landingPage.style.opacity = '0';
        this.landingPage.style.pointerEvents = 'none';
        
        setTimeout(() => {
            this.landingPage.classList.add('hidden');
            this.appContainer.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            void this.appContainer.offsetWidth;
            
            this.appContainer.style.opacity = '1';
            this.appContainer.style.transform = 'translate(-50%, -50%) scale(1)';
        }, 300);
    }

    hideChatInterface() {
        this.appContainer.style.opacity = '0';
        this.appContainer.style.transform = 'translate(-50%, -50%) scale(0.95)';
        
        setTimeout(() => {
            this.appContainer.classList.add('hidden');
            this.landingPage.classList.remove('hidden');
            document.body.style.overflow = '';
            
            void this.landingPage.offsetWidth;
            
            this.landingPage.style.opacity = '1';
            this.landingPage.style.pointerEvents = 'auto';
        }, 300);
    }

    toggleTheme() {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            this.themeToggleBtn.textContent = '☀️';
        } else {
            this.themeToggleBtn.textContent = '🌙';
        }
    }

    renderMessage(role, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${role}-message`);
        
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Basic Markdown to HTML parsing
        let formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
            
        bubble.innerHTML = formattedText;
        
        messageDiv.appendChild(bubble);
        this.chatBox.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        if (this.typingIndicator) return;
        
        this.typingIndicator = document.createElement('div');
        this.typingIndicator.classList.add('typing-indicator');
        
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            this.typingIndicator.appendChild(dot);
        }
        
        this.chatBox.appendChild(this.typingIndicator);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.remove();
            this.typingIndicator = null;
        }
    }

    scrollToBottom() {
        this.chatBox.scrollTop = this.chatBox.scrollHeight;
    }

    clearInput() {
        this.userInput.value = '';
    }

    getInputValue() {
        return this.userInput.value.trim();
    }
}
