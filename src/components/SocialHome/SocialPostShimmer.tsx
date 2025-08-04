'use client';

import React from 'react';

export const ShimmerDiv: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded ${className || ''}`}
  />
);

const SocialPostShimmer: React.FC = () => {
  return (
    <div className="w-full lg:w-1/2 mx-auto bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between py-3">
        <div className="flex items-center space-x-3">
          <ShimmerDiv className="w-8 h-8 rounded-full" />
          <div>
            <div className="flex items-center space-x-2">
              <ShimmerDiv className="h-4 w-24" />
              <ShimmerDiv className="h-3 w-8" />
            </div>
            <ShimmerDiv className="h-3 w-32 mt-1" />
          </div>
        </div>
        <ShimmerDiv className="h-6 w-16" />
      </div>

      {/* Main Image */}
      <div className="relative">
        <ShimmerDiv className="w-full h-[55vh]" />

        {/* Rating Badge */}
        <div className="absolute bottom-8 right-5 text-white text-xs space-y-2">
          <ShimmerDiv className="h-6 w-16" />
          <ShimmerDiv className="h-6 w-24" />
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
          <ShimmerDiv className="h-2 w-5" />
          <ShimmerDiv className="h-2 w-2" />
          <ShimmerDiv className="h-2 w-2" />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center items-center px-4 py-3">
        <div className="flex space-x-16">
          <div className="flex flex-col items-center">
            <ShimmerDiv className="h-6 w-6" />
            <ShimmerDiv className="h-3 w-8 mt-1" />
          </div>
          <div className="flex flex-col items-center">
            <ShimmerDiv className="h-6 w-6" />
            <ShimmerDiv className="h-3 w-8 mt-1" />
          </div>
          <div className="flex flex-col items-center">
            <ShimmerDiv className="h-6 w-6" />
            <ShimmerDiv className="h-3 w-8 mt-1" />
          </div>
          <div className="flex flex-col items-center">
            <ShimmerDiv className="h-6 w-6" />
            <ShimmerDiv className="h-3 w-8 mt-1" />
          </div>
        </div>
      </div>

      {/* Restaurant Info & Caption */}
      <div className="px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShimmerDiv className="h-5 w-32" />
            <div className="flex items-center space-x-1">
              <ShimmerDiv className="h-4 w-4" />
              <ShimmerDiv className="h-4 w-8" />
            </div>
          </div>
          <ShimmerDiv className="h-8 w-20 rounded" />
        </div>
        <ShimmerDiv className="h-3 w-40 mt-1 mb-6" />
        <div className="mt-2 space-y-2">
          <ShimmerDiv className="h-4 w-full" />
          <ShimmerDiv className="h-4 w-full" />
          <ShimmerDiv className="h-4 w-2/3" />
        </div>
      </div>

      {/* Comments */}
      <div className="space-y-4 mt-5 px-4">
        {[1, 2].map((index) => (
          <div key={index} className="flex space-x-3">
            <ShimmerDiv className="w-8 h-8 rounded-full flex-shrink-0" />
            <div className="w-full">
              <div className="flex items-center space-x-2">
                <ShimmerDiv className="h-4 w-24" />
                <ShimmerDiv className="h-3 w-8" />
              </div>
              <ShimmerDiv className="h-4 w-full mt-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Comment Input */}
      <div className="mt-4 pb-4 px-4">
        <ShimmerDiv className="h-8 w-full" />
      </div>
    </div>
  );
};

export default SocialPostShimmer;
