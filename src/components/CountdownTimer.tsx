import { useEffect, useState } from "react";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 24, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 justify-center items-center">
      <div className="flex flex-col items-center bg-card px-6 py-4 rounded-2xl shadow-card min-w-[80px]">
        <span className="text-3xl md:text-4xl font-bold text-primary">{String(timeLeft.hours).padStart(2, "0")}</span>
        <span className="text-xs md:text-sm text-muted-foreground uppercase">Horas</span>
      </div>
      <span className="text-3xl font-bold text-primary">:</span>
      <div className="flex flex-col items-center bg-card px-6 py-4 rounded-2xl shadow-card min-w-[80px]">
        <span className="text-3xl md:text-4xl font-bold text-primary">{String(timeLeft.minutes).padStart(2, "0")}</span>
        <span className="text-xs md:text-sm text-muted-foreground uppercase">Minutos</span>
      </div>
      <span className="text-3xl font-bold text-primary">:</span>
      <div className="flex flex-col items-center bg-card px-6 py-4 rounded-2xl shadow-card min-w-[80px]">
        <span className="text-3xl md:text-4xl font-bold text-primary">{String(timeLeft.seconds).padStart(2, "0")}</span>
        <span className="text-xs md:text-sm text-muted-foreground uppercase">Segundos</span>
      </div>
    </div>
  );
};
