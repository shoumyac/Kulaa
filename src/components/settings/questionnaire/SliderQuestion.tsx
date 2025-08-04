import React from 'react';

interface SliderQuestionProps {
  label: string;
  value: number;
  onChange: (newValue: number) => void;
  description?: string; // e.g. "Never → Weekly → Daily"
}

const SliderQuestion: React.FC<SliderQuestionProps> = ({
  label,
  value,
  onChange,
  description,
}) => {
  const labels = description ? description.split('→').map((s) => s.trim()) : [];

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium mb-2">{label}</label>
      <div className="mt-2">
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        {labels.length > 0 && (
          <div className="flex justify-between mt-1 text-sm text-gray-400">
            {labels.map((text, idx) => (
              <span key={idx}>{text}</span>
            ))}
          </div>
        )}
        <div className="text-right text-xs text-gray-500">
          Current: {value.toFixed(1)}
        </div>
      </div>
    </div>
  );
};

export default SliderQuestion;
