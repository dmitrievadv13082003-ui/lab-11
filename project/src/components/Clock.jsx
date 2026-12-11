import React, { useEffect, useState } from "react";
export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  const updateTime = () => setNow(new Date());
  useEffect(() => {
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer); // Таймер удаляется при размонтировании.
  }, []);
  const options = { timeZone: "Asia/Novokuznetsk" };
  return <div className="dark-demo">
    <p className="clock-label">Время в Кемерово · UTC+7</p>
    <h1 className="clock-time">{now.toLocaleTimeString("ru-RU", { ...options, hour12: false })}</h1>
    <p>{now.toLocaleDateString("ru-RU", { ...options, day: "numeric", month: "long", year: "numeric" })}</p>
    <button onClick={updateTime}>Get Time</button>
  </div>;
}
