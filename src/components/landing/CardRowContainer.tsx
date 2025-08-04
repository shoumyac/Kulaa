'use client';

import React, { ReactNode, useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

interface CardContainerProps {
  children?: ReactNode;
  rowClassName?: string;
  title?: string;
  gap?: number;
  description?: string;
  titleFontSize?: number;
  titleFont?: string;
  titleGap?: number;
}

const CardRowContainer: React.FC<CardContainerProps> = ({
  children,
  title,
  rowClassName,
  gap = 16,
  description,
  titleFontSize = 20,
  titleFont = 'font-montserrat font-semibold',
  titleGap = 4,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [, setScrollPosition] = useState(0);
  const [showLeftButton, setShowLeftButton] = useState(false);
  const [showRightButton, setShowRightButton] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    if (
      scrollContainerRef.current &&
      scrollContainerRef.current.children.length > 0
    ) {
      const firstChild = scrollContainerRef.current.children[0] as HTMLElement;
      setCardWidth(firstChild.offsetWidth);
    }
  }, [children]);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      const checkOverflow = () => {
        const hasOverflow =
          scrollContainer.scrollWidth > scrollContainer.clientWidth;
        setHasOverflow(hasOverflow);
        setShowRightButton(hasOverflow);
      };

      const handleScroll = () => {
        const newScrollPosition = scrollContainer.scrollLeft;
        setScrollPosition(newScrollPosition);
        setShowLeftButton(newScrollPosition > 0);
        setShowRightButton(
          newScrollPosition <
            scrollContainer.scrollWidth - scrollContainer.clientWidth
        );
      };

      checkOverflow();

      window.addEventListener('resize', checkOverflow);
      scrollContainer.addEventListener('scroll', handleScroll);

      return () => {
        window.removeEventListener('resize', checkOverflow);
        scrollContainer.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount =
        direction === 'left' ? -(cardWidth + gap) : cardWidth + gap;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className={`flex justify-start flex-col gap-${titleGap} w-full`}>
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-start">
          <h3
            className={`text-contentPrimary text-[${titleFontSize}px] ${titleFont}`}
          >
            {title}
          </h3>
          {description && (
            <p className="text-contentSecondary text-sm font-montserrat font-normal">
              {description}
            </p>
          )}
        </div>
        {hasOverflow && (
          <div className="flex gap-2">
            {showLeftButton && (
              <button
                onClick={() => handleScroll('left')}
                className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
            )}
            {showRightButton && (
              <button
                onClick={() => handleScroll('right')}
                className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRightIcon className="w-6 h-6" />
              </button>
            )}
          </div>
        )}
      </div>
      <div
        ref={scrollContainerRef}
        className={cn(
          'flex flex-row items-start overflow-x-auto scrollbar-hide justify-start h-fit flex-nowrap w-full',
          rowClassName
        )}
        style={{ gap: `${gap}px` }}
      >
        {children}
      </div>
    </div>
  );
};

export default CardRowContainer;
