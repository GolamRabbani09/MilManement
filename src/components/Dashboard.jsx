import { getTotalMeals, getTotalBazaar, getMealRate, getTotalDeposit } from '../utils'

export default function Dashboard({ data, currentUser }) {
  const totalMeals = getTotalMeals(data.meals)
  const totalBazaar = getTotalBazaar(data.bazaars)
  const mealRate = getMealRate(totalBazaar, totalMeals)
  const totalDeposit = getTotalDeposit(data.users)

  return (
    <div className="glass-card">
      <h2 className="card-title">Dashboard Overview</h2>
      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-label">Meal Rate</div>
          <div className="stat-value">৳ {mealRate}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Meals</div>
          <div className="stat-value">{totalMeals}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Cost</div>
          <div className="stat-value">৳ {totalBazaar}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Deposit</div>
          <div className="stat-value">৳ {totalDeposit}</div>
        </div>
      </div>
    </div>
  )
}
