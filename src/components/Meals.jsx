import { useState, useEffect } from 'react'

export default function Meals({ data, updateData, currentUser }) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [memberId, setMemberId] = useState('')
  const [count, setCount] = useState('')

  const isAdmin = currentUser.role === 'admin'
  const members = data.users.filter(u => u.role === 'member')

  useEffect(() => {
    if (!isAdmin) {
      setMemberId(currentUser.id)
    }
  }, [isAdmin, currentUser])

  const handleAddMeal = (e) => {
    e.preventDefault()
    if (!memberId || !count || !date) return

    const newMeal = {
      id: Date.now().toString(),
      date,
      memberId,
      count: Number(count)
    }
    updateData('meals', [...data.meals, newMeal])
    setCount('')
  }

  const handleDelete = (id) => {
    updateData('meals', data.meals.filter(m => m.id !== id))
  }

  const getMemberName = (id) => {
    const m = data.users.find(x => x.id === id)
    return m ? m.name : 'Unknown'
  }

  // Admin sees all, Member sees only their own
  const visibleMeals = isAdmin 
    ? data.meals 
    : data.meals.filter(m => m.memberId === currentUser.id)

  const sortedMeals = [...visibleMeals].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="glass-card">
      <h2 className="card-title">Daily Meals</h2>
      
      <form onSubmit={handleAddMeal} style={{ marginBottom: '2rem' }}>
        <div className="flex-row" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
            <label>Date</label>
            <input 
              type="date" 
              className="form-control" 
              value={date} 
              onChange={(e) => setDate(e.target.value)} 
            />
          </div>
          
          {isAdmin ? (
            <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
              <label>Member</label>
              <select className="form-control" value={memberId} onChange={(e) => setMemberId(e.target.value)} required>
                <option value="">Select Member</option>
                {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          ) : (
            <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
              <label>Member</label>
              <input type="text" className="form-control" value={currentUser.name} disabled />
            </div>
          )}

          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '100px' }}>
            <label>Meal Count</label>
            <input 
              type="number" 
              step="0.5"
              className="form-control" 
              value={count} 
              onChange={(e) => setCount(e.target.value)} 
              required
            />
          </div>
        </div>
        <button type="submit" className="btn-primary">Add Meal Entry</button>
      </form>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Count</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sortedMeals.map(meal => (
              <tr key={meal.id}>
                <td>{meal.date}</td>
                <td>{getMemberName(meal.memberId)}</td>
                <td>{meal.count}</td>
                {isAdmin && (
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(meal.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
            {sortedMeals.length === 0 && (
              <tr><td colSpan={isAdmin ? "4" : "3"} style={{ textAlign: 'center' }}>No meal entries yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
