import { useState } from 'react'

export default function Login({ data, onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true)
  
  // Form State
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (isLogin) {
      const user = data.users.find(u => u.username === username && u.password === password)
      if (user) {
        onLogin(user)
      } else {
        setError('Invalid username or password')
      }
    } else {
      // Registration Logic
      if (!name.trim() || !username.trim() || !password.trim()) {
        setError('All fields are required')
        return
      }

      const exists = data.users.find(u => u.username === username.trim())
      if (exists) {
        setError('Username already exists!')
        return
      }

      onRegister({
        name: name.trim(),
        username: username.trim(),
        password: password.trim()
      })
      
      // Auto switch back to login and pre-fill username
      setIsLogin(true)
      setPassword('')
      setError('Registration successful! Please log in.')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Meal Management</h1>
        <form onSubmit={handleSubmit}>
          
          {!isLogin && (
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label>Full Name</label>
              <input 
                type="text" 
                className="form-control" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter your full name"
                required={!isLogin}
              />
            </div>
          )}

          <div className="form-group" style={{ textAlign: 'left' }}>
            <label>Username</label>
            <input 
              type="text" 
              className="form-control" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group" style={{ textAlign: 'left' }}>
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          
          {error && (
            <p className={error.includes('successful') ? "text-positive" : "text-negative"} style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>
              {error}
            </p>
          )}
          
          <button type="submit" className="btn-primary">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button" 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'var(--accent-cyan)', 
              cursor: 'pointer',
              fontWeight: '600'
            }}
            onClick={() => {
              setIsLogin(!isLogin)
              setError('')
            }}
          >
            {isLogin ? 'Register' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  )
}
