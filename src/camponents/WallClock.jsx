import React, { useEffect, useState } from "react";

export default function WallClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours();

    const secondDeg = seconds * 6; // 360 / 60
    const minuteDeg = minutes * 6 + seconds * 0.1; // smooth move
    const hourDeg = (hours % 12) * 30 + minutes * 0.5; // 360 / 12

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="relative w-64 h-64 bg-white border-4 border-gray-800 rounded-full shadow-2xl">
                {/* Hour hand */}
                <div
                    className="absolute w-2 h-20 bg-gray-800 origin-bottom left-1/2 bottom-1/2 rounded"
                    style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
                ></div>

                {/* Minute hand */}
                <div
                    className="absolute w-1.5 h-28 bg-blue-600 origin-bottom left-1/2 bottom-1/2 rounded"
                    style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
                ></div>

                {/* Second hand */}
                <div
                    className="absolute w-1 h-32 bg-red-500 origin-bottom left-1/2 bottom-1/2 rounded"
                    style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
                ></div>

                {/* Center circle */}
                <div className="absolute w-6 h-6 bg-gray-800 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            </div>
        </div>
    );
}
