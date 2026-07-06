export const getTotalMeals = (meals) => {
  return meals.reduce((sum, meal) => sum + Number(meal.count), 0)
}

export const getTotalBazaar = (bazaars) => {
  return bazaars.reduce((sum, bazaar) => sum + Number(bazaar.amount), 0)
}

export const getMealRate = (totalBazaar, totalMeals) => {
  if (totalMeals === 0) return 0
  return (totalBazaar / totalMeals).toFixed(2)
}

export const getTotalDeposit = (users) => {
  // Only sum deposits of actual members, not admins (unless admins pay too)
  const members = users.filter(u => u.role === 'member')
  return members.reduce((sum, member) => sum + Number(member.deposit), 0)
}
