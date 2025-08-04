import { Star, ThumbsUp } from 'lucide-react';

export default function FoodItemCard() {
  return (
    <div className="p-6 bg-white rounded-3xl border ">
      <div className="flex justify-between">
        <div className="flex flex-col justify-between">
          {/* Rating Badge */}
          <div className="flex items-center bg-purple-500 text-white px-3 py-1 rounded-full w-fit">
            <Star className="w-4 h-4 fill-white mr-1" />
            <span className="text-sm">4.9</span>
          </div>

          {/* Food Title and Indicators */}
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text font-semibold">Mie Gacoan</h2>
              <div className="flex items-center justify-center w-8 h-6 border border-green-300 rounded-full">
                <span className="text-green-600 font-medium text-sm">V</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-red-500">🌶️</span>
                <span className="text-red-500">🌶️</span>
                <span className="text-gray-300">🌶️</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm ">Sweet & spicy noodle</p>
          </div>

          {/* Price */}
          <p className="text font-semibold ">$14.99</p>

          {/* User Ratings */}
          <div className="flex space-x-3 ">
            <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-full">
              <div className="w-6 h-6 rounded-full overflow-hidden">
                <img
                  width={32}
                  height={32}
                  className="object-cover bg-gray-200"
                />
              </div>
              <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
              <span className="text-sm text-gray-500">4.9</span>
            </div>

            <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-full">
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <img
                  width={32}
                  height={32}
                  className="object-cover bg-gray-200"
                />
              </div>
              <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
              <span className="text-sm text-gray-500">4.9</span>
            </div>
          </div>
        </div>

        {/* Food Image */}
        <div className="relative">
          <div className="absolute -top-2 -right-2 z-10">
            <div className="bg-purple-500 p-2 rounded-full">
              <ThumbsUp className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="w-[148px] h-[148px] rounded-lg overflow-hidden bg-slate-300">
            <img
              alt="Mie Gacoan - Sweet & spicy noodle"
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
