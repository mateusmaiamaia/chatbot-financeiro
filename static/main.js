document.addEventListener('DOMContentLoaded', () => {
    
    // --- Elementos do DOM ---
    const loginContainer = document.getElementById('login-container');
    const chatContainer = document.getElementById('chat-container');
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email-input');
    
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const chatMessages = document.getElementById('chat-messages');

    // --- Estado da Aplicação ---
    let currentUser = null;

    // --- Funções ---

    /**
     * Adiciona uma mensagem à tela de chat.
     * @param {string} text - O texto da mensagem.
     * @param {string} sender - 'user' ou 'bot'.
     */
    function addMessage(text, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${sender}-message`);
        messageElement.textContent = text;
        chatMessages.appendChild(messageElement);
        // Rola para a mensagem mais recente
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // --- Lógica de Eventos ---

    // Evento de submit do formulário de login
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const email = emailInput.value;
        if (!email) {
            alert('Por favor, insira um e-mail.');
            return;
        }

        try {
            const response = await fetch('/api/v1/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email }),
            });

            if (!response.ok) {
                throw new Error('Falha ao fazer login. Tente novamente.');
            }

            currentUser = await response.json();
            loginContainer.classList.add('hidden');
            chatContainer.classList.remove('hidden');
            addMessage(`Olá, ${currentUser.email}! Como posso ajudar hoje?`, 'bot');
        } catch (error) {
            alert(error.message);
        }
    });

    // Evento de submit do formulário de CHAT
    chatForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const messageText = messageInput.value;
        if (!messageText.trim()) {
            return; // Não envia mensagens vazias
        }

        // 1. Mostra a mensagem do usuário na tela imediatamente
        addMessage(messageText, 'user');
        messageInput.value = ''; // Limpa o campo de input

        try {
            // 2. Envia a mensagem para a API
            const response = await fetch(`/api/v1/chat/${currentUser.id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                // ATENÇÃO: Por enquanto, enviamos um valor fixo. A IA virá depois.
                body: JSON.stringify({ description: messageText, value: 0.0 }),
            });

            if (!response.ok) {
                throw new Error('Não foi possível enviar a mensagem.');
            }

            const botResponseData = await response.json();
            
            // 3. Mostra a resposta do bot na tela
            const botMessage = `Ok, anotei: "${botResponseData.description}"`;
            addMessage(botMessage, 'bot');

        } catch (error) {
            addMessage('Desculpe, ocorreu um erro. Tente novamente.', 'bot');
        }
    });
});