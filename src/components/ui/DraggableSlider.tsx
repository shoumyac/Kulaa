'use client';

import React, { useRef, useEffect, useCallback } from 'react';

interface DraggableSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

const DraggableSlider: React.FC<DraggableSliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 50,
  step = 1,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    isDragging.current = true;
    e.preventDefault();
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleMouseUp);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current || !sliderRef.current) return;
      const slider = sliderRef.current;
      const rect = slider.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
      const newValue =
        Math.round(((x / rect.width) * (max - min)) / step) * step + min;
      onChange(newValue);
    },
    [max, min, onChange, step]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging.current || !sliderRef.current) return;
      const slider = sliderRef.current;
      const rect = slider.getBoundingClientRect();
      const touch = e.touches[0];
      const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
      const newValue =
        Math.round(((x / rect.width) * (max - min)) / step) * step + min;
      onChange(newValue);
    },
    [max, min, onChange, step]
  );

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleMouseUp);
  }, [handleMouseMove, handleTouchMove]);

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove]);

  const percentage = ((value - min) / (max - min)) * 100;
  const tooltipValue = (value / 10).toFixed(1); // 0.0 - 5.0

  return (
    <div className="relative h-14 w-full" ref={sliderRef}>
      {/* Slider Background */}
      <div className="absolute bottom-0 h-8 w-full">
        <div
          className="absolute inset-y-0 right-0 rounded-full bg-gray-300 h-1/2"
          style={{ width: `${100 - percentage}%` }}
        />
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-purple-500 h-1/2"
          style={{ width: `${percentage}%` }}
        />
        {/* Draggable Thumb */}
        <div
          className="absolute bottom-0 rounded-full bg-purple-500 size-8 border cursor-pointer"
          style={{ left: `${percentage}%`, transform: 'translate(-50%, 50%)' }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        />
        {/* Tooltip */}
        <div
          className="absolute bottom-full mb-2 transform -translate-x-1/2"
          style={{ left: `${percentage}%` }}
        >
          <div className="relative bg-purple-500 text-white px-2 py-1 rounded-full text-xs">
            {tooltipValue} {/*  0.0 - 5.0 */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-t-purple-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DraggableSlider;
