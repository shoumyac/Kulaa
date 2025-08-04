/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react';
import { saveDish, getRestaurantData } from './postService';
import TagSearchBar from './TagSearchBar';

const AddDish = () => {
  const [dishName, setDishName] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [tags, setTags] = useState<string[]>([]);
  const [restaurantName, setRestaurantName] = useState('');
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [restaurantOptions, setRestaurantOptions] = useState<
    { id: string; name: string }[]
  >([]);
  const [filteredOptions, setFilteredOptions] = useState<
    { id: string; name: string }[]
  >([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Validation errors
  const [errors, setErrors] = useState({
    dishName: '',
    tags: '',
    restaurant: '',
  });

  useEffect(() => {
    // Fetch all restaurant names on component mount
    const fetchRestaurantNames = async () => {
      try {
        const restaurantData = await getRestaurantData();
        setRestaurantOptions(restaurantData);
      } catch (error) {
        console.error('Error fetching restaurant names:', error);
      }
    };

    fetchRestaurantNames();
  }, []);

  const resetForm = () => {
    setDishName('');
    setPrice('');
    setTags([]);
    setRestaurantName('');
    setRestaurantId(null);
    setFilteredOptions([]);
    setErrors({ dishName: '', tags: '', restaurant: '' });
  };

  const validateForm = () => {
    const newErrors: typeof errors = { dishName: '', tags: '', restaurant: '' };
    if (!dishName.trim()) newErrors.dishName = 'Dish Name is required.';
    if (tags.length === 0) newErrors.tags = 'At least one tag is required.';
    if (!restaurantId)
      newErrors.restaurant = 'Restaurant selection is required.';
    setErrors(newErrors);

    // Return true if there are no errors
    return Object.values(newErrors).every((error) => !error);
  };

  const handleAddDish = async () => {
    if (!validateForm()) return;

    const dishData = {
      dishName: dishName,
      price: price || null, // Optional price
      tags: tags,
      restaurantId: restaurantId, // Selected restaurant ID
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    try {
      const response = await saveDish(dishData);
      if (response && response.code === 200) {
        // Verify the success code from the API
        setSuccessMessage('Dish saved successfully!');
        resetForm();
      } else {
        throw new Error(response.message || 'Failed to save dish.');
      }
    } catch (error: any) {
      console.error('Error saving dish:', error);
      setSuccessMessage(
        error.message || 'Failed to save dish. Please try again.'
      );
    } finally {
      setTimeout(() => setSuccessMessage(null), 5000);
    }
  };

  const handleRestaurantSearch = (query: string) => {
    setRestaurantName(query);
    if (!query.trim()) {
      setFilteredOptions([]);
      return;
    }

    // Filter restaurant options based on query
    const filtered = restaurantOptions.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredOptions(filtered);
  };

  const handleRestaurantSelect = (restaurant: { id: string; name: string }) => {
    setRestaurantName(restaurant.name);
    setRestaurantId(restaurant.id);
    setFilteredOptions([]);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white font-poppins">
      {/* Dish Name */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Dish Name
        </label>
        <input
          type="text"
          placeholder="Dish Name"
          value={dishName}
          onChange={(e) => setDishName(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.dishName && (
          <p className="text-red-500 text-xs mt-1">{errors.dishName}</p>
        )}
      </div>

      {/* Restaurant Selection */}
      <div className="mb-4 relative">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Search Restaurant
        </label>
        <input
          type="text"
          placeholder="Search for a restaurant"
          value={restaurantName}
          onChange={(e) => handleRestaurantSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.restaurant && (
          <p className="text-red-500 text-xs mt-1">{errors.restaurant}</p>
        )}
        {filteredOptions.length > 0 && (
          <ul className="absolute mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-40 overflow-y-auto z-10">
            {filteredOptions.map((option) => (
              <li
                key={option.id}
                className="p-2 text-gray-500 hover:text-black hover:bg-purple-100 cursor-pointer"
                onClick={() => handleRestaurantSelect(option)}
              >
                {option.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tags Selection */}
      <label className="block text-xs font-medium text-gray-700 mb-2">
        Tags
      </label>
      <TagSearchBar selectedTags={tags} setSelectedTags={setTags} />
      {errors.tags && (
        <p className="text-red-500 text-xs mt-1">{errors.tags}</p>
      )}

      {/* Price */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Price
        </label>
        <input
          type="number"
          placeholder="Price (Optional)"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
      </div>

      {/* Success Message */}
      {successMessage && (
        <p
          className={`mt-4 text-sm font-medium ${
            successMessage.includes('successfully')
              ? 'text-green-500'
              : 'text-red-500'
          }`}
        >
          {successMessage}
        </p>
      )}

      {/* Save Button */}
      <div className="flex justify-end mt-6 text-sm">
        <button
          onClick={handleAddDish}
          className="text-purple-600 font-medium px-6 py-2 rounded-lg hover:text-purple-700 hover:underline"
        >
          Save Dish
        </button>
      </div>
    </div>
  );
};

export default AddDish;
