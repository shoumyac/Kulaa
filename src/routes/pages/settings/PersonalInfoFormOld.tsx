import { useState, useEffect } from 'react';
import PhoneInput from 'react-phone-number-input';
import { MultiValue } from 'react-select';
import AsyncSelect from 'react-select/async';
import 'react-phone-number-input/style.css';
import {
  NationalityTag,
  filterNationalities,
} from '../../../data/nationalities';
import {
  getUser,
  updateUser,
  UpdateUserRequest,
} from '../../../config/UserAPI';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

interface FormData {
  email: string;
  phone: string;
  countryCode: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  nationalities: NationalityTag[];
  gender: string;
  birthday: string;
}

const PersonalInfoForm = () => {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    phone: '',
    countryCode: '+44',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
    },
    nationalities: [],
    gender: 'Prefer not to say',
    birthday: '',
  });

  const [initialFormData, setInitialFormData] = useState<FormData>({
    email: '',
    phone: '',
    countryCode: '+44',
    address: {
      street: '',
      city: '',
      state: '',
      postalCode: '',
      country: '',
    },
    nationalities: [],
    gender: 'Prefer not to say',
    birthday: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    phone: '',
    birthday: '',
  });

  const [isLoading, setIsLoading] = useState(true);
  const [updateMessage, setUpdateMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          console.error('No user ID found in localStorage');
          return;
        }

        const response = await getUser(userId);
        if (response.code === 200 && typeof response.data !== 'string') {
          const userData = response.data;
          const newFormData = {
            email: userData.email || '',
            phone: userData.phoneNumber || '',
            countryCode: '+44',
            address: {
              street: userData.address?.street || '',
              city: userData.address?.city || '',
              state: userData.address?.state || '',
              postalCode: userData.address?.postalCode || '',
              country: userData.address?.country || '',
            },
            nationalities:
              userData.nationality?.map((name) => ({ id: name, name })) || [],
            gender: userData.gender || 'Prefer not to say',
            birthday: userData.birthday
              ? new Date(userData.birthday).toLocaleDateString('en-GB')
              : '',
          };
          setFormData(newFormData);
          setInitialFormData(newFormData);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const fetchNationalitySuggestions = async (inputValue: string) => {
    return filterNationalities(inputValue);
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value,
      },
    }));
  };

  const handlePhoneChange = (value: string | undefined) => {
    setFormData((prev) => ({
      ...prev,
      phone: value || '',
    }));
    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: '',
      }));
    }
  };

  const handleNationalityChange = (
    selectedOptions: MultiValue<NationalityTag>
  ) => {
    setFormData((prev) => ({
      ...prev,
      nationalities: selectedOptions ? [...selectedOptions] : [],
    }));
  };

  const handleBirthdayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value) {
      // Convert YYYY-MM-DD to DD/MM/YYYY
      const [year, month, day] = value.split('-');
      const formattedDate = `${day}/${month}/${year}`;
      setFormData((prev) => ({
        ...prev,
        birthday: formattedDate,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        birthday: '',
      }));
    }
    if (errors.birthday) {
      setErrors((prev) => ({
        ...prev,
        birthday: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      email: '',
      phone: '',
      birthday: '',
    };

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (formData.birthday && !/^\d{2}\/\d{2}\/\d{4}$/.test(formData.birthday)) {
      newErrors.birthday = 'Please enter a valid date in DD/MM/YYYY format';
    }

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => !error);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        throw new Error('No user ID found');
      }

      const updateData: UpdateUserRequest = {
        id: userId,
      };

      if (formData.email !== initialFormData.email) {
        updateData.email = formData.email;
      }
      if (formData.phone !== initialFormData.phone) {
        updateData.phoneNumber = formData.phone;
      }
      if (formData.gender !== initialFormData.gender) {
        updateData.gender = formData.gender;
      }
      if (formData.birthday !== initialFormData.birthday) {
        const [day, month, year] = formData.birthday.split('/');
        updateData.birthday = `${year}-${month}-${day}`;
      }

      const currentNationalities = formData.nationalities.map((n) => n.name);
      const initialNationalities = initialFormData.nationalities.map(
        (n) => n.name
      );
      if (
        JSON.stringify(currentNationalities) !==
        JSON.stringify(initialNationalities)
      ) {
        updateData.nationality = currentNationalities;
      }

      const addressChanged = Object.keys(formData.address).some(
        (key) =>
          formData.address[key as keyof typeof formData.address] !==
          initialFormData.address[key as keyof typeof initialFormData.address]
      );

      if (addressChanged) {
        updateData.address = formData.address;
      }

      if (Object.keys(updateData).length > 1) {
        const response = await updateUser(updateData);
        if (response.code === 200) {
          setUpdateMessage({
            type: 'success',
            text: 'Profile updated successfully!',
          });
          setInitialFormData(formData);
        } else {
          throw new Error(response.message);
        }
      } else {
        setUpdateMessage({ type: 'info', text: 'No changes were made.' });
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setUpdateMessage({
        type: 'error',
        text: 'Failed to update profile. Please try again.',
      });
    } finally {
      setTimeout(() => setUpdateMessage(null), 3000);
    }
  };

  if (isLoading) {
    return (
      <SettingsPageLayout activeTab="personal-info">
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#7C3AED]"></div>
        </div>
      </SettingsPageLayout>
    );
  }

  return (
    <SettingsPageLayout activeTab="personal-info">
      <div className="w-full">
        <div className="mb-8">
          <h1 className="text-xl font-medium text-gray-700 mb-2">
            Personal information
          </h1>
          <p className="text-gray-500 text-sm">
            Provide your personal information, even if the account is used for a
            business, a pet or something else. This won't be a part of your
            public profile.
          </p>
        </div>

        {updateMessage && (
          <div
            className={`mb-4 p-3 rounded-md ${updateMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
          >
            {updateMessage.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Email */}
            <div className="flex items-center">
              <label
                htmlFor="email"
                className="w-1/3 text-gray-700 font-medium"
              >
                Email
              </label>
              <div className="w-2/3">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Phone with Country Code */}
            <div className="flex items-center">
              <label
                htmlFor="phone"
                className="w-1/3 text-gray-700 font-medium"
              >
                Phone number
              </label>
              <div className="w-2/3">
                <div
                  className={`border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded`}
                >
                  <PhoneInput
                    international
                    defaultCountry="GB"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="!w-full"
                    inputClassName="!w-full px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Address Fields */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label
                  htmlFor="street"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Street
                </label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={formData.address.street}
                  onChange={handleAddressChange}
                  placeholder="Street address"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="city"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.address.city}
                  onChange={handleAddressChange}
                  placeholder="City"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="state"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  State
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.address.state}
                  onChange={handleAddressChange}
                  placeholder="State/Province"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="postalCode"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Postal Code
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.address.postalCode}
                  onChange={handleAddressChange}
                  placeholder="Postal Code"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
              <div className="flex items-center">
                <label
                  htmlFor="country"
                  className="w-1/3 text-gray-700 font-medium"
                >
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.address.country}
                  onChange={handleAddressChange}
                  placeholder="Country"
                  className="w-2/3 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                />
              </div>
            </div>

            {/* Nationality with Tags */}
            <div className="flex items-start">
              <label
                htmlFor="nationality"
                className="w-1/3 text-gray-700 font-medium pt-2"
              >
                Nationality
              </label>
              <div className="w-2/3">
                <AsyncSelect
                  isMulti
                  isClearable
                  isSearchable
                  name="nationalities"
                  value={formData.nationalities}
                  onChange={handleNationalityChange}
                  loadOptions={fetchNationalitySuggestions}
                  getOptionLabel={(option: NationalityTag) => option.name}
                  getOptionValue={(option: NationalityTag) => option.name}
                  placeholder="Type to search nationalities..."
                  className="react-select-container"
                  classNamePrefix="react-select"
                  styles={{
                    control: (base) => ({
                      ...base,
                      borderColor: '#E5E7EB',
                      '&:hover': {
                        borderColor: '#8A3FFC',
                      },
                    }),
                    multiValue: (base) => ({
                      ...base,
                      backgroundColor: 'rgba(138, 63, 252, 0.1)',
                    }),
                    multiValueLabel: (base) => ({
                      ...base,
                      color: '#8A3FFC',
                    }),
                    multiValueRemove: (base) => ({
                      ...base,
                      color: '#8A3FFC',
                      ':hover': {
                        backgroundColor: 'rgba(138, 63, 252, 0.2)',
                        color: '#9B51E0',
                      },
                    }),
                  }}
                />
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center">
              <label
                htmlFor="gender"
                className="w-1/3 text-gray-700 font-medium"
              >
                Gender
              </label>
              <div className="relative w-2/3">
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="appearance-none w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]"
                >
                  <option>Prefer not to say</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Birthday */}
            <div className="flex items-center">
              <label
                htmlFor="birthday"
                className="w-1/3 text-gray-700 font-medium"
              >
                Birthday
              </label>
              <div className="w-2/3">
                <input
                  type="date"
                  id="birthday"
                  name="birthday"
                  value={
                    formData.birthday
                      ? formData.birthday.split('/').reverse().join('-')
                      : ''
                  }
                  onChange={handleBirthdayChange}
                  className={`w-full px-3 py-2 border ${errors.birthday ? 'border-red-500' : 'border-gray-300'} rounded focus:outline-none focus:ring-1 focus:ring-[#8A3FFC]`}
                />
                {errors.birthday && (
                  <p className="text-red-500 text-sm mt-1">{errors.birthday}</p>
                )}
              </div>
            </div>
          </div>

          {/* Update Button */}
          <div className="mt-8 flex justify-center">
            <button
              type="submit"
              className="bg-[#8A3FFC] hover:bg-[#9B51E0] text-white font-medium py-3 px-12 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8A3FFC] focus:ring-opacity-50 transition duration-200"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </SettingsPageLayout>
  );
};

export default PersonalInfoForm;
