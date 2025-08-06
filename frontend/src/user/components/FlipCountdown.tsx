import React, { useEffect, useState } from "react";

type FlipCountdownProps = {
  endTime: number;
};

const FlipCountdown: React.FC<FlipCountdownProps> = ({ endTime }) => {
  const [remaining, setRemaining] = useState(endTime - Date.now());
  const [previousTime, setPreviousTime] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = endTime - Date.now();
      setRemaining(diff > 0 ? diff : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const minutes = String(Math.floor((remaining / 1000 / 60) % 60)).padStart(
    2,
    "0"
  );
  const seconds = String(Math.floor((remaining / 1000) % 60)).padStart(2, "0");
  const timeChars = [minutes[0], minutes[1], ":", seconds[0], seconds[1]];

  useEffect(() => {
    setPreviousTime(timeChars);
  }, [remaining]);

  return (
    <div className="flex flex-col items-end text-right gap-1 drop-shadow-[1px_1px_0_#0e2a47]">
      <div className="grid grid-cols-5 gap-1.5 font-mono perspective-500">
        {timeChars.map((char, idx) => {
          const isDigit = char !== ":";
          const hasChanged = previousTime[idx] !== char;

          return (
            <span
              key={idx}
              className={`text-2xl transform transition-all duration-300 ease-in-out ${
                isDigit
                  ? `bg-indigo-500 flex flex-col items-center justify-center rounded w-6 h-8 p-2 text-white shadow-md ${
                      hasChanged ? "flip-digit" : ""
                    }`
                  : "text-white flex flex-col justify-center items-center"
              }`}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default FlipCountdown;
