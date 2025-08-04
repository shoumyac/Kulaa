import { useState, useEffect, ChangeEvent, useRef } from 'react';
import DraggableSlider from '../ui/DraggableSlider';
import { Upload, Edit3, X } from 'lucide-react'; // Added Edit3 // Added X for remove image
import Cropper, { ReactCropperElement } from 'react-cropper';
import 'cropperjs/dist/cropper.css';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useGetDishesByRestaurant,
  useGetRestaurantsName,
  usePostReview,
} from '@/data/use-restaurant';
import AddNewRestaurant from './AddNewRestaurant';
import AddNewDish from './AddNewDish';
import { useGetProfileByUserId } from '@/data/use-user';
import useAuthStore from '@/stores/use-auth-store';

interface PostCreationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Restaurant {
  id: string;
  name: string;
}

interface Dish {
  id: string;
  name: string;
}

interface DishReview {
  id: string; // for unique key
  rating: number; // 0-5 scale
  selectedDish: Dish | null;
  searchTerm: string;
  filteredDishes: Dish[];
}

const getSliderText = (value: number): string => {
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

// Define the validation schema using zod
const formSchema = z.object({
  rating: z.number().min(0).max(5),
  caption: z.string().max(2200, 'Caption must be less than 2200 characters'),
  restaurantName: z.string().min(1, 'Restaurant name is required'),
  dishReviews: z.array(
    z.object({
      id: z.string(),
      rating: z.number().min(0).max(5),
      dishName: z.string().min(1, 'Dish name is required'),
    })
  ),
});

type FormValues = z.infer<typeof formSchema>;

export default function PostCreationModal({
  open,
  onOpenChange,
}: PostCreationModalProps) {
  const { user } = useAuthStore();
  const { data: profileData } = useGetProfileByUserId(user?.userId);
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<Restaurant | null>(null);

  const [isAddNewRestaurantOpen, setIsAddNewRestaurantOpen] = useState(false);
  const [isAddNewDishOpen, setIsAddNewDishOpen] = useState(false);

  const { data: restaurants } = useGetRestaurantsName();
  const { mutateAsync: postReview, isPending: isReviewPending } =
    usePostReview();

  const { data: dishes } = useGetDishesByRestaurant(
    selectedRestaurant?.id || null
  );

  // Form state with react-hook-form
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: 0,
      caption: '',
      restaurantName: '',
      dishReviews: [],
    },
  });

  const { append, remove } = useFieldArray({
    control,
    name: 'dishReviews',
  });

  // Original state variables
  const [dishReviews, setDishReviews] = useState<DishReview[]>([]);
  const [restaurantSearchTerm, setRestaurantSearchTerm] = useState('');
  const [dishSearchTerm, setDishSearchTerm] = useState('');

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedImagesFile, setSelectedImagesFile] = useState<File[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const addImageInputRef = useRef<HTMLInputElement>(null);
  const replaceImageInputRef = useRef<HTMLInputElement>(null);

  const handleRemoveImage = (indexToRemove: number) => {
    const newSelectedImages = selectedImages.filter(
      (_, index) => index !== indexToRemove
    );
    setSelectedImages(newSelectedImages);

    if (newSelectedImages.length === 0) {
      setActiveImageIndex(0);
    } else {
      if (activeImageIndex === indexToRemove) {
        setActiveImageIndex(
          Math.min(indexToRemove, newSelectedImages.length - 1)
        );
      } else if (activeImageIndex > indexToRemove) {
        setActiveImageIndex(activeImageIndex - 1);
      }
    }
  };

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false);
      }
    };

    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setActiveImageIndex(0);
      setSelectedImages([]);
      setDishReviews([]);
      setSelectedRestaurant(null);
      setRestaurantSearchTerm('');
      setImage(null);
      reset({
        rating: 0,
        caption: '',
        restaurantName: '',
        dishReviews: [],
      });
    }
  }, [open, reset]);

  const handleAddImages = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      filesArray.map((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setImage(reader.result);
          } else {
            console.error('Failed to read file as data URL');
          }
        };
        reader.onerror = () => {
          console.error('Error reading file');
        };
        reader.readAsDataURL(file);
      });

      // Promise.all(imagePromises)
      //   .then((imageDataUrls) => {
      //     setSelectedImages((prevImages) => {
      //       const newImages = [...prevImages, ...imageDataUrls];
      //       if (prevImages.length === 0 && newImages.length > 0) {
      //         setActiveImageIndex(0);
      //       }
      //       return newImages;
      //     });
      //   })
      //   .catch((error) => {
      //     console.error("Error reading images for add:", error);
      //   })
      //   .finally(() => {
      //     setActiveImageIndex(selectedImages.length);
      //     if (addImageInputRef.current) {
      //       addImageInputRef.current.value = ""; // Reset file input
      //     }
      //   });
    }
  };

  const handleReplaceImage = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setIsEdit(true);
      const filesArray = Array.from(event.target.files);
      filesArray.map((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setImage(reader.result);
          } else {
            console.error('Failed to read file as data URL');
          }
        };
        reader.onerror = () => {
          console.error('Error reading file');
        };
        reader.readAsDataURL(file);
      });

      // Promise.all(imagePromises)
      //   .then((imageDataUrls) => {
      //     setSelectedImages((prevImages) => {
      //       const newImages = [...prevImages, ...imageDataUrls];
      //       if (prevImages.length === 0 && newImages.length > 0) {
      //         setActiveImageIndex(0);
      //       }
      //       return newImages;
      //     });
      //   })
      //   .catch((error) => {
      //     console.error("Error reading images for add:", error);
      //   })
      //   .finally(() => {
      //     setActiveImageIndex(selectedImages.length);
      //     if (addImageInputRef.current) {
      //       addImageInputRef.current.value = ""; // Reset file input
      //     }
      //   });
    }
    if (replaceImageInputRef.current) {
      replaceImageInputRef.current.value = ''; // Reset file input
    }
  };

  // Dish Review Handlers
  const addDishReview = () => {
    if (dishReviews.length < 5) {
      setDishReviews((prevReviews) => [
        ...prevReviews,
        {
          id: `dishReview-${Date.now()}`,
          rating: 0, // Initial rating 0-5 scale
          selectedDish: null,
          searchTerm: '',
          filteredDishes: [],
        },
      ]);

      // Also add to react-hook-form
      append({
        id: `dishReview-${Date.now()}`,
        rating: 0,
        dishName: '',
      });
    }
  };

  const removeDishReview = (indexToRemove: number) => {
    setDishReviews((prevReviews) =>
      prevReviews.filter((_, index) => index !== indexToRemove)
    );

    // Also remove from react-hook-form
    remove(indexToRemove);
  };

  const updateDishReviewRating = (index: number, newRating: number) => {
    setDishReviews((prevReviews) =>
      prevReviews.map((review, i) =>
        i === index ? { ...review, rating: newRating } : review
      )
    );

    // Also update in react-hook-form
    setValue(`dishReviews.${index}.rating`, newRating);
  };

  const handleDishSearchChange = (index: number, term: string) => {
    if (!dishes) return;
    setDishReviews((prevReviews) =>
      prevReviews.map((review, i) => {
        if (i === index) {
          const newFilteredDishes =
            term.trim() === ''
              ? []
              : dishes.filter((dish) =>
                  dish.name.toLowerCase().includes(term.toLowerCase())
                );
          return {
            ...review,
            searchTerm: term,
            selectedDish: null, // Clear selection when typing
            filteredDishes: newFilteredDishes,
          };
        }
        return review;
      })
    );
  };

  const handleDishSelect = (index: number, dish: Dish) => {
    setDishReviews((prevReviews) =>
      prevReviews.map((review, i) =>
        i === index
          ? {
              ...review,
              selectedDish: dish,
              searchTerm: dish.name, // Fill input with selected name
              filteredDishes: [], // Hide list after selection
            }
          : review
      )
    );

    // Also update in react-hook-form
    setValue(`dishReviews.${index}.dishName`, dish.name);
    setValue(`dishReviews.${index}.id`, dish.id);
  };

  const clearSelectedDish = (index: number) => {
    setDishReviews((prevReviews) =>
      prevReviews.map((review, i) =>
        i === index
          ? {
              ...review,
              selectedDish: null,
              searchTerm: '',
              filteredDishes: [],
            }
          : review
      )
    );

    // Also update in react-hook-form
    setValue(`dishReviews.${index}.dishName`, '');
  };

  const cropperRef = useRef<ReactCropperElement>(null);

  const getCropData = () => {
    if (typeof cropperRef.current?.cropper !== 'undefined') {
      setSelectedImages((prevImages) => [
        ...prevImages,
        cropperRef.current!.cropper.getCroppedCanvas().toDataURL(),
      ]);
      cropperRef.current!.cropper.getCroppedCanvas().toBlob((blob) => {
        if (!blob) return;
        const file = new File([blob], 'cropped.jpg', { type: 'image/jpeg' });
        setSelectedImagesFile((prevImages) => [...prevImages, file]);
      });
      setImage(null);
    }
  };

  const getUpdateCropData = () => {
    if (typeof cropperRef.current?.cropper !== 'undefined') {
      const newImageSrc = cropperRef
        .current!.cropper.getCroppedCanvas()
        .toDataURL();
      setSelectedImages((prevImages) => {
        const newImages = [...prevImages];
        if (activeImageIndex >= 0 && activeImageIndex < newImages.length) {
          newImages[activeImageIndex] = newImageSrc;
          setImage(null);
        } else if (newImages.length === 0) {
          setImage(newImageSrc);
          // If replacing when list was empty (should not happen with current UI flow but good for safety)
          return [newImageSrc];
        }
        return newImages;
      });

      setIsEdit(false);

      setImage(null);
    }
  };

  useEffect(() => {
    if (selectedImages.length === 0) {
      setActiveImageIndex(0); // Reset if no images
      return;
    }
  }, [selectedImages]);

  const handlePostReview = async (data: FormValues) => {
    const authId = localStorage.getItem('userId');
    if (!authId) {
      alert('You need to be logged in to post a review.');
      return;
    }

    const formData = new FormData();
    formData.append('authId', authId);
    formData.append('restaurantId', selectedRestaurant?.id || '');
    formData.append('content', data.caption);
    formData.append('rating', data.rating.toString());
    formData.append('tags', JSON.stringify([]));

    selectedImagesFile.forEach((imageFile) => {
      formData.append('images', imageFile, `${Date.now()}.jpg`);
    });

    console.log(formData);

    try {
      await postReview(formData);

      if (data.dishReviews.length === 0) {
        onOpenChange(false);
        return;
      }

      data.dishReviews.forEach(async (review) => {
        const dishFormData = new FormData();
        dishFormData.append('authId', authId);
        dishFormData.append('dishId', review.id);
        dishFormData.append('content', data.caption);
        dishFormData.append('rating', review.rating.toString());
        dishFormData.append('tags', JSON.stringify([]));

        selectedImagesFile.forEach((imageFile) => {
          dishFormData.append('images', imageFile, `${Date.now()}.jpg`);
        });

        try {
          await postReview(dishFormData);

          onOpenChange(false);
        } catch (error) {
          console.error('Error posting dish review:', error);
        }
      });
    } catch (error) {
      console.error('Error posting review:', error);
    }
  };

  if (!open) return null;

  if (isAddNewRestaurantOpen) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-b-lg bg-white shadow-xl flex flex-col items-stretch gap-4  rounded-lg w-[600px]">
          <AddNewRestaurant onOpenChange={setIsAddNewRestaurantOpen} />
        </div>
      </div>
    );
  }

  if (isAddNewDishOpen) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsAddNewDishOpen(false)}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-b-lg bg-white shadow-xl flex flex-col items-stretch gap-4  rounded-lg w-[600px]">
          <AddNewDish
            onOpenChange={setIsAddNewDishOpen}
            onAddNewRestaurant={() => {
              setIsAddNewDishOpen(false);
              setIsAddNewRestaurantOpen(true);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />

      {!image ? (
        <div className="relative w-full max-w-5xl  mx-4 bg-white  rounded-lg overflow-hidden flex flex-col text-black max-h-[80vh]">
          <div className="flex items-center justify-between p-4 border-b ">
            <button
              onClick={() => onOpenChange(false)}
              className="p-2 text-black "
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
            <h2 className="text-lg font-semibold text-black">
              Review a Restaurant
            </h2>
            <button
              onClick={handleSubmit(handlePostReview)}
              disabled={
                !selectedRestaurant ||
                Object.keys(errors).length > 0 ||
                isReviewPending
              }
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                !selectedRestaurant ||
                Object.keys(errors).length > 0 ||
                isReviewPending
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-purple-600 hover:bg-purple-800 hover:text-white'
              }`}
            >
              Review
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            <div className="flex items-center justify-center">
              <div className="relative w-full h-full p-5 flex flex-col">
                <label
                  htmlFor="image-upload-replace"
                  className="flex flex-col items-center justify-center w-[600px] h-[600px] border-2 border-dashed border-purple-300 rounded-2xl cursor-pointer bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 group overflow-hidden"
                >
                  {selectedImages.length > 0 &&
                  activeImageIndex < selectedImages.length ? (
                    <div className="relative w-full h-full group">
                      <img
                        src={selectedImages[activeImageIndex]}
                        alt={`Selected preview ${activeImageIndex + 1}`}
                        className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-200 ease-in-out"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Edit3 className="w-12 h-12 text-white mb-2" />
                        <p className="text-white text-sm font-medium">
                          Change Image
                        </p>
                      </div>
                    </div>
                  ) : (
                    <label
                      htmlFor="image-upload-add"
                      className="flex flex-col items-center justify-center w-full h-full cursor-pointer bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                          <Upload className="w-6 h-6 text-white" />
                        </div>
                        <p className="mb-2 text-lg text-gray-700 font-medium">
                          <span className="font-semibold">Click to upload</span>{' '}
                          or drag and drop (Optional)
                        </p>
                        <p className="text-sm text-gray-500">
                          PNG, JPG or JPEG (Max 10MB)
                        </p>
                      </div>
                    </label>
                  )}
                  {/* Hidden File Inputs */}
                  <input
                    id="image-upload-add"
                    ref={addImageInputRef}
                    type="file"
                    className="hidden"
                    multiple
                    accept="image/*"
                    onChange={handleAddImages}
                  />
                  <input
                    id="image-upload-replace"
                    ref={replaceImageInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleReplaceImage}
                  />
                </label>
                {/* Thumbnail container */}
                {selectedImages.length > 0 && (
                  <div className=" flex overflow-x-auto space-x-2 py-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 w-[600px]">
                    {selectedImages.map((imageSrc, index) => (
                      <div
                        key={index}
                        className="relative flex-shrink-0 w-20 h-20"
                      >
                        <img
                          src={imageSrc}
                          alt={`Thumbnail ${index + 1}`}
                          className={`w-full h-full object-cover rounded-md cursor-pointer border-2 ${
                            activeImageIndex === index
                              ? 'border-purple-500'
                              : 'border-transparent hover:border-gray-300'
                          } transition-all`}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveImageIndex(index);
                          }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation(); // Important to prevent image's onClick
                            handleRemoveImage(index);
                          }}
                          className="absolute top-0.5 right-0.5 z-10 p-0.5 bg-red-600 text-white rounded-full hover:bg-red-700 focus:outline-none focus:ring-1 focus:ring-red-400 transition-colors"
                          aria-label={`Remove image ${index + 1}`}
                        >
                          <X size={14} strokeWidth={2.5} />
                        </button>
                      </div>
                    ))}
                    {/* Add More Images Button/Slot */}
                    <label
                      htmlFor="image-upload-add"
                      className="flex-shrink-0 w-20 h-20 flex items-center justify-center border-2 border-dashed border-purple-400 rounded-xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-colors group"
                    >
                      <Upload className="w-8 h-8 text-purple-500 group-hover:text-purple-600 transition-colors" />
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 border-l flex flex-col overflow-y-auto">
              <div className="p-4 border-b ">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                    {profileData?.userName.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-semibold ">
                    {profileData?.userName}
                  </span>
                </div>
              </div>

              <div className="p-4 border-b relative">
                <Controller
                  name="restaurantName"
                  control={control}
                  render={({ field }) => (
                    <div>
                      {selectedRestaurant ? (
                        <div className="flex flex-row">
                          <p className="bg-gray-100 p-2 rounded-lg">
                            {selectedRestaurant.name}
                          </p>
                          <button
                            onClick={() => {
                              setSelectedRestaurant(null);
                              field.onChange('');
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
                        <input
                          type="text"
                          placeholder="Enter restaurant name"
                          value={restaurantSearchTerm}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            setRestaurantSearchTerm(e.target.value);
                            field.onChange(e.target.value);
                            setSelectedRestaurant(null); // Clear selection when typing
                          }}
                          className="w-full outline-none"
                        />
                      )}
                      {errors.restaurantName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.restaurantName.message}
                        </p>
                      )}
                    </div>
                  )}
                />
                {restaurantSearchTerm &&
                  restaurants &&
                  restaurants.filter((restaurant) =>
                    restaurant.name
                      .toLowerCase()
                      .includes(restaurantSearchTerm.toLowerCase())
                  ).length > 0 &&
                  !selectedRestaurant && (
                    <ul className="absolute z-10 w-full border mt-1 bg-white border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                      {restaurants
                        .filter((restaurant) =>
                          restaurant.name
                            .toLowerCase()
                            .includes(restaurantSearchTerm.toLowerCase())
                        )
                        .map((restaurant) => (
                          <li
                            key={restaurant.id}
                            onClick={() => {
                              setSelectedRestaurant(restaurant);
                              setRestaurantSearchTerm(restaurant.name); // Optional: fill input with selected name
                              setValue('restaurantName', restaurant.name);
                            }}
                            className="p-2 hover:bg-gray-100 cursor-pointer"
                          >
                            {restaurant.name}{' '}
                          </li>
                        ))}
                    </ul>
                  )}
                {restaurantSearchTerm && !selectedRestaurant && (
                  <div className="flex items-center">
                    <p className="text-red-500 text-xs">Can't find it?</p>
                    <button
                      onClick={() => {
                        setRestaurantSearchTerm('');
                        setIsAddNewRestaurantOpen(true);
                      }}
                      className="ml-1 text-blue-500 text-xs hover:text-blue-800 font-semibold"
                    >
                      Add a new restaurant
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4 border-b ">
                <p className="font-semibold">Rating Restaurant</p>
                <div className="flex flex-col gap-4 items-center w-full">
                  {/* Draggable Slider */}
                  <div className="w-full max-w-2xl px-4 mb-4">
                    <Controller
                      name="rating"
                      control={control}
                      render={({ field }) => (
                        <div>
                          <p className="font-bold text-purple-600 text-center mt-5 mb-2">
                            {getSliderText(field.value * 10)}{' '}
                            {/* mapping precisely */}
                          </p>
                          <DraggableSlider
                            value={field.value * 10} // Convert initial value 0-5 to 0-50
                            onChange={(value) => {
                              const newRating = value / 10;
                              field.onChange(newRating);
                            }}
                            min={0}
                            max={50}
                            step={1}
                          />
                          {errors.rating && (
                            <p className="text-red-500 text-xs mt-1">
                              {errors.rating.message}
                            </p>
                          )}
                        </div>
                      )}
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 border-b ">
                <Controller
                  name="caption"
                  control={control}
                  render={({ field }) => (
                    <>
                      <div>
                        <textarea
                          placeholder="Your restaurant review... (Optional)"
                          value={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.value);
                          }}
                          className="w-full min-h-[100px] bg-transparent border-none resize-none placeholder:text-gray-400 focus:outline-none"
                          maxLength={2200}
                        />
                        {errors.caption && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.caption.message}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-end mt-2">
                        <span className="text-sm text-gray-400">
                          {field.value.length}/2,200
                        </span>
                      </div>
                    </>
                  )}
                />
              </div>
              <div className="border-b ">
                {dishReviews.map((dishReview, index) => (
                  <div key={dishReview.id} className="border-b pb-8">
                    <div className="flex justify-between p-4">
                      <p className="font-semibold ">Dish Rating {index + 1}</p>
                      <button
                        onClick={() => removeDishReview(index)}
                        className="text-gray-400 hover:text-gray-800"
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
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>

                    <div className="border-y relative p-4 mb-4">
                      <Controller
                        name={`dishReviews.${index}.dishName`}
                        control={control}
                        render={({ field }) => (
                          <div>
                            {dishReview.selectedDish ? (
                              <div className="flex flex-row">
                                <p className="bg-gray-100 p-2 rounded-lg">
                                  {dishReview.selectedDish.name}
                                </p>
                                <button
                                  onClick={() => {
                                    clearSelectedDish(index);
                                    field.onChange('');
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
                              <input
                                type="text"
                                placeholder="Enter dish name"
                                value={dishSearchTerm}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>
                                ) => {
                                  setDishSearchTerm(e.target.value);
                                  handleDishSearchChange(index, e.target.value);
                                  field.onChange(e.target.value);
                                }}
                                className="w-full outline-none"
                              />
                            )}
                            {errors.dishReviews?.[index]?.dishName && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.dishReviews[index]?.dishName?.message}
                              </p>
                            )}
                          </div>
                        )}
                      />
                      {dishSearchTerm &&
                        dishes &&
                        dishReview.filteredDishes.length > 0 &&
                        !dishReview.selectedDish && (
                          <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                            {dishes
                              .filter(
                                (dish) =>
                                  !dishReviews.some(
                                    (review) =>
                                      review.selectedDish?.name === dish.name
                                  )
                              )
                              .filter((dish) =>
                                dish.name
                                  .toLowerCase()
                                  .includes(dishReview.searchTerm.toLowerCase())
                              )
                              .map((dish) => (
                                <li
                                  key={dish.id}
                                  onClick={() => handleDishSelect(index, dish)}
                                  className="p-2 hover:bg-gray-100 cursor-pointer"
                                >
                                  {dish.name}{' '}
                                </li>
                              ))}
                          </ul>
                        )}
                      {dishSearchTerm &&
                        !dishReview.selectedDish &&
                        dishReview.filteredDishes.length === 0 && (
                          <div className="flex items-center">
                            <p className="text-red-500 text-xs">
                              Can't find it?
                            </p>
                            <button
                              onClick={() => setIsAddNewDishOpen(true)}
                              className="ml-1 text-blue-500 text-xs hover:text-blue-800 font-semibold"
                            >
                              Add a new dish
                            </button>
                          </div>
                        )}
                    </div>

                    <div className="px-8">
                      <p className="font-bold text-purple-600 text-center mb-5">
                        {getSliderText(dishReview.rating * 10)}{' '}
                        {/* State is 0-5, slider 0-50 */}
                      </p>
                      <Controller
                        name={`dishReviews.${index}.rating`}
                        control={control}
                        render={({ field }) => (
                          <div>
                            <DraggableSlider
                              value={dishReview.rating * 10} // Display value for slider (0-50)
                              onChange={(sliderValue) => {
                                const newRating = sliderValue / 10;
                                updateDishReviewRating(index, newRating); // Convert back to 0-5 for state
                                field.onChange(newRating);
                              }}
                              min={0}
                              max={50}
                              step={1}
                            />
                            {errors.dishReviews?.[index]?.rating && (
                              <p className="text-red-500 text-xs mt-1">
                                {errors.dishReviews[index]?.rating?.message}
                              </p>
                            )}
                          </div>
                        )}
                      />
                    </div>
                  </div>
                ))}
                {dishReviews.length < 5 && (
                  <div
                    className={`${
                      dishReviews.length === 0 ? 'p-4' : 'px-4 py-4'
                    }`}
                  >
                    <button
                      disabled={selectedRestaurant === null}
                      onClick={addDishReview}
                      className={`text-purple-600 border-2 border-purple-600 px-4 py-2 rounded w-full cursor-pointer  ${
                        selectedRestaurant === null
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:bg-purple-600 hover:text-white transition-colors'
                      }`}
                    >
                      Add Dish Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-b-lg bg-white shadow-xl flex flex-col items-stretch gap-4  rounded-lg">
          {/* Container for Cropper to manage its aspect ratio and appearance */}
          <div className="w-[600px] h-[600px] rounded-lg ">
            <div className="flex justify-between items-center p-4 ">
              <button
                onClick={() => setImage(null)}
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
              <h2 className="text-lg font-semibold text-black">Crop Image</h2>
              <button
                onClick={isEdit ? getUpdateCropData : getCropData}
                className="px-4 py-2  text-purple-600  rounded-lg font-semibold transition-colors"
              >
                Crop
              </button>
            </div>
            <Cropper
              src={image}
              style={{ height: 600, width: '100%' }}
              aspectRatio={1}
              initialAspectRatio={1}
              guides={false}
              ref={cropperRef}
            />
          </div>

          {/* <button
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition ease-in-out duration-150"
            onClick={isEdit ? getUpdateCropData : getCropData}
          >
            Crop Image
          </button>
          <button
            className="w-full border border-red-600 text-red-600 hover:bg-red-700 hover:text-white font-semibold py-3 px-4 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition ease-in-out duration-150"
            onClick={() => setImage(null)}
          >
            Cancel
          </button> */}
        </div>
      )}
    </div>
  );
}
