import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../ui/input';
import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import {
  useAddDish,
  useGetCuisines,
  useGetRestaurantsName,
} from '@/data/use-restaurant';

interface AddNewDishProps {
  onOpenChange: (open: boolean) => void;
  onAddNewRestaurant?: () => void; // Optional callback to open the AddNewRestaurant modal
}

// Define the validation schema using zod
const formSchema = z.object({
  dishName: z.string().min(1, 'Dish name is required'),
  restaurant: z.string().min(1, 'Restaurant is required'),
  tags: z.array(z.string()).min(1, 'At least one tag is required'),
  price: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AddNewDish({
  onOpenChange,
  onAddNewRestaurant,
}: AddNewDishProps) {
  const { data: restaurants } = useGetRestaurantsName();
  const { data: cuisines } = useGetCuisines();
  const { mutateAsync: addDish, isPending } = useAddDish();

  const [restaurantSearchTerm, setRestaurantSearchTerm] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [tagSearchTerm, setTagSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState<
    Array<{ id: string; tagName: string }>
  >([]);

  const restaurantDropdownRef = useRef<HTMLDivElement>(null);
  const tagDropdownRef = useRef<HTMLDivElement>(null);

  // Filter restaurants based on search term
  const filteredRestaurants =
    restaurants?.filter(
      (restaurant) =>
        restaurant.name
          .toLowerCase()
          .includes(restaurantSearchTerm.toLowerCase()) &&
        (!selectedRestaurant || restaurant.id !== selectedRestaurant.id)
    ) || [];

  // Filter cuisines based on search term
  const filteredCuisines =
    cuisines?.filter(
      (cuisine) =>
        cuisine.tagName.toLowerCase().includes(tagSearchTerm.toLowerCase()) &&
        !selectedTags.some((selected) => selected.id === cuisine.id)
    ) || [];

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dishName: '',
      restaurant: '',
      tags: [],
      price: '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    const dishData = {
      dishName: data.dishName,
      price: data.price || null,
      tags: data.tags,
      restaurantId: data.restaurant,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      await addDish(dishData);
      onOpenChange(false);
    } catch (error) {
      console.error('Error adding dish:', error);
    }
  };

  // Handle clicking outside of dropdowns to close them
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        restaurantDropdownRef.current &&
        !restaurantDropdownRef.current.contains(event.target as Node)
      ) {
        setRestaurantSearchTerm('');
      }

      if (
        tagDropdownRef.current &&
        !tagDropdownRef.current.contains(event.target as Node)
      ) {
        setTagSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle selecting a restaurant
  const handleSelectRestaurant = (restaurant: { id: string; name: string }) => {
    setSelectedRestaurant(restaurant);
    setRestaurantSearchTerm('');
  };

  // Handle adding a tag
  const handleAddTag = (tag: { id: string; tagName: string }) => {
    setSelectedTags([...selectedTags, tag]);
    setTagSearchTerm('');
  };

  // Handle removing a tag
  const handleRemoveTag = (tagId: string) => {
    setSelectedTags(selectedTags.filter((tag) => tag.id !== tagId));
  };

  return (
    <div className="pb-6 w-full bg-white rounded-t-3xl sm:rounded-2xl">
      <div className="flex justify-between items-center p-4 border-b">
        <button
          onClick={() => onOpenChange(false)}
          className="p-2 text-black rounded-full transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h2 className="text-lg font-semibold text-black">Add a Dish</h2>
        <div />
      </div>
      <div className="mt-6 px-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="dishName"
              className="block text-sm font-medium text-gray-700"
            >
              Dish Name
            </label>
            <Input
              id="dishName"
              placeholder="Dish Name"
              {...register('dishName')}
              className={`w-full ${errors.dishName ? 'border-red-500' : ''}`}
            />
            {errors.dishName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.dishName.message}
              </p>
            )}
          </div>

          <div className="space-y-2" ref={restaurantDropdownRef}>
            <label
              htmlFor="restaurant"
              className="block text-sm font-medium text-gray-700"
            >
              Search Restaurant
            </label>
            <div className="relative">
              {selectedRestaurant ? (
                <div className="flex flex-row border rounded-lg">
                  <p className="p-2.5 rounded-lg text-sm ml-0.5">
                    {selectedRestaurant.name}
                  </p>
                  <button
                    onClick={() => {
                      setSelectedRestaurant(null);
                      setValue('restaurant', '');
                    }}
                    className="ml-2 text-gray-500 hover:text-gray-800"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <Input
                  id="restaurantSearch"
                  placeholder="Enter restaurant name"
                  value={restaurantSearchTerm}
                  onChange={(e) => {
                    setRestaurantSearchTerm(e.target.value);
                    setSelectedRestaurant(null); // Clear selection when typing
                  }}
                  className={`w-full ${
                    errors.restaurant ? 'border-red-500' : ''
                  }`}
                />
              )}

              {/* Dropdown */}
              {restaurantSearchTerm &&
                filteredRestaurants.length > 0 &&
                !selectedRestaurant && (
                  <ul className="absolute z-10 w-full border mt-1 bg-white border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredRestaurants.map((restaurant) => (
                      <li
                        key={restaurant.id}
                        onClick={() => {
                          handleSelectRestaurant(restaurant);
                          setRestaurantSearchTerm(restaurant.name); // Fill input with selected name
                          setValue('restaurant', restaurant.id);
                        }}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {restaurant.name}
                      </li>
                    ))}
                  </ul>
                )}

              {/* No results message and add new restaurant button */}
              {restaurantSearchTerm &&
                filteredRestaurants.length === 0 &&
                !selectedRestaurant && (
                  <div className="flex items-center mt-1">
                    <p className="text-red-500 text-xs">Can't find it?</p>
                    <button
                      onClick={() => {
                        setRestaurantSearchTerm('');
                        if (onAddNewRestaurant) {
                          onAddNewRestaurant();
                        }
                      }}
                      className="ml-1 text-blue-500 text-xs hover:text-blue-800 font-semibold"
                    >
                      Add a new restaurant
                    </button>
                  </div>
                )}
            </div>

            {/* Hidden input for form validation */}
            <input type="hidden" {...register('restaurant')} />

            {errors.restaurant && (
              <p className="text-red-500 text-xs mt-1">
                {errors.restaurant.message}
              </p>
            )}
          </div>

          <div className="space-y-2" ref={tagDropdownRef}>
            <label
              htmlFor="tags"
              className="block text-sm font-medium text-gray-700"
            >
              Tags
            </label>
            <div className="relative">
              {/* Search input */}
              <Input
                id="tagSearch"
                placeholder="Search for Cuisines..."
                value={tagSearchTerm}
                onChange={(e) => setTagSearchTerm(e.target.value)}
                onFocus={() => setTagSearchTerm(tagSearchTerm)}
                className={`w-full ${errors.tags ? 'border-red-500' : ''}`}
              />

              {/* Dropdown */}
              {tagSearchTerm && filteredCuisines.length > 0 && (
                <ul className="absolute z-10 w-full border mt-1 bg-white border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredCuisines.map((cuisine) => (
                    <li
                      key={cuisine.id}
                      onClick={() => {
                        handleAddTag(cuisine);
                        setValue('tags', [
                          ...selectedTags.map((tag) => tag.tagName),
                          cuisine.tagName,
                        ]);
                      }}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {cuisine.tagName}
                    </li>
                  ))}
                </ul>
              )}

              {/* No results message */}
              {tagSearchTerm && filteredCuisines.length === 0 && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 shadow-lg rounded-md py-2 px-4 text-sm text-gray-500">
                  No tags found
                </div>
              )}

              {/* Selected tags */}
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedTags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-center gap-1 bg-purple-100 text-purple-800 px-2 py-1 rounded-md"
                  >
                    <span className="text-sm">{tag.tagName}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag.id)}
                      className="text-purple-800 hover:text-purple-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Hidden input for form validation */}
            <input type="hidden" {...register('tags')} />

            {errors.tags && (
              <p className="text-red-500 text-xs mt-1">{errors.tags.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="price"
              className="block text-sm font-medium text-gray-700"
            >
              Price
            </label>
            <Input
              id="price"
              placeholder="Price (Optional)"
              {...register('price')}
              className="w-full"
            />
          </div>

          <button
            disabled={isPending}
            type="submit"
            className={`w-full py-2 px-4 mt-6 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-md transition-colors float-right ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isPending ? 'Saving...' : 'Save Dish'}
          </button>
        </form>
      </div>
    </div>
  );
}
