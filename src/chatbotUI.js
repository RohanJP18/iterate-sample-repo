// chatbotUI.js
// This file handles the pop-up UI for the biology chatbot.

function launchChatbot() {
    const chatbotDiv = document.createElement('div');
    chatbotDiv.id = 'biologyChatbot';
    chatbotDiv.style.width = '300px';
    chatbotDiv.style.height = '400px';
    chatbotDiv.style.backgroundColor = '#F0FFF0'; // Light green
    chatbotDiv.style.border = '2px solid #228B22'; // Darker green border
    chatbotDiv.style.position = 'fixed';
    chatbotDiv.style.bottom = '10px';
    chatbotDiv.style.right = '10px';
    chatbotDiv.innerHTML = `<div style="padding: 10px; font-family: Arial, sans-serif;">
        <h2 style="color: #228B22;">Biology Chatbot</h2>
        <div id="chatWindow" style="overflow-y: auto; height: 300px; border: 1px solid #D3D3D3;">
            <!-- Messages will appear here -->
        </div>
        <input id="userInput" style="width: 100%;" placeholder="Ask a biology question...">
    </div>`;
    document.body.appendChild(chatbotDiv);

    document.getElementById('userInput').addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            // Send message
            sendMessage();
        }
    });
}

function sendMessage() {
    const userInput = document.getElementById('userInput').value;
    const chatWindow = document.getElementById('chatWindow');
    const userMessageDiv = document.createElement('div');
    userMessageDiv.style.padding = '5px';
    userMessageDiv.textContent = `You: ${userInput}`;
    chatWindow.appendChild(userMessageDiv);
    // Call NLP for response (To be added)
    document.getElementById('userInput').value = '';
}

// Initialize the chatbot when the webpage is loaded
document.addEventListener('DOMContentLoaded', launchChatbot);