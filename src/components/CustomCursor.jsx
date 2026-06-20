import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHidden, setIsHidden] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
      setIsTouchDevice(isTouch);
      if (isTouch) {
        document.body.classList.remove('use-custom-cursor');
      } else {
        document.body.classList.add('use-custom-cursor');
      }
    };
    checkTouch();

    const handleMouseMove = (e) => {
      setIsHidden(false);
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.body.classList.remove('use-custom-cursor');
    };
  }, []);

  // Smooth trailing effect for the ring
  useEffect(() => {
    if (isTouchDevice || isHidden) return;

    let animId;
    const followCursor = () => {
      setRingPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        // Ease factor (0.15 for smooth drag)
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animId = requestAnimationFrame(followCursor);
    };

    animId = requestAnimationFrame(followCursor);
    return () => cancelAnimationFrame(animId);
  }, [position, isTouchDevice, isHidden]);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('.interactive-card') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('.interactive-chip');

      if (isInteractive) {
        document.body.classList.add('hover-active');
      } else {
        document.body.classList.remove('hover-active');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('hover-active');
    };
  }, [isTouchDevice]);

  if (isTouchDevice || isHidden) return null;

  return (
    <>
      {/* Small inner dot */}
      <div
        className={`custom-cursor`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Outer trailing ring */}
      <div
        className={`custom-cursor-ring`}
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
        }}
      />
    </>
  );
};

export default CustomCursor;
