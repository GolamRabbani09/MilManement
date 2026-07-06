import { useState, useEffect } from 'react'

export default function Bazaars({ data, updateData, currentUser }) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [memberId, setMemberId] = useState('')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')

  const isAdmin = currentUser.role === 'admin'
  const members = data.users.filter(u => u.role === 'member')

  useEffect(() => {
    if (!isAdmin) {
      setMemberId(currentUser.id)
    }
  }, [isAdmin, currentUser])

  const handleAddBazaar = (e) => {
    e.preventDefault()
    if (!memberId || !amount || !date) return

    const newBazaar = {
      id: Date.now().toString(),
      date,
      memberId,
      amount: Number(amount),
      description: description.trim()
    }
    updateData('bazaars', [...data.bazaars, newBazaar])
    setAmount('')
    setDescription('')
  }

  const handleDelete = (id) => {
    updateData('bazaars', data.bazaars.filter(b => b.id !== id))
  }

  const getMemberName = (id) => {
    const m = data.users.find(x => x.id === id)
    return m ? m.name : 'Unknown'
  }

  const visibleBazaars = isAdmin 
    ? data.bazaars 
    : data.bazaars.filter(b => b.memberId === currentUser.id)

  const sortedBazaars = [...visibleBazaars].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="glass-card">
      <h2 className="card-title">Bazaar Expenses</h2>
      
      <form onSubmit={handleAddBazaar} style={{ marginBottom: '2rem' }}>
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
              <label>Paid By</label>
              <select className="form-control" value={memberId} onChange={(e) => setMemberId(e.target.value)} required>
                <option value="">Select Member</option>
                {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          ) : (
            <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '150px' }}>
              <label>Paid By</label>
              <input type="text" className="form-control" value={currentUser.name} disabled />
            </div>
          )}

          <div className="form-group" style={{ margin: 0, flex: 1, minWidth: '100px' }}>
            <label>Amount (৳)</label>
            <input 
              type="number" 
              className="form-control" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label>Description (Optional)</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="e.g. Rice, Fish, Vegetables" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
          />
        </div>
        <button type="submit" className="btn-primary">Add Expense</button>
      </form>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Paid By</th>
              <th>Details</th>
              <th>Amount</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sortedBazaars.map(bazaar => (
              <tr key={bazaar.id}>
                <td>{bazaar.date}</td>
                <td>{getMemberName(bazaar.memberId)}</td>
                <td>{bazaar.description || '-'}</td>
                <td className="text-negative">৳ {bazaar.amount}</td>
                {isAdmin && (
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(bazaar.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
            {sortedBazaars.length === 0 && (
              <tr><td colSpan={isAdmin ? "5" : "4"} style={{ textAlign: 'center' }}>No bazaar entries yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
