import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Members from './components/Members'
import Meals from './components/Meals'
import Bazaars from './components/Bazaars'
import Report from './components/Report'
import Login from './components/Login'

const initialData = {
  users: [
    { id: 'admin_id', username: 'admin', password: '123', role: 'admin', name: 'Super Admin', deposit: 0 }
  ],
  meals: [],
  bazaars: []
}

function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('mealApp_data')
    if (saved) {
      const parsed = JSON.parse(saved)
      // Migration from old schema if needed
      if (!parsed.users && parsed.members) {
        parsed.users = parsed.members.map(m => ({
          ...m,
          username: m.name.toLowerCase().replace(/\\s+/g, ''),
          password: '123',
          role: 'member'
        }))
        // Ensure admin exists
        if (!parsed.users.find(u => u.role === 'admin')) {
          parsed.users.push(initialData.users[0])
        }
        delete parsed.members
      }
      return parsed
    }
    return initialData
  })

  const [currentUser, setCurrentUser] = useState(() => {
    const savedSession = sessionStorage.getItem('mealApp_session')
    return savedSession ? JSON.parse(savedSession) : null
  })

  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    localStorage.setItem('mealApp_data', JSON.stringify(data))
  }, [data])

  useEffect(() => {
    if (currentUser) {
      sessionStorage.setItem('mealApp_session', JSON.stringify(currentUser))
    } else {
      sessionStorage.removeItem('mealApp_session')
    }
  }, [currentUser])

  const updateData = (key, newValue) => {
    setData(prev => ({
      ...prev,
      [key]: newValue
    }))
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActiveTab('dashboard')
  }

  const handleRegister = (newUser) => {
    const userToSave = {
      id: Date.now().toString(),
      name: newUser.name,
      username: newUser.username,
      password: newUser.password,
      role: 'member',
      deposit: 0
    }
    updateData('users', [...data.users, userToSave])
  }

  if (!currentUser) {
    return <Login data={data} onLogin={setCurrentUser} onRegister={handleRegister} />
  }

  const isAdmin = currentUser.role === 'admin'

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Meal Management</h1>
        </div>
        <nav className="nav-menu">
          <button 
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          
          {isAdmin && (
            <button 
              className={`nav-btn ${activeTab === 'members' ? 'active' : ''}`}
              onClick={() => setActiveTab('members')}
            >
              👥 Manage Users
            </button>
          )}

          <button 
            className={`nav-btn ${activeTab === 'meals' ? 'active' : ''}`}
            onClick={() => setActiveTab('meals')}
          >
            🍽️ Meals
          </button>
          <button 
            className={`nav-btn ${activeTab === 'bazaars' ? 'active' : ''}`}
            onClick={() => setActiveTab('bazaars')}
          >
            🛒 Bazaars
          </button>
          <button 
            className={`nav-btn ${activeTab === 'report' ? 'active' : ''}`}
            onClick={() => setActiveTab('report')}
          >
            🧾 Report
          </button>
        </nav>

        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">{currentUser.name}</span>
            <span className="user-role">{currentUser.role}</span>
          </div>
          <button className="btn-logout" onClick={handleLogout}>Log Out</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard data={data} currentUser={currentUser} />}
        {activeTab === 'members' && isAdmin && <Members data={data} updateData={updateData} />}
        {activeTab === 'meals' && <Meals data={data} updateData={updateData} currentUser={currentUser} />}
        {activeTab === 'bazaars' && <Bazaars data={data} updateData={updateData} currentUser={currentUser} />}
        {activeTab === 'report' && <Report data={data} currentUser={currentUser} />}
      </main>
    </div>
  )
}

export default App
