import { useEffect, useState } from "react";

function diffParts(startDate) {
  const ms = Math.max(0, Date.now() - startDate.getTime());
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function useLoveCounter(startDate) {
  const [counter, setCounter] = useState(() => diffParts(startDate));

  useEffect(() => {
    setCounter(diffParts(startDate));
    const timer = setInterval(() => setCounter(diffParts(startDate)), 1000);
    return () => clearInterval(timer);
  }, [startDate]);

  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const text = `${plural(counter.days, "dia", "dias")}, ${plural(counter.hours, "hora", "horas")}, ${plural(counter.minutes, "minuto", "minutos")} e ${plural(counter.seconds, "segundo", "segundos")}`;

  return { ...counter, text };
}
