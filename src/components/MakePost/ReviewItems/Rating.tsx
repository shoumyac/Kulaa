import DraggableSlider from '@/components/ui/DraggableSlider';

interface RatingProps {
  page: number;
  rating: number; // 0 - 5, precision: 0.1
  onChange: (value: number) => void;
}

const Rating: React.FC<RatingProps> = ({ page, rating, onChange }) => {
  const sliderMax = 50;
  const step = 1;

  // Map slider value to text
  const getSliderText = (value: number): string => {
    // const preciseValue = (value / 10).toFixed(1);
    if (value >= 48) return `Must Try`;
    if (value >= 45) return `Excellent`;
    if (value >= 37) return `Very Good`;
    if (value >= 30) return `Good`;
    if (value >= 25) return `Average`;
    if (value >= 20) return `Prefer Others`;
    if (value >= 15) return `Not Good`;
    if (value >= 10) return `Bad`;
    return `Inedible`;
  };

  return (
    <div className="mb-8 w-full">
      <label className="block text-gray-800 font-semibold mb-4 text-lg">
        {page === 1 ? 'Restaurant Rating' : 'Dish Rating'}
      </label>

      <div className="flex flex-col gap-4 items-center w-full">
        <span className="text-xl font-bold text-purple-600">
          {getSliderText(rating * 10)} {/* mapping precisely */}
        </span>

        {/* Draggable Slider */}
        <div className="w-full max-w-2xl px-4">
          <DraggableSlider
            value={rating * 10} // Convert initial value 0-5 to 0-50
            onChange={(value) => onChange(value / 10)}
            min={0}
            max={sliderMax}
            step={step}
          />
        </div>
      </div>
    </div>
  );
};

export default Rating;
