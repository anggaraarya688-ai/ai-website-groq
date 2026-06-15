// ============ APP LOGIC ============

let chats = {};
let currentChatId = null;
let apiKey = localStorage.getItem('groq_api_key') || '';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Initialize App
function initializeApp() {
    loadChats();
    updateApiKeyStatus();
    document.getElementById('chat-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

// Load chats from localStorage
function loadChats() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const storageKey = `chats_${currentUser.id}`;
    chats = JSON.parse(localStorage.getItem(storageKey) || '{}');
    updateChatList();
}

// Save chats to localStorage
function saveChats() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const storageKey = `chats_${currentUser.id}`;
    localStorage.setItem(storageKey, JSON.stringify(chats));
}

// Create new chat
function newChat() {
    currentChatId = Date.now().toString();
    chats[currentChatId] = {
        id: currentChatId,
        title: 'Chat Baru',
        messages: [],
        createdAt: new Date().toLocaleString('id-ID')
    };
    saveChats();
    displayChat(currentChatId);
    updateChatList();
}

// Display chat
function displayChat(chatId) {
    currentChatId = chatId;
    const chat = chats[chatId];
    if (!chat) return;

    const messagesContainer = document.getElementById('chat-messages');
    messagesContainer.innerHTML = '';

    if (chat.messages.length === 0) {
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <h2>Mulai Percakapan 💬</h2>
                <p>${chat.title}</p>
                <p class="subtitle">Tanya apa saja kepada AI</p>
            </div>
        `;
    } else {
        chat.messages.forEach(msg => {
            addMessageToUI(msg.text, msg.sender, msg.time);
        });
    }

    updateChatList();
}

// Update chat list
function updateChatList() {
    const chatList = document.getElementById('chat-list');
    const chatIds = Object.keys(chats).sort((a, b) => b - a);

    if (chatIds.length === 0) {
        chatList.innerHTML = '<p class="empty-message">Belum ada chat</p>';
        return;
    }

    chatList.innerHTML = chatIds.map(id => `
        <div class="chat-item ${id === currentChatId ? 'active' : ''}" onclick="displayChat('${id}')">
            📝 ${chats[id].title.substring(0, 25)}...
        </div>
    `).join('');
}

// Add message to UI
function addMessageToUI(text, sender, time = null) {
    const messagesContainer = document.getElementById('chat-messages');
    
    // Remove welcome message jika ada
    const welcome = messagesContainer.querySelector('.welcome-message');
    if (welcome) welcome.remove();

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `
        <div class="message-content">${escapeHtml(text)}</div>
        <div class="message-time">${time || new Date().toLocaleTimeString('id-ID')}</div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Send message
async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message) return;

    if (!currentChatId) {
        newChat();
    }

    if (!apiKey) {
        alert('❌ Harap masukkan API Key Groq terlebih dahulu!');
        return;
    }

    // Add user message
    const userMessage = {
        text: message,
        sender: 'user',
        time: new Date().toLocaleTimeString('id-ID')
    };
    chats[currentChatId].messages.push(userMessage);
    addMessageToUI(message, 'user');
    input.value = '';

    // Update chat title
    if (chats[currentChatId].title === 'Chat Baru') {
        chats[currentChatId].title = message.substring(0, 30) + (message.length > 30 ? '...' : '');
    }

    saveChats();
    updateChatList();

    // Show loading
    const messagesContainer = document.getElementById('chat-messages');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message assistant';
    loadingDiv.innerHTML = `<div class="message-content"><div class="loading"></div> Sedang berpikir...</div>`;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Send to Groq API
    try {
        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: [
                    {
                        role: 'system',
                        content: 'Anda adalah AI Assistant yang membantu dan ramah. Jawab dalam bahasa Indonesia.'
                    },
                    ...chats[currentChatId].messages.map(msg => ({
                        role: msg.sender === 'user' ? 'user' : 'assistant',
                        content: msg.text
                    }))
                ],
                model: 'mixtral-8x7b-32768',
                temperature: 0.7,
                max_tokens: 1024
            })
        });

        loadingDiv.remove();

        if (!response.ok) {
            const error = await response.json();
            const errorMsg = error.error?.message || 'Terjadi kesalahan dengan API';
            
            if (response.status === 401) {
                addMessageToUI('❌ API Key tidak valid. Silahkan periksa kembali!', 'assistant');
            } else {
                addMessageToUI(`❌ Error: ${errorMsg}`, 'assistant');
            }
            return;
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        // Add AI response
        const assistantMessage = {
            text: aiResponse,
            sender: 'assistant',
            time: new Date().toLocaleTimeString('id-ID')
        };
        chats[currentChatId].messages.push(assistantMessage);
        addMessageToUI(aiResponse, 'assistant');
        saveChats();

    } catch (error) {
        loadingDiv.remove();
        console.error('Error:', error);
        addMessageToUI(`❌ Terjadi kesalahan: ${error.message}`, 'assistant');
    }
}

// Clear chat
function clearChat() {
    if (currentChatId && confirm('Apakah Anda yakin ingin menghapus chat ini?')) {
        delete chats[currentChatId];
        saveChats();
        currentChatId = null;
        displayChat(null);
        updateChatList();
        document.getElementById('chat-messages').innerHTML = `
            <div class="welcome-message">
                <h2>Selamat Datang! 👋</h2>
                <p>Saya adalah AI Assistant yang powered oleh Groq API</p>
                <p class="subtitle">Silahkan tanyakan apa saja kepada saya</p>
            </div>
        `;
    }
}

// Save API Key
function saveApiKey() {
    const keyInput = document.getElementById('api-key');
    const key = keyInput.value.trim();

    if (!key) {
        alert('❌ Masukkan API Key terlebih dahulu!');
        return;
    }

    apiKey = key;
    localStorage.setItem('groq_api_key', key);
    updateApiKeyStatus();
    alert('✅ API Key berhasil disimpan!');
}

// Update API Key Status
function updateApiKeyStatus() {
    const statusElement = document.getElementById('api-status');
    const keyInput = document.getElementById('api-key');

    if (apiKey) {
        statusElement.textContent = '✅ API Key sudah diatur';
        statusElement.style.color = '#27ae60';
        keyInput.value = apiKey;
    } else {
        statusElement.textContent = '⚠️ API Key belum diatur';
        statusElement.style.color = '#e74c3c';
    }
}

// Handle display chat when first loaded
window.addEventListener('load', function() {
    // Intercept displayChat for initial load
    if (!currentChatId && Object.keys(chats).length > 0) {
        const firstChatId = Object.keys(chats).sort((a, b) => b - a)[0];
        displayChat(firstChatId);
    }
});