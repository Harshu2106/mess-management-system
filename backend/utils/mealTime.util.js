function getCurrentMealType() {
  const hour = new Date().getHours()

  if (hour >= 6 && hour < 10) return "BREAKFAST"
  if (hour >= 12 && hour < 15) return "LUNCH"
  if (hour >= 19 && hour < 22) return "DINNER"

  return null
}

module.exports = { getCurrentMealType }
