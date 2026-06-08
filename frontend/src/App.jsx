import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Forecasting from './pages/Forecasting'
import Customers from './pages/Customers'
import Reports from './pages/Reports'
import './App.css'

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
  { id: 'forecasting', label: 'Forecasting', icon: '◈' },
  { id: 'customers', label: 'Customers', icon: '◎' },
  { id: 'reports', label: 'Reports', icon: '▦' },
]

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">⬡</span>
          <div>
            <div className="brand-name">NeuralBI</div>
            <div className="brand-sub">Enterprise Platform</div>
          </div>
        </div>
        <nav>
          {NAV.map(n => (
            <button key={n.id}
              className={`nav-btn ${page === n.id ? 'active' : ''}`}
              onClick={() => setPage(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="status-dot" />
          <span>All Systems Operational</span>
        </div>
      </aside>

      <main className="main-content">
        {page === 'dashboard' && <Dashboard />}
        {page === 'forecasting' && <Forecasting />}
        {page === 'customers' && <Customers />}
        {page === 'reports' && <Reports />}
      </main>
    </div>
  )
}
