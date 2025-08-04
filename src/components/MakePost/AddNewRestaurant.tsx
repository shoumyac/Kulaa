import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../ui/input';
import { useAddRestaurant, useGetCuisines } from '@/data/use-restaurant';
import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface AddNewRestaurantProps {
  onOpenChange: (open: boolean) => void;
}

// Define the validation schema using zod
const formSchema = z.object({
  restaurantName: z.string().min(1, 'Restaurant name is required'),
  address: z.string().min(1, 'Address is required'),
  postCode: z.string().min(1, 'Post code is required'),
  phone: z.string().min(1, 'Phone number is required'),
  cuisines: z.array(z.string()).min(1, 'At least one cuisine is required'),
});

type FormValues = z.infer<typeof formSchema>;

export default function AddNewRestaurant({
  onOpenChange,
}: AddNewRestaurantProps) {
  const { data: cuisines } = useGetCuisines();
  const { mutateAsync: addRestaurant, isPending } = useAddRestaurant();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisines, setSelectedCuisines] = useState<
    Array<{ id: string; tagName: string }>
  >([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter cuisines based on search term
  const filteredCuisines =
    cuisines?.filter(
      (cuisine) =>
        cuisine.tagName.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !selectedCuisines.some((selected) => selected.id === cuisine.id)
    ) || [];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      restaurantName: '',
      address: '',
      postCode: '',
      phone: '',
      cuisines: [],
    },
  });

  const onSubmit = async (data: FormValues) => {
    const restaurantData = {
      name: data.restaurantName,
      address: data.address,
      email: data.postCode,
      phone: data.phone || undefined, // Send undefined if phone is empty,
      openingHours: [
        'Mon 11:00 AM - 9:00 PM',
        'Tue 11:00 AM - 9:00 PM',
        'Wed 11:00 AM - 9:00 PM',
        'Thu 11:00 AM - 9:00 PM',
        'Fri 11:00 AM - 9:00 PM',
      ],
      region: '64c1bf676fae7445a918b582',
      area: '64c1bf676fae7445a918b583',
      tags: data.cuisines,
    };

    try {
      await addRestaurant(restaurantData);
      onOpenChange(false);
      reset();
      setSelectedCuisines([]);
      setSearchTerm('');
    } catch (error) {
      console.error('Error adding restaurant:', error);
    }
  };

  // Handle clicking outside of dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        // Close dropdown by clearing search
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Update form value when selected cuisines change
  useEffect(() => {
    const cuisineIds = selectedCuisines.map((cuisine) => cuisine.id);
    setValue('cuisines', cuisineIds);
  }, [selectedCuisines, setValue]);

  // Handle adding a cuisine
  const handleAddCuisine = (cuisine: { id: string; tagName: string }) => {
    setSelectedCuisines([...selectedCuisines, cuisine]);
    setSearchTerm('');
  };

  // Handle removing a cuisine
  const handleRemoveCuisine = (cuisineId: string) => {
    setSelectedCuisines(
      selectedCuisines.filter((cuisine) => cuisine.id !== cuisineId)
    );
  };

  return (
    <div className="pb-6 w-full  bg-white rounded-t-3xl sm:rounded-2xl">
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
        <h2 className="text-lg font-semibold text-black">Add New Restaurant</h2>
        <div />
      </div>
      <div className="mt-6 px-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="restaurantName"
              className="block text-sm font-medium text-gray-700"
            >
              Restaurant Name
            </label>
            <Input
              id="restaurantName"
              placeholder="Restaurant Name"
              {...register('restaurantName')}
              className={`w-full ${
                errors.restaurantName ? 'border-red-500' : ''
              }`}
            />
            {errors.restaurantName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.restaurantName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="address"
              className="block text-sm font-medium text-gray-700"
            >
              Address
            </label>
            <Input
              id="address"
              placeholder="Address"
              {...register('address')}
              className={`w-full ${errors.address ? 'border-red-500' : ''}`}
            />
            {errors.address && (
              <p className="text-red-500 text-xs mt-1">
                {errors.address.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="postCode"
              className="block text-sm font-medium text-gray-700"
            >
              Post Code
            </label>
            <Input
              id="postCode"
              placeholder="Post Code"
              {...register('postCode')}
              className={`w-full ${errors.postCode ? 'border-red-500' : ''}`}
            />
            {errors.postCode && (
              <p className="text-red-500 text-xs mt-1">
                {errors.postCode.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone
            </label>
            <Input
              id="phone"
              placeholder="Phone"
              {...register('phone')}
              className={`w-full ${errors.phone ? 'border-red-500' : ''}`}
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="space-y-2" ref={dropdownRef}>
            <label
              htmlFor="cuisines"
              className="block text-sm font-medium text-gray-700"
            >
              Cuisines
            </label>
            <div className="relative">
              {/* Search input */}
              <Input
                id="cuisineSearch"
                placeholder="Search for Cuisines..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                onFocus={() => setSearchTerm(searchTerm)}
                className={`w-full ${errors.cuisines ? 'border-red-500' : ''}`}
              />

              {/* Dropdown */}
              {searchTerm && cuisines && filteredCuisines.length > 0 && (
                <ul className="absolute z-10 w-full border mt-1 bg-white border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {filteredCuisines.map((cuisine) => (
                    <li
                      key={cuisine.id}
                      onClick={() => handleAddCuisine(cuisine)}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {cuisine.tagName}
                    </li>
                  ))}
                </ul>
              )}

              {/* No results message */}
              {searchTerm && filteredCuisines.length === 0 && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 shadow-lg rounded-md py-2 px-4 text-sm text-gray-500">
                  No cuisines found
                </div>
              )}

              {/* Selected cuisines tags */}
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedCuisines.map((cuisine) => (
                  <div
                    key={cuisine.id}
                    className="flex items-center gap-1 bg-purple-100 text-purple-800 px-2 py-1 rounded-md"
                  >
                    <span className="text-sm">{cuisine.tagName}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCuisine(cuisine.tagName)}
                      className="text-purple-800 hover:text-purple-900"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Hidden input for form validation */}
            <input type="hidden" {...register('cuisines')} />

            {errors.cuisines && (
              <p className="text-red-500 text-xs mt-1">
                {errors.cuisines.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-2 px-4 mt-6 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-md transition-colors"
          >
            {isPending ? 'Saving...' : 'Save Restaurant'}
          </button>
        </form>
      </div>
    </div>
  );
}
