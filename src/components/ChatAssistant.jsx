import { useState, useEffect, useRef } from 'react'
import './ChatAssistant.css'

const ChatAssistant = () => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [showChat, setShowChat] = useState(false)
  const messagesEndRef = useRef(null)

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🏴' },
    { code: 'te', name: 'తెలుగు', flag: '🏴' },
    { code: 'bn', name: 'বাংলা', flag: '🏴' }
  ]

  const featureCards = [
    {
      icon: '🤖',
      title: 'AI Compliance Copilot',
      description: 'Get instant answers about regulatory requirements and compliance status.',
      color: '#6c5ce7'
    },
    {
      icon: '📊',
      title: 'Compliance Analytics',
      description: 'Track your compliance score and identify areas for improvement.',
      color: '#74b9ff'
    },
    {
      icon: '🔍',
      title: 'Regulatory Research',
      description: 'Find specific compliance rules and regulations for your state.',
      color: '#a29bfe'
    },
    {
      icon: '📋',
      title: 'Task Management',
      description: 'Manage compliance tasks and deadlines efficiently.',
      color: '#fd79a8'
    },
    {
      icon: '⚡',
      title: 'Smart Alerts',
      description: 'Get notified about upcoming deadlines and regulatory changes.',
      color: '#fdcb6e'
    },
    {
      icon: '🛡️',
      title: 'Risk Assessment',
      description: 'Evaluate compliance risks and get recommendations.',
      color: '#00b894'
    }
  ]

  const sidebarMenu = [
    { icon: '💬', label: 'Chat with AI', active: true },
    { icon: '📊', label: 'Analytics' },
    { icon: '📚', label: 'Knowledge Base' },
    { icon: '🗂️', label: 'Documents' },
    { icon: '📁', label: 'Archive' }
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(scrollToBottom, [messages])

  const handleCardClick = (card) => {
    setShowChat(true)
    const welcomeMessage = {
      id: Date.now(),
      type: 'bot',
      content: `Hi! I'm your AI Compliance Assistant. I can help you with ${card.title.toLowerCase()}. What specific questions do you have?`,
      timestamp: new Date().toLocaleTimeString()
    }
    setMessages([welcomeMessage])
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toLocaleTimeString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateBotResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    if (input.includes('gst') || input.includes('tax')) {
      return `Based on your business profile, here are your GST compliance requirements:

• Monthly GSTR-1 filing due by 11th
• GSTR-3B filing due by 20th
• Annual GSTR-9 due by 31st December

Would you like me to set up deadline reminders?`
    }
    
    if (input.includes('labor') || input.includes('employee')) {
      return `For Labor Law compliance, you need to ensure:

• Minimum wages compliance
• PF and ESI registrations
• Labor license renewals
• Proper employment contracts

Shall I check your current labor compliance status?`
    }
    
    return `I understand you're looking for compliance guidance. Here are some ways I can help:

• Review specific compliance areas
• Set up deadline reminders
• Explain regulatory requirements
• Provide state-specific guidance

What specific compliance area would you like to focus on?`
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const startNewChat = () => {
    setMessages([])
    setShowChat(false)
    setInputMessage('')
  }

  return (
    <div className="lyra-chat-assistant">
      {/* Sidebar */}
      <aside className="lyra-sidebar">
        <div className="workspace-section">
          <div className="workspace-header">
            <div className="workspace-icon">🏛️</div>
            <span className="workspace-title">My Workspace</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sidebarMenu.map((item, index) => (
            <button
              key={index}
              className={`nav-item ${item.active ? 'active' : ''}`}
              onClick={() => item.label === 'Chat with AI' && startNewChat()}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="invite-btn">
            <span className="invite-icon">👥</span>
            Invite People
          </button>
          
          <button className="settings-btn">
            <span className="settings-icon">⚙️</span>
            Settings
          </button>

          <div className="user-profile">
            <div className="profile-avatar">👤</div>
            <div className="profile-info">
              <div className="profile-name">MSME User</div>
              <div className="profile-email">user@company.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lyra-main">
        {!showChat ? (
          <div className="welcome-screen">
            {/* Galaxy Orb */}
            <div className="galaxy-orb-container">
              <div className="galaxy-orb">
                <div className="orb-core"></div>
                <div className="orb-ring ring-1"></div>
                <div className="orb-ring ring-2"></div>
                <div className="orb-ring ring-3"></div>
                <div className="particle particle-1"></div>
                <div className="particle particle-2"></div>
                <div className="particle particle-3"></div>
                <div className="particle particle-4"></div>
              </div>
            </div>

            {/* Welcome Text */}
            <div className="welcome-text">
              <h1 className="welcome-title">
                Hi! I'm <span className="highlight">ComplianceBot</span>, your intelligent assistant.
              </h1>
              <p className="welcome-subtitle">
                Start a conversation, ask questions, or explore what I can help you with today.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="feature-cards-grid">
              {featureCards.map((card, index) => (
                <button
                  key={index}
                  className="feature-card"
                  onClick={() => handleCardClick(card)}
                  style={{ '--accent-color': card.color }}
                >
                  <div className="card-icon" style={{ color: card.color }}>
                    {card.icon}
                  </div>
                  <h3 className="card-title">{card.title}</h3>
                  <p className="card-description">{card.description}</p>
                </button>
              ))}
            </div>

            {/* Input Section */}
            <div className="welcome-input-section">
              <div className="input-prompt">
                <span className="prompt-icon">💡</span>
                <span>What do you want to know?</span>
              </div>
              
              <div className="input-container">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about compliance requirements..."
                  className="welcome-input"
                />
                <button 
                  onClick={handleSendMessage}
                  className="input-action-btn"
                  disabled={!inputMessage.trim()}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="chat-screen">
            <div className="chat-header">
              <button className="back-btn" onClick={startNewChat}>
                ← Back to Home
              </button>
              <div className="language-selector">
                <select 
                  value={selectedLanguage} 
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="language-dropdown"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map(message => (
                <div key={message.id} className={`message ${message.type}`}>
                  <div className="message-avatar">
                    {message.type === 'bot' ? '🤖' : '👤'}
                  </div>
                  <div className="message-content">
                    <div className="message-bubble">
                      <div className="message-text">{message.content}</div>
                    </div>
                    <div className="message-time">{message.timestamp}</div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="message bot">
                  <div className="message-avatar">🤖</div>
                  <div className="message-content">
                    <div className="message-bubble typing">
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-section">
              <div className="input-container">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="chat-input"
                  rows={1}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="send-button"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default ChatAssistant