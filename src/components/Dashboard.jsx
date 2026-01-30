import { useState, useEffect } from 'react'
import './Dashboard.css'

const Dashboard = () => {
  const [summaryData, setSummaryData] = useState({
    complianceScore: 94,
    pendingTasks: 7,
    upcomingDeadlines: 3,
    riskLevel: 'Low'
  })

  const [complianceBreakdown, setComplianceBreakdown] = useState([
    { category: 'GST Compliance', status: 'Compliant', score: 98, lastUpdate: '2 days ago' },
    { category: 'Labor Act', status: 'Action Required', score: 85, lastUpdate: '1 week ago' },
    { category: 'Factory Act', status: 'Compliant', score: 92, lastUpdate: '3 days ago' },
    { category: 'Environmental', status: 'Pending Review', score: 88, lastUpdate: '5 days ago' },
    { category: 'Fire Safety', status: 'Compliant', score: 95, lastUpdate: '1 day ago' }
  ])

  const [upcomingTasks, setUpcomingTasks] = useState([
    { id: 1, title: 'GST Return Filing', deadline: '2026-02-15', priority: 'High', category: 'GST' },
    { id: 2, title: 'Labor Law Compliance Report', deadline: '2026-02-10', priority: 'Medium', category: 'Labor' },
    { id: 3, title: 'Environmental Clearance Renewal', deadline: '2026-02-20', priority: 'High', category: 'Environment' },
    { id: 4, title: 'Fire Safety Inspection', deadline: '2026-02-25', priority: 'Low', category: 'Safety' }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'Compliant': return 'var(--success)'
      case 'Action Required': return 'var(--warning)'
      case 'Pending Review': return 'var(--accent-blue)'
      default: return 'var(--text-secondary)'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'var(--error)'
      case 'Medium': return 'var(--warning)'
      case 'Low': return 'var(--success)'
      default: return 'var(--text-secondary)'
    }
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <aside className="dashboard-sidebar">
          <div className="sidebar-nav">
            <div className="nav-group">
              <h3 className="nav-group-title">Overview</h3>
              <a href="#" className="nav-link active">
                <span className="nav-icon">📊</span>
                Dashboard
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">📋</span>
                Compliance
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">⚡</span>
                Alerts
              </a>
            </div>
            
            <div className="nav-group">
              <h3 className="nav-group-title">Compliance</h3>
              <a href="#" className="nav-link">
                <span className="nav-icon">💰</span>
                GST
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">👥</span>
                Labor Laws
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">🏭</span>
                Factory Act
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">🌱</span>
                Environmental
              </a>
            </div>
            
            <div className="nav-group">
              <h3 className="nav-group-title">Tools</h3>
              <a href="#" className="nav-link">
                <span className="nav-icon">🤖</span>
                AI Assistant
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">📈</span>
                Reports
              </a>
              <a href="#" className="nav-link">
                <span className="nav-icon">⚙️</span>
                Settings
              </a>
            </div>
          </div>
        </aside>
        
        <main className="dashboard-main">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Compliance Dashboard</h1>
            <p className="dashboard-subtitle">Monitor your MSME compliance status in real-time</p>
          </div>
          
          <div className="summary-cards">
            <div className="summary-card">
              <div className="card-header">
                <span className="card-icon">📊</span>
                <span className="card-title">Compliance Score</span>
              </div>
              <div className="card-value">{summaryData.complianceScore}%</div>
              <div className="card-trend positive">+2% from last month</div>
            </div>
            
            <div className="summary-card">
              <div className="card-header">
                <span className="card-icon">📋</span>
                <span className="card-title">Pending Tasks</span>
              </div>
              <div className="card-value">{summaryData.pendingTasks}</div>
              <div className="card-trend negative">3 due this week</div>
            </div>
            
            <div className="summary-card">
              <div className="card-header">
                <span className="card-icon">⏰</span>
                <span className="card-title">Upcoming Deadlines</span>
              </div>
              <div className="card-value">{summaryData.upcomingDeadlines}</div>
              <div className="card-trend neutral">Next: 5 days</div>
            </div>
            
            <div className="summary-card">
              <div className="card-header">
                <span className="card-icon">🛡️</span>
                <span className="card-title">Risk Level</span>
              </div>
              <div className="card-value risk-low">{summaryData.riskLevel}</div>
              <div className="card-trend positive">Stable</div>
            </div>
          </div>
          
          <div className="dashboard-content">
            <div className="content-section">
              <h2 className="section-title">Compliance Breakdown</h2>
              <div className="compliance-grid">
                {complianceBreakdown.map((item, index) => (
                  <div key={index} className="compliance-item glass-card">
                    <div className="compliance-header">
                      <h3 className="compliance-title">{item.category}</h3>
                      <span 
                        className="compliance-status"
                        style={{ color: getStatusColor(item.status) }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div className="compliance-score">
                      <span className="score-value">{item.score}%</span>
                      <div className="score-bar">
                        <div 
                          className="score-fill"
                          style={{ width: `${item.score}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="compliance-meta">
                      <span className="last-update">Updated {item.lastUpdate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="content-section">
              <h2 className="section-title">Risk Assessment</h2>
              <div className="risk-grid">
                <div className="risk-card low glass-card">
                  <div className="risk-indicator"></div>
                  <h3 className="risk-title">Low Risk</h3>
                  <p className="risk-count">15 items</p>
                  <p className="risk-description">Routine compliance tasks</p>
                </div>
                
                <div className="risk-card medium glass-card">
                  <div className="risk-indicator"></div>
                  <h3 className="risk-title">Medium Risk</h3>
                  <p className="risk-count">4 items</p>
                  <p className="risk-description">Requires attention</p>
                </div>
                
                <div className="risk-card high glass-card">
                  <div className="risk-indicator"></div>
                  <h3 className="risk-title">High Risk</h3>
                  <p className="risk-count">1 item</p>
                  <p className="risk-description">Immediate action needed</p>
                </div>
              </div>
            </div>
            
            <div className="content-section">
              <h2 className="section-title">Upcoming Tasks</h2>
              <div className="tasks-list">
                {upcomingTasks.map(task => (
                  <div key={task.id} className="task-item glass-card">
                    <div className="task-content">
                      <h3 className="task-title">{task.title}</h3>
                      <div className="task-meta">
                        <span className="task-category">{task.category}</span>
                        <span className="task-deadline">Due: {task.deadline}</span>
                      </div>
                    </div>
                    <div className="task-priority">
                      <span 
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(task.priority) }}
                      >
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard