const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const messagesContainer = document.getElementById('messages');
const chatWindow = document.getElementById('chat-window');
const welcomeMsg = document.querySelector('.welcome-msg');

const appendMessage = (text, sender) => {
    // Hide welcome message on first interaction
    if (welcomeMsg) welcomeMsg.style.display = 'none';

    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.textContent = text;
    
    messagesContainer.appendChild(msgDiv);
    
    // Smooth scroll to bottom
    chatWindow.scrollTo({
        top: chatWindow.scrollHeight,
        behavior: 'smooth'
    });
};

const showTypingIndicator = () => {
    const indicator = document.createElement('div');
    indicator.id = 'typing-indicator';
    indicator.classList.add('message', 'bot-message');
    indicator.textContent = '...';
    messagesContainer.appendChild(indicator);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return indicator;
};

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = userInput.value.trim();
    
    if (!message) return;

    // Clear input
    userInput.value = '';

    // Add user message to UI
    appendMessage(message, 'user');

    // Show typing indicator
    const indicator = showTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });

        const data = await response.json();
        
        // Remove typing indicator
        indicator.remove();

        if (data.response) {
            appendMessage(data.response, 'bot');
        } else {
            appendMessage('Error: No se pudo obtener respuesta.', 'bot');
        }
    } catch (error) {
        indicator.remove();
        appendMessage('Error: No se pudo conectar con el servidor.', 'bot');
        console.error('Error:', error);
    }
});
