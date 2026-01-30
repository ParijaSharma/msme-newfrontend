import './Features.css'

const Features = () => {
  const features = [
    {
      icon: '🤖',
      title: 'AI Compliance Copilot',
      description: 'Intelligent assistant that understands regulatory complexity and provides personalized compliance guidance for your MSME.',
      benefits: ['24/7 Availability', 'Multilingual Support', 'Context-Aware Responses']
    },
    {
      icon: '🗺️',
      title: 'State-wise Rule Engine',
      description: 'Comprehensive database of regulations across all 36 Indian states and union territories, tailored to your business location.',
      benefits: ['Real-time Updates', 'Location-Specific Rules', 'Cross-State Compliance']
    },
    {
      icon: '⚡',
      title: 'Real-time Deadline Alerts',
      description: 'Never miss important compliance deadlines with intelligent alerts and automated reminders for all your obligations.',
      benefits: ['Smart Notifications', 'Priority-based Alerts', 'Multi-channel Delivery']
    }
  ]

  return (
    <section className="features">
      <div className="container">
        <div className="features-header">
          <h2 className="features-title">
            Supercharge Your MSME with
            <span className="gradient-text"> AI-Powered Intelligence</span>
          </h2>
          <p className="features-subtitle">
            From compliance tracking to regulatory intelligence — streamline it all with our advanced AI platform.
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card glass-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <ul className="feature-benefits">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="benefit-item">
                    <span className="check-icon">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="trusted-section">
          <p className="trusted-text">Trusted by Leading MSMEs</p>
          <div className="trust-indicators">
            <div className="indicator">
              <span className="indicator-number">10,000+</span>
              <span className="indicator-label">MSMEs Served</span>
            </div>
            <div className="indicator">
              <span className="indicator-number">99.8%</span>
              <span className="indicator-label">Compliance Rate</span>
            </div>
            <div className="indicator">
              <span className="indicator-number">₹50Cr+</span>
              <span className="indicator-label">Penalties Saved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features