// В методичке границы не заданы: утро 00–11, день 12–17, ночь 18–23.
export function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Night";
}
