
import React, { useEffect, useState } from 'react';

const Heart: React.FC<{ left: number; delay: number; size: number }> = ({ left, delay, size }) => {
  return (
    <div
      className="absolute bottom-[-50px] animate-float text-pink-300 opacity-40 pointer-events-none"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        fontSize: `${size}px`,
        animation: `floatUp ${10 + Math.random() * 10}s linear infinite`
      }}
    >
      ❤️
    </div>
  );
};

export const HeartBackground: React.FC = () => {
  const [hearts, setHearts] = useState<{ id: number; left: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 20,
      size: 10 + Math.random() * 30
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden -z-10 bg-gradient-to-br from-pink-50 to-rose-100">
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.1; }
          20% { opacity: 0.4; }
          100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
      {hearts.map(heart => (
        <Heart key={heart.id} {...heart} />
      ))}
    </div>
  );
};
