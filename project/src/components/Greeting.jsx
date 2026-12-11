import React, { useEffect, useState } from "react";
import { getGreeting } from "../greeting.js";
export default function Greeting() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const hour = now.getHours(); // Время суток именно на компьютере пользователя.
  const color = hour < 12 ? "#b54708" : hour < 18 ? "#18794e" : "#2855a2";
  return <h1 style={{ color }}>{getGreeting(hour)}</h1>;
}
