$(document).ready(function() {
  // Chat toggle functionality
  $('#chatToggle, #chatClose').on('click', function() {
    $('#chatContainer').toggleClass('active');
  });
  
  // Chat form submission
  $('#chatForm').on('submit', function(e) {
    e.preventDefault();
    
    const input = $('#chatInput');
    const message = input.val().trim();
    
    if (message) {
      // Add user message to chat
      addChatMessage('user', message);
      
      // Clear input
      input.val('');
      
      // Simulate response (in a real app, this would connect to a real backend)
      setTimeout(() => {
        const responses = [
          "Thanks for your message! Our team will get back to you soon.",
          "Hello there! How can we help you with gaming today?",
          "That's a great question about our platform. Let me find out for you.",
          "I understand your concern. We're working on improving that feature.",
          "Thank you for your feedback! We'll pass it along to our development team."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage('system', randomResponse);
      }, 1000);
    }
  });
  
  // Function to add message to chat
  function addChatMessage(type, text) {
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const messageClass = type === 'user' ? 'user-message' : 'system-message';
    
    const messageHtml = `
      <div class="chat-message ${messageClass}">
        <p>${text}</p>
        <span class="message-time">${time}</span>
      </div>
    `;
    
    $('#chatBody').append(messageHtml);
    
    // Scroll to bottom
    const chatBody = document.getElementById('chatBody');
    chatBody.scrollTop = chatBody.scrollHeight;
  }
});