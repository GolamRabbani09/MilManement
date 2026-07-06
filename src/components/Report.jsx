import { getTotalMeals, getTotalBazaar, getMealRate } from '../utils'

export default function Report({ data, currentUser }) {
  const isAdmin = currentUser.role === 'admin'
  const members = isAdmin 
    ? data.users.filter(u => u.role === 'member')
    : data.users.filter(u => u.id === currentUser.id)

  const totalMeals = getTotalMeals(data.meals)
  const totalBazaar = getTotalBazaar(data.bazaars)
  const mealRate = getMealRate(totalBazaar, totalMeals)

  const reportData = members.map(member => {
    const memberMeals = data.meals.filter(m => m.memberId === member.id).reduce((sum, m) => sum + m.count, 0)
    const mealCost = memberMeals * mealRate
    
    const bazaarsPaid = data.bazaars.filter(b => b.memberId === member.id).reduce((sum, b) => sum + b.amount, 0)
    const totalContributed = Number(member.deposit) + bazaarsPaid
    const balance = totalContributed - mealCost
    
    return {
      ...member,
      memberMeals,
      mealCost,
      bazaarsPaid,
      totalContributed,
      balance
    }
  })

  return (
    <div className="glass-card">
      <h2 className="card-title">{isAdmin ? "Final Report & Balances" : "My Personal Report"}</h2>
      <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
        Current Overall Meal Rate: <strong className="text-positive">৳ {mealRate}</strong>
      </p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Member Name</th>
              <th>Meals Consumed</th>
              <th>Meal Cost</th>
              <th>Total Contributed (Dep + Bazar)</th>
              <th>Final Balance</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map(row => (
              <tr key={row.id}>
                <td><strong>{row.name}</strong></td>
                <td>{row.memberMeals}</td>
                <td>৳ {row.mealCost.toFixed(2)}</td>
                <td>৳ {row.totalContributed}</td>
                <td className={row.balance >= 0 ? 'text-positive' : 'text-negative'}>
                  {row.balance >= 0 ? `Get: ৳ ${row.balance.toFixed(2)}` : `Owe: ৳ ${Math.abs(row.balance).toFixed(2)}`}
                </td>
              </tr>
            ))}
            {reportData.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>No members available.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
