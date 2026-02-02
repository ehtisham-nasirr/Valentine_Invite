
import React, { useState, useCallback, useRef, useEffect } from 'react';

interface RunawayButtonProps {
  label: string;
  className?: string;
}

export const RunawayButton: React.FC<RunawayButtonProps> = ({ label, className }) => {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isFixed, setIsFixed] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isMoving = useRef(false);

  const moveButton = useCallback(() => {
    // We allow the move logic to trigger, but we throttle the actual calculation 
    // unless it's the very first move to 'fixed' state.
    if (isMoving.current && isFixed) return;
    
    isMoving.current = true;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const padding = 120; // Margin to keep button away from screen edges

    // Transition from layout position to fixed coordinates on first move
    if (!isFixed && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const currentX = rect.left + rect.width / 2;
      const currentY = rect.top + rect.height / 2;
      
      setPosition({ x: currentX, y: currentY });
      setIsFixed(true);

      // Execute the actual jump after a tiny delay so the transition is visible
      setTimeout(() => {
        const newX = Math.random() * (windowWidth - padding * 2) + padding;
        const newY = Math.random() * (windowHeight - padding * 2) + padding;
        setPosition({ x: newX, y: newY });
        
        setTimeout(() => {
            isMoving.current = false;
        }, 400);
      }, 20);
      return;
    }

    // Standard runaway movement
    const newX = Math.random() * (windowWidth - padding * 2) + padding;
    const newY = Math.random() * (windowHeight - padding * 2) + padding;

    setPosition({ x: newX, y: newY });

    // Cooldown ensures the animation is smooth and paced
    setTimeout(() => {
      isMoving.current = false;
    }, 450); 
  }, [isFixed]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current) return;
      
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );

      // Threshold: 85px provides a generous lead for the button to escape
      if (distance < 85) {
        moveButton();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [moveButton]);

  const style: React.CSSProperties = isFixed && position
    ? {
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        // Smooth, bouncy curve for a playful feel
        transition: 'all 0.7s cubic-bezier(0.23, 1, 0.32, 1)',
        zIndex: 100,
        transform: 'translate(-50%, -50%)',
        // Block all interactions while moving so it can't be "caught"
        pointerEvents: isMoving.current ? 'none' : 'auto',
      } 
    : {
        transition: 'all 0.5s ease',
      };

  const handleAttempt = (e: React.MouseEvent | React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    moveButton();
  };

  return (
    <>
      {/* 
          Placeholder div prevents the layout from collapsing 
          when the button switches to fixed positioning 
      */}
      {isFixed && (
        <div className="inline-block px-8 py-3 invisible pointer-events-none">
          {label}
        </div>
      )}
      <button
        ref={buttonRef}
        onMouseEnter={moveButton}
        onMouseDown={handleAttempt}
        onPointerDown={handleAttempt}
        onClick={handleAttempt}
        style={style}
        // Removed scale effect to make it feel entirely uninteractable
        className={`px-8 py-3 bg-slate-100 text-slate-500 rounded-full font-semibold shadow-md border border-slate-200 select-none whitespace-nowrap animate-pop-in cursor-default ${className} ${isFixed ? '' : 'relative'}`}
      >
        {label}
      </button>
    </>
  );
};
