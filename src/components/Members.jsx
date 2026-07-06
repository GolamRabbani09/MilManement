import { useState } from 'react'

export default function Members({ data, updateData }) {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [deposit, setDeposit] = useState('')

  const members = data.users.filter(u => u.role === 'member')

  const handleAddMember = (e) => {
    e.preventDefault()
    if (!name.trim() || !username.trim() || !password.trim()) return

    // Ensure username is unique
    if (data.users.find(u => u.username === username.trim())) {
      alert("Username already exists!")
      return
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      username: username.trim(),
      password: password.trim(),
      role: 'member',
      deposit: Number(deposit) || 0
    }
    updateData('users', [...data.users, newUser])
    setName('')
    setUsername('')
    setPassword('')
    setDeposit('')
  }

  const handleDelete = (id) => {
    updateData('users', data.users.filter(u => u.id !== id))
    updateData('meals', data.meals.filter(m => m.memberId !== id))
    updateData('bazaars', data.bazaars.filter(b => b.memberId !== id))
  }

  return (
    <div className="glass-card">
      <h2 className="card-title">Manage Members (Admin Only)</h2>
      
      <form onSubmit={handleAddMember} style={{ marginBottom: '2rem' }}>
        <div className="flex-row" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
            <label>Full Name</label>
            <input 
              type="text" 
              className="form-control" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required
            />
          </div>
          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
            <label>Username</label>
            <input 
              type="text" 
              className="form-control" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required
            />
          </div>
          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
            <label>Password</label>
            <input 
              type="text" 
              className="form-control" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '100px' }}>
            <label>Deposit (৳)</label>
            <input 
              type="number" 
              className="form-control" 
              value={deposit} 
              onChange={(e) => setDeposit(e.target.value)} 
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">Add New User</button>
      </form>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Password</th>
              <th>Deposit</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map(member => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td><span className="badge">{member.username}</span></td>
                <td>{member.password}</td>
                <td className="text-positive">৳ {member.deposit}</td>
                <td>
                  <button className="btn-danger" onClick={() => handleDelete(member.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>No users added yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
