import './Hero.css'

const Hero = ({ setCurrentView }) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">🤖</span>
              <span>AI-Powered Compliance Assistant</span>
            </div>
            
            <h1 className="hero-title">
              Launch and Manage 
              <span className="gradient-text"> MSME Compliance</span>
              <br />Effortlessly
            </h1>
            
            <p className="hero-subtitle">
              Navigate through 1,400+ compliance obligations across 36 Indian states with our intelligent AI assistant. 
              Track deadlines, avoid penalties, and ensure regulatory compliance with real-time insights.
            </p>
            
            <div className="hero-actions">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => setCurrentView('dashboard')}
              >
                <span>Start Compliance</span>
                <span>→</span>
              </button>
              <button 
                className="btn btn-secondary btn-large"
                onClick={() => setCurrentView('dashboard')}
              >
                View Dashboard
              </button>
            </div>
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">1,400+</div>
                <div className="stat-label">Compliance Rules</div>
              </div>
              <div className="stat">
                <div className="stat-number">36</div>
                <div className="stat-label">States Covered</div>
              </div>
              <div className="stat">
                <div className="stat-number">₹17L</div>
                <div className="stat-label">Max Penalty Saved</div>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="ai-avatar">
              <div className="avatar-glow"></div>
              <div className="avatar-core">
                <span className="avatar-icon">🤖</span>
              </div>
            </div>
            <div className="floating-cards">
              <div className="floating-card card-1">
                <span className="card-icon">⚡</span>
                <span>Real-time Alerts</span>
              </div>
              <div className="floating-card card-2">
                <span className="card-icon">📊</span>
                <span>Compliance Score: 94%</span>
              </div>
              <div className="floating-card card-3">
                <span className="card-icon">🎯</span>
                <span>Zero Penalties</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero