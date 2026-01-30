import './Navbar.css'

const Navbar = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'chat', label: 'AI Assistant' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'alerts', label: 'Alerts' }
  ]

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <div className="logo">
              <span className="logo-icon">🏛️</span>
              <span className="logo-text">ComplianceBot</span>
            </div>
          </div>
          
          <div className="navbar-menu">
            {navItems.map(item => (
              <button
                key={item.id}
                className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                onClick={() => setCurrentView(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="navbar-actions">
            <button className="btn btn-secondary">Login</button>
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar