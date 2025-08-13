// Chat Application JavaScript
class BlitzChat {
  constructor() {
    this.currentRoom = 'general';
    this.currentUser = 'You';
    this.messageId = 5; // Starting from 5 since we have 4 sample messages
    
    // Mock data
    this.rooms = [
      {id: "general", name: "General", participants: 12},
      {id: "tech", name: "Tech Discussion", participants: 8},
      {id: "study", name: "Study Group", participants: 15},
      {id: "projects", name: "Course Projects", participants: 6}
    ];
    
    this.users = [
      {id: "user1", name: "Alice", status: "online"},
      {id: "user2", name: "Bob", status: "online"},
      {id: "user3", name: "Charlie", status: "away"},
      {id: "user4", name: "Diana", status: "online"},
      {id: "user5", name: "Eve", status: "offline"}
    ];
    
    this.messages = [
      {id: 1, user: "Alice", content: "Welcome to the chat room!", timestamp: "10:30 AM", type: "text"},
      {id: 2, user: "Bob", content: "Thanks! This Socket.io implementation looks great.", timestamp: "10:32 AM", type: "text"},
      {id: 3, user: "Charlie", content: "project_report.pdf", timestamp: "10:35 AM", type: "file", filename: "project_report.pdf", size: "2.4 MB"},
      {id: 4, user: "Diana", content: "location_shared", timestamp: "10:40 AM", type: "location", coords: {lat: 26.239, lng: 73.024, name: "IIT Jodhpur Campus"}}
    ];
    
    this.typingUsers = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderRooms();
    this.renderUsers();
    this.renderMessages();
    this.updateRoomInfo();
    
    // Show welcome message
    this.showStatusMessage('Connected to Blitz Chat!', 'success');
    
    // Simulate some activity
    setTimeout(() => this.simulateUserActivity(), 3000);
  }

  setupEventListeners() {
    // Message input and sending
    const messageInput = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    
    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });
    
    sendBtn.addEventListener('click', () => this.sendMessage());
    
    // File sharing
    const fileShareBtn = document.getElementById('fileShareBtn');
    const fileInput = document.getElementById('fileInput');
    const fileUploadArea = document.getElementById('fileUploadArea');
    
    fileShareBtn.addEventListener('click', () => {
      fileUploadArea.classList.toggle('active');
    });
    
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        this.handleFileShare(e.target.files[0]);
      }
    });
    
    // Drag and drop for files
    fileUploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      fileUploadArea.classList.add('dragover');
    });
    
    fileUploadArea.addEventListener('dragleave', () => {
      fileUploadArea.classList.remove('dragover');
    });
    
    fileUploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      fileUploadArea.classList.remove('dragover');
      if (e.dataTransfer.files.length > 0) {
        this.handleFileShare(e.dataTransfer.files[0]);
      }
    });
    
    // Location sharing
    const locationShareBtn = document.getElementById('locationShareBtn');
    locationShareBtn.addEventListener('click', () => this.shareLocation());
    
    // Modal handling
    const infoBtn = document.getElementById('infoBtn');
    const projectInfoModal = document.getElementById('projectInfoModal');
    const closeModal = document.getElementById('closeModal');
    
    infoBtn.addEventListener('click', () => {
      projectInfoModal.classList.remove('hidden');
    });
    
    closeModal.addEventListener('click', () => {
      projectInfoModal.classList.add('hidden');
    });
    
    // Close modal when clicking outside
    projectInfoModal.addEventListener('click', (e) => {
      if (e.target === projectInfoModal) {
        projectInfoModal.classList.add('hidden');
      }
    });
    
    // Close file upload area when clicking outside
    document.addEventListener('click', (e) => {
      if (!fileUploadArea.contains(e.target) && !fileShareBtn.contains(e.target)) {
        fileUploadArea.classList.remove('active');
      }
    });
  }

  sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const content = messageInput.value.trim();
    
    if (!content) return;
    
    const message = {
      id: this.messageId++,
      user: this.currentUser,
      content: content,
      timestamp: this.getCurrentTime(),
      type: 'text'
    };
    
    this.messages.push(message);
    this.renderMessages();
    messageInput.value = '';
    
    // Simulate typing and response
    this.simulateResponse();
  }

  handleFileShare(file) {
    const message = {
      id: this.messageId++,
      user: this.currentUser,
      content: file.name,
      timestamp: this.getCurrentTime(),
      type: 'file',
      filename: file.name,
      size: this.formatFileSize(file.size)
    };
    
    this.messages.push(message);
    this.renderMessages();
    
    document.getElementById('fileUploadArea').classList.remove('active');
    this.showStatusMessage(`File "${file.name}" shared successfully!`, 'success');
    
    // Simulate response to file share
    setTimeout(() => {
      const responses = [
        "Thanks for sharing the file!",
        "Downloaded successfully!",
        "This looks useful for our project."
      ];
      this.addBotMessage(responses[Math.floor(Math.random() * responses.length)]);
    }, 2000);
  }

  shareLocation() {
    // Simulate getting location (mock coordinates for IIT Jodhpur area)
    const mockLocations = [
      {lat: 26.239, lng: 73.024, name: "IIT Jodhpur Campus"},
      {lat: 26.241, lng: 73.026, name: "Academic Block"},
      {lat: 26.237, lng: 73.022, name: "Hostel Area"},
      {lat: 26.243, lng: 73.028, name: "Library"}
    ];
    
    const location = mockLocations[Math.floor(Math.random() * mockLocations.length)];
    
    const message = {
      id: this.messageId++,
      user: this.currentUser,
      content: 'location_shared',
      timestamp: this.getCurrentTime(),
      type: 'location',
      coords: location
    };
    
    this.messages.push(message);
    this.renderMessages();
    
    this.showStatusMessage(`Location "${location.name}" shared!`, 'success');
    
    // Simulate response to location share
    setTimeout(() => {
      const responses = [
        "Got your location!",
        "That's close to where I am!",
        "Thanks for sharing your location."
      ];
      this.addBotMessage(responses[Math.floor(Math.random() * responses.length)]);
    }, 1500);
  }

  switchRoom(roomId) {
    const room = this.rooms.find(r => r.id === roomId);
    if (!room || roomId === this.currentRoom) return;
    
    this.currentRoom = roomId;
    this.updateRoomInfo();
    this.renderRooms();
    
    // Clear messages and show room-specific messages
    this.messages = [];
    this.loadRoomMessages(roomId);
    this.renderMessages();
    
    this.showStatusMessage(`Switched to ${room.name}`, 'info');
  }

  loadRoomMessages(roomId) {
    // Mock different messages for different rooms
    const roomMessages = {
      general: [
        {id: 1, user: "Alice", content: "Welcome to the General chat!", timestamp: "10:30 AM", type: "text"},
        {id: 2, user: "Bob", content: "Hey everyone! How's the project going?", timestamp: "10:32 AM", type: "text"}
      ],
      tech: [
        {id: 1, user: "Charlie", content: "Let's discuss the Socket.io implementation", timestamp: "09:15 AM", type: "text"},
        {id: 2, user: "Diana", content: "I've uploaded the technical documentation", timestamp: "09:20 AM", type: "file", filename: "tech_docs.pdf", size: "1.8 MB"}
      ],
      study: [
        {id: 1, user: "Eve", content: "Study group meeting at 3 PM today", timestamp: "08:45 AM", type: "text"},
        {id: 2, user: "Alice", content: "Perfect! See you at the library.", timestamp: "08:50 AM", type: "text"}
      ],
      projects: [
        {id: 1, user: "Bob", content: "Project presentations next week!", timestamp: "11:00 AM", type: "text"},
        {id: 2, user: "Diana", content: "Here's the presentation template", timestamp: "11:05 AM", type: "file", filename: "template.pptx", size: "3.2 MB"}
      ]
    };
    
    this.messages = roomMessages[roomId] || [];
    this.messageId = this.messages.length + 1;
  }

  simulateResponse() {
    // Show typing indicator
    this.showTypingIndicator();
    
    setTimeout(() => {
      this.hideTypingIndicator();
      const responses = [
        "That's interesting!",
        "I agree with you.",
        "Good point!",
        "Thanks for sharing.",
        "Let me think about that.",
        "Absolutely!",
        "That makes sense.",
        "Great idea for the project!"
      ];
      
      const randomUser = this.users[Math.floor(Math.random() * this.users.length)];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      this.addBotMessage(randomResponse, randomUser.name);
    }, 2000 + Math.random() * 2000);
  }

  addBotMessage(content, userName = null) {
    const user = userName || this.users[Math.floor(Math.random() * this.users.length)].name;
    
    const message = {
      id: this.messageId++,
      user: user,
      content: content,
      timestamp: this.getCurrentTime(),
      type: 'text'
    };
    
    this.messages.push(message);
    this.renderMessages();
  }

  showTypingIndicator() {
    const container = document.getElementById('messagesContainer');
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
      <span>Someone is typing</span>
      <div class="typing-dots">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    `;
    container.appendChild(indicator);
    container.scrollTop = container.scrollHeight;
  }

  hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
      indicator.remove();
    }
  }

  simulateUserActivity() {
    // Periodically simulate user joining/leaving
    setInterval(() => {
      if (Math.random() < 0.3) {
        const activities = [
          "Alice joined the chat",
          "Bob is now away",
          "Charlie came online",
          "Diana left the chat"
        ];
        const activity = activities[Math.floor(Math.random() * activities.length)];
        this.showStatusMessage(activity, 'info');
      }
    }, 30000);
    
    // Occasionally send automated messages
    setInterval(() => {
      if (Math.random() < 0.2) {
        const autoMessages = [
          "Don't forget about the project deadline!",
          "Great work on the Socket.io implementation everyone!",
          "Meeting reminder: CSL3080 discussion tomorrow.",
          "Check out the latest updates on the GitHub repo."
        ];
        const message = autoMessages[Math.floor(Math.random() * autoMessages.length)];
        this.addBotMessage(message);
      }
    }, 45000);
  }

  renderRooms() {
    const roomsList = document.getElementById('roomsList');
    roomsList.innerHTML = '';
    
    this.rooms.forEach(room => {
      const roomElement = document.createElement('div');
      roomElement.className = `room-item ${room.id === this.currentRoom ? 'active' : ''}`;
      roomElement.innerHTML = `
        <div class="room-item-name">${room.name}</div>
        <div class="room-item-count">${room.participants}</div>
      `;
      roomElement.addEventListener('click', () => this.switchRoom(room.id));
      roomsList.appendChild(roomElement);
    });
  }

  renderUsers() {
    const usersList = document.getElementById('usersList');
    usersList.innerHTML = '';
    
    this.users.forEach(user => {
      const userElement = document.createElement('div');
      userElement.className = 'user-item';
      userElement.innerHTML = `
        <div class="user-status ${user.status}"></div>
        <div class="user-name">${user.name}</div>
      `;
      usersList.appendChild(userElement);
    });
  }

  renderMessages() {
    const container = document.getElementById('messagesContainer');
    container.innerHTML = '';
    
    this.messages.forEach(message => {
      const messageElement = this.createMessageElement(message);
      container.appendChild(messageElement);
    });
    
    container.scrollTop = container.scrollHeight;
  }

  createMessageElement(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${message.user === this.currentUser ? 'own' : 'other'}`;
    
    const messageHeader = `
      <div class="message-header">
        <div class="message-sender">${message.user}</div>
        <div class="message-time">${message.timestamp}</div>
      </div>
    `;
    
    let messageContent = '';
    
    switch (message.type) {
      case 'text':
        messageContent = `<div class="message-content">${message.content}</div>`;
        break;
      case 'file':
        messageContent = `
          <div class="message-content">
            <div class="message-file">
              <span>📁</span>
              <div>
                <div><strong>${message.filename}</strong></div>
                <div style="font-size: var(--font-size-xs); opacity: 0.8;">${message.size}</div>
              </div>
              <button class="btn btn--sm btn--outline" onclick="blitzChat.downloadFile('${message.filename}')">Download</button>
            </div>
          </div>
        `;
        break;
      case 'location':
        messageContent = `
          <div class="message-content">
            <div class="message-location">
              <div><strong>📍 ${message.coords.name}</strong></div>
              <div class="location-coords">
                Lat: ${message.coords.lat}, Lng: ${message.coords.lng}
              </div>
              <button class="btn btn--sm btn--outline" onclick="blitzChat.viewLocation(${message.coords.lat}, ${message.coords.lng})">View on Map</button>
            </div>
          </div>
        `;
        break;
    }
    
    messageDiv.innerHTML = messageHeader + messageContent;
    return messageDiv;
  }

  downloadFile(filename) {
    this.showStatusMessage(`Downloading ${filename}...`, 'info');
    setTimeout(() => {
      this.showStatusMessage(`${filename} downloaded successfully!`, 'success');
    }, 1500);
  }

  viewLocation(lat, lng) {
    const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
    window.open(mapsUrl, '_blank');
    this.showStatusMessage('Opening location in maps...', 'info');
  }

  updateRoomInfo() {
    const room = this.rooms.find(r => r.id === this.currentRoom);
    if (room) {
      document.getElementById('currentRoomName').textContent = room.name;
      document.getElementById('roomParticipants').textContent = `${room.participants} participants`;
      document.getElementById('chatRoomTitle').textContent = `${room.name} Chat`;
    }
  }

  showStatusMessage(message, type = 'info') {
    const statusContainer = document.getElementById('statusMessages');
    const statusMessage = document.createElement('div');
    statusMessage.className = `status-message ${type}`;
    statusMessage.textContent = message;
    
    statusContainer.appendChild(statusMessage);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      statusMessage.remove();
    }, 4000);
  }

  getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: true 
    });
  }

  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

// Initialize the chat application
let blitzChat;

document.addEventListener('DOMContentLoaded', () => {
  blitzChat = new BlitzChat();
});