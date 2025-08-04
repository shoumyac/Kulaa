import { useState } from 'react';
import { saveRestaurant } from './postService';
import TagSearchBar from './TagSearchBar';

const AddRestaurant = () => {
  const [restaurantName, setRestaurantName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState<number | ''>(''); // Phone number state optional
  const [tags, setTags] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null); // Success message state

  // Validation errors
  const [errors, setErrors] = useState({
    restaurantName: '',
    address: '',
    email: '',
    phone: '',
    tags: '',
  });

  const resetForm = () => {
    setRestaurantName('');
    setAddress('');
    setEmail('');
    setPhone('');
    setTags([]);
    setErrors({
      restaurantName: '',
      address: '',
      email: '',
      phone: '',
      tags: '',
    });
  };

  const validateForm = () => {
    const newErrors: typeof errors = {
      restaurantName: '',
      address: '',
      email: '',
      phone: '',
      tags: '',
    };
    if (!restaurantName.trim())
      newErrors.restaurantName = 'Restaurant Name is required.';
    if (!address.trim()) newErrors.address = 'Address is required.';
    if (!email.trim()) newErrors.email = 'PostCode is required.';
    // if (!phone) newErrors.phone = "Phone number is required.";
    if (!phone) newErrors.phone = ''; // No error message for optional phone number
    if (tags.length === 0) newErrors.tags = 'At least one tag is required.';
    setErrors(newErrors);

    // Return true if there are no errors
    return Object.values(newErrors).every((error) => !error);
  };

  const handleAddRestaurant = async () => {
    if (!validateForm()) return; // Stop execution if validation fails

    const restaurantData = {
      name: restaurantName,
      address: address,
      email: email,
      phone: phone || undefined, // Send undefined if phone is empty,
      openingHours: [
        'Mon 11:00 AM - 9:00 PM',
        'Tue 11:00 AM - 9:00 PM',
        'Wed 11:00 AM - 9:00 PM',
        'Thu 11:00 AM - 9:00 PM',
        'Fri 11:00 AM - 9:00 PM',
      ],
      region: '64c1bf676fae7445a918b582',
      area: '64c1bf676fae7445a918b583',
      tags: tags,
    };

    try {
      await saveRestaurant(restaurantData);
      setSuccessMessage('Restaurant saved successfully!');
      resetForm();
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error) {
      console.error('Error saving restaurant:', error);
      setSuccessMessage('Failed to save restaurant. Please try again.');
      setTimeout(() => setSuccessMessage(null), 5000);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white font-poppins">
      {/* Input fields */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Restaurant Name
        </label>
        <input
          type="text"
          placeholder="Restaurant Name"
          value={restaurantName}
          onChange={(e) => setRestaurantName(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.restaurantName && (
          <p className="text-red-500 text-xs mt-1">{errors.restaurantName}</p>
        )}
      </div>

      {/* Google Maps integration in Future Implementation */}
      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Address
        </label>
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.address && (
          <p className="text-red-500 text-xs mt-1">{errors.address}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Post Code
        </label>
        <input
          type="text"
          placeholder="Post Code"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Phone
        </label>
        <input
          type="number"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
        />
        {errors.phone && (
          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
        )}
      </div>

      {/* Tags Selection */}
      <label className="block text-xs font-medium text-gray-700 mb-2">
        Cuisines
      </label>
      <TagSearchBar selectedTags={tags} setSelectedTags={setTags} />
      {errors.tags && (
        <p className="text-red-500 text-xs mt-1">{errors.tags}</p>
      )}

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
      <div className="flex justify-center mt-6 text-sm">
        <button
          onClick={handleAddRestaurant}
          className="text-purple-600 font-medium px-6 py-2 rounded-lg hover:text-purple-700 hover:underline"
        >
          Save Restaurant
        </button>
      </div>
    </div>
  );
};

export default AddRestaurant;
