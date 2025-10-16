/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// --- DOM Elements ---
const chatHistory = document.getElementById('chat-history');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const chatForm = document.getElementById('chat-form');
const userSwitcher = document.getElementById('user-switcher');
const currentUserIndicator = document.getElementById('current-user-indicator');
const chatHeader = document.getElementById('chat-header');

// --- App State ---
let currentUser = 'user1';

/**
 * Updates the UI to reflect the current user's theme.
 */
function updateCurrentUserUI() {
  const userName = currentUser === 'user1' ? 'User 1' : 'User 2';
  currentUserIndicator.textContent = `আপনি এখন ${userName} হিসাবে চ্যাট করছেন`;
  messageInput.placeholder = `${userName} হিসাবে বার্তা লিখুন...`;

  // Change accent color based on the current user for better UX
  if (currentUser === 'user1') {
      document.documentElement.style.setProperty('--accent-color', '#4CAF50');
      if (chatHeader) chatHeader.style.backgroundColor = '#4CAF50';
  } else {
      document.documentElement.style.setProperty('--accent-color', '#4285f4');
      if (chatHeader) chatHeader.style.backgroundColor = '#4285f4';
  }
}


/**
 * Appends a message to the chat history.
 * @param {string} sender - The user sending the message ('user1' or 'user2').
 * @param {string} message - The message content.
 * @returns {HTMLElement} The element containing the message content.
 */
function appendMessage(sender, message) {
  // On the first message, remove the initial placeholder
  const initialMessage = chatHistory.querySelector('.initial-message');
  if (initialMessage) {
    initialMessage.remove();
  }

  const messageWrapper = document.createElement('div');
  const finalMessageType = sender === 'user1' ? 'user-message' : 'friend-message';
  messageWrapper.classList.add('message', finalMessageType);

  const avatar = document.createElement('div');
  avatar.classList.add('avatar');
  avatar.textContent = sender === 'user1' ? '1' : '2';
  
  const content = document.createElement('div');
  content.classList.add('content');
  content.textContent = message; // Use textContent for security

  messageWrapper.appendChild(avatar);
  messageWrapper.appendChild(content);
  chatHistory.appendChild(messageWrapper);
  
  // Scroll to the bottom to show the latest message
  chatHistory.scrollTop = chatHistory.scrollHeight;

  return content;
}

/**
 * Handles the chat form submission.
 * @param {Event} e - The form submission event.
 */
function handleFormSubmit(e) {
  e.preventDefault();
  const userMessage = messageInput.value.trim();

  if (!userMessage) return;

  // 1. Display the message from the current user
  appendMessage(currentUser, userMessage);
  
  // 2. Reset the form
  messageInput.value = '';
  sendButton.disabled = true;
  messageInput.focus();
}

/**
 * Toggles the send button's disabled state based on input content.
 */
function toggleSendButton() {
  sendButton.disabled = messageInput.value.trim().length === 0;
}

/**
 * Switches the current user between 'user1' and 'user2'.
 */
function switchUser() {
    currentUser = currentUser === 'user1' ? 'user2' : 'user1';
    updateCurrentUserUI();
    messageInput.focus();
}

// --- Event Listeners ---
chatForm.addEventListener('submit', handleFormSubmit);
messageInput.addEventListener('input', toggleSendButton);
userSwitcher.addEventListener('click', switchUser);

// --- Initial Setup ---
function initializeChat() {
    const initialMessage = document.createElement('div');
    initialMessage.classList.add('initial-message');
    initialMessage.textContent = 'চ্যাটিং শুরু করুন!';
    chatHistory.appendChild(initialMessage);
    updateCurrentUserUI();
    toggleSendButton();
}

initializeChat();
