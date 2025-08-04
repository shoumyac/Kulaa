/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import UploadImages from '@/components/MakePost/UploadImages';
import PostBody from '@/components/MakePost/PostBody';
import { ChevronLeftIcon } from 'lucide-react';
import AddRestaurant from '@/components/MakePost/AddRestaurant';
// service to post review without dish
import { postReviewWithoutDish, postDishReview } from './postService';

import AddDish from './AddDish';

// Define Image type
interface Image {
  id: string;
  url: string;
}

// Define BodyData type
interface BodyData {
  rating: number;
  content: string;
  selectedImages: string[];
}

// Define PostModalProps type
interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialState: Record<number, BodyData> = {
  1: { rating: 0, content: '', selectedImages: [] },
  2: { rating: 0, content: '', selectedImages: [] },
  3: { rating: 0, content: '', selectedImages: [] },
  4: { rating: 0, content: '', selectedImages: [] },
  5: { rating: 0, content: '', selectedImages: [] },
  6: { rating: 0, content: '', selectedImages: [] },
};

const PostModal: React.FC<PostModalProps> = ({ isOpen, onClose }) => {
  const [currentPage, setCurrentPage] = useState<number>(0); // Initial page is page 0
  const [images, setImages] = useState<Image[]>([]); // Images uploaded on page 0
  const [bodyData, setBodyData] =
    useState<Record<number, BodyData>>(initialState); // Body data of each page

  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);

  const [dishIds, setDishIds] = useState<Record<number, string>>({});
  const [dishTags, setDishTags] = useState<Record<number, string[]>>({});

  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Update body data
  const updateBodyData = (body: number, data: Partial<BodyData>) => {
    setBodyData((prev) => ({
      ...prev,
      [body]: {
        ...prev[body],
        ...data,
      },
    }));
  };

  // Close modal after posting and reset states
  const closeModal = () => {
    setCurrentPage(0);
    setImages([]);
    setBodyData(initialState);
    setRestaurantId(null);
    setTags([]);
    onClose();
    // window.location.reload();
  };

  const nextPage = () => {
    if (currentPage < 6) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage === 7) setCurrentPage(1);
    else if (currentPage === 8) setCurrentPage(1);
    else if (currentPage < 7 && currentPage > 0)
      setCurrentPage(currentPage - 1);
  };

  // If modal is not open, return null
  if (!isOpen) return null;

  //   const authId = "662918d36ab781164dcf136f";
  const authId = localStorage.getItem('userId');
  //   console.log("authId:", authId);

  // Post review without dish review
  const handlePostWithoutDishReview = async () => {
    // Retrieve JWT token from localStorage
    const jwtToken = localStorage.getItem('token');
    // console.log("JWT token:", jwtToken);
    if (!jwtToken) {
      alert('You need to be logged in to post a review.');
      return;
    }

    const restaurantBodyData = bodyData[1];
    const { rating, content, selectedImages } = restaurantBodyData;

    if (!authId || !restaurantId || !rating || !content) {
      alert('Please login and fill out all required fields.');
      return;
    }

    // Use FormData to send data to server
    const formData = new FormData();
    formData.append('authId', authId);
    formData.append('restaurantId', restaurantId);
    formData.append('content', content);
    formData.append('rating', rating.toString());
    if (tags && tags.length > 0) {
      tags.forEach((tag, index) => {
        formData.append(`tags[${index}]`, tag);
      });
    } else {
      formData.append('tags', JSON.stringify([]));
    }

    // Add images as files, save the images on azure blob storage
    for (const imageId of selectedImages) {
      const image = images.find((img) => img.id === imageId);
      if (image) {
        const blob = await fetch(image.url).then((res) => res.blob());
        console.log('blob', blob);
        formData.append('images', blob, `${imageId}.jpg`);
      }
    }

    try {
      setIsSaving(true);
      //   console.log("Before postReviewWithoutDish, restaurantId:", restaurantId);
      await postReviewWithoutDish(formData);
      //   const responseData = await postReviewWithoutDish(formData);
      //   console.log("Review posted successfully:", responseData);
      closeModal();
    } catch (error) {
      alert('Failed to post review. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDishSelected = (
    page: number,
    dish: { id: string; tags: string[] }
  ) => {
    // console.log("Before updating:", { dishIds, dishTags });
    setDishIds((prev) => ({ ...prev, [page]: dish.id || '' }));
    setDishTags((prev) => ({ ...prev, [page]: dish.tags || [] }));
    // console.log("After updating:", { dishIds, dishTags });
  };

  const handlePostAllReviews = async () => {
    const jwtToken = localStorage.getItem('token');
    if (!jwtToken) {
      alert('You need to be logged in to post a review.');
      return;
    }

    // Sve restaurant review
    const restaurantBodyData = bodyData[1];
    const { rating, content, selectedImages } = restaurantBodyData;

    if (!authId || !restaurantId || !rating || !content) {
      alert(
        'Please login and fill out all required fields for the restaurant review.'
      );
      return;
    }

    const restaurantFormData = new FormData();
    restaurantFormData.append('authId', authId);
    restaurantFormData.append('restaurantId', restaurantId);
    restaurantFormData.append('content', content);
    restaurantFormData.append('rating', rating.toString());
    // if (tags && tags.length > 0) {
    //   tags.forEach((tag, index) => {
    //     restaurantFormData.append(`tags[${index}]`, tag);
    //   });
    // }
    restaurantFormData.append('tags', JSON.stringify([]));

    for (const imageId of selectedImages) {
      const image = images.find((img) => img.id === imageId);
      if (image) {
        const blob = await fetch(image.url).then((res) => res.blob());
        restaurantFormData.append('images', blob, `${imageId}.jpg`);
      }
    }

    try {
      await postReviewWithoutDish(restaurantFormData);
      //   console.log("Restaurant review posted successfully.");
    } catch (error) {
      alert('Failed to post restaurant review.');
      return;
    }

    const reviewedDishes = Object.entries(bodyData)
      .filter(
        ([page, data]) =>
          Number(page) > 1 && (data.rating > 0 || data.content.trim() !== '')
      )
      .map(([page, data]) => ({
        dishId: dishIds[Number(page)],
        rating: data.rating,
        content: data.content,
        tags: dishTags[Number(page)] || [],
        selectedImages: data.selectedImages,
      }))
      .filter((dish) => dish.dishId); // Make sure dishId exists

    for (const dish of reviewedDishes) {
      const dishFormData = new FormData();
      dishFormData.append('authId', authId);
      dishFormData.append('dishId', dish.dishId);
      dishFormData.append('content', dish.content);
      dishFormData.append('rating', dish.rating.toString());
      if (dish.tags && dish.tags.length > 0) {
        dish.tags.forEach((tag, index) => {
          dishFormData.append(`tags[${index}]`, tag);
        });
      } else {
        dishFormData.append('tags', JSON.stringify([]));
      }

      for (const imageId of dish.selectedImages) {
        const image = images.find((img) => img.id === imageId);
        if (image) {
          const blob = await fetch(image.url).then((res) => res.blob());
          dishFormData.append('images', blob, `${imageId}.jpg`);
        }
      }

      try {
        setIsSaving(true);
        await postDishReview(dishFormData);
        // console.log(`Dish review for ${dish.dishId} posted successfully.`);
      } catch (error) {
        alert(`Failed to post review for Dish ${dish.dishId}.`);
      }
    }

    setIsSaving(false); // End saving state after all requests
    closeModal(); // Close modal after all operations are completed
  };

  if (!authId) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
        <div className="w-5/6 max-w-lg md:max-w-3xl lg:max-w-7xl h-auto max-h-[98vh] bg-white p-4 md:p-6 lg:p-8 rounded-lg shadow-lg relative overflow-y-auto">
          <div className="flex justify-center items-center relative mb-5">
            <h2 className="text-xl font-bold text-center">
              Please login first to post a review.
            </h2>
            <button
              onClick={onClose}
              className="absolute right-0 text-gray-500 hover:text-gray-800 font-semibold"
            >
              ✖
            </button>
          </div>
          <div className="flex justify-center items-center">
            <Link
              onClick={onClose}
              to="/sign-in-users"
              className="font-semibold text-purple-600 hover:underline"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
      <div className="w-5/6 max-w-lg md:max-w-3xl lg:max-w-7xl h-auto max-h-[98vh] bg-white p-4 md:p-6 lg:p-8 rounded-lg shadow-lg relative overflow-y-auto">
        {/* Header */}
        <div className="flex justify-center items-center relative mb-5">
          {currentPage > 0 && (
            <div
              onClick={prevPage}
              className="absolute left-0 flex items-center cursor-pointer text-purple-500 hover:text-purple-600 font-semibold"
            >
              <ChevronLeftIcon className="size-3.5" />
              Back
            </div>
          )}
          <h2 className="text-xl font-bold text-center">
            {currentPage === 0 && 'Create A New Review'}
            {currentPage === 1 && 'Review Restaurant'}
            {currentPage >= 2 &&
              currentPage <= 6 &&
              `Review Dish ${currentPage - 1}`}
            {currentPage === 7 && 'Add a Restaurant'}
            {currentPage === 8 && 'Add a Dish'}
          </h2>
          <button
            onClick={closeModal}
            className="absolute right-0 text-gray-500 hover:text-gray-800 font-semibold"
          >
            ✖
          </button>
        </div>

        {/* Page Body */}
        <div className="flex-grow">
          {currentPage === 0 && (
            <UploadImages
              images={images}
              onUpload={(uploadedImages: Image[]) => setImages(uploadedImages)}
            />
          )}
          {currentPage >= 1 && currentPage <= 6 && (
            <PostBody
              page={currentPage}
              setCurrentPage={setCurrentPage}
              data={bodyData[currentPage]}
              images={images}
              setImages={setImages}
              onUpdate={(data: Partial<BodyData>) =>
                updateBodyData(currentPage, data)
              }
              onRestaurantSelected={({ id, tags }) => {
                // console.log(
                //   "PostModal Received from Search - restaurantId:",
                //   id
                // );
                setRestaurantId(id);
                setTags(tags);
              }}
              onDishSelected={(dish) => {
                handleDishSelected(currentPage, dish);
              }}
            />
          )}
          {currentPage === 7 && <AddRestaurant />}
          {currentPage === 8 && <AddDish />}
        </div>

        {/* Footer */}
        <div className="flex justify-center items-center">
          {currentPage === 0 && (
            <div className="absolute bottom-8 right-8">
              <button
                onClick={nextPage}
                className="px-4 py-2 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600"
              >
                Next
              </button>
            </div>
          )}

          {currentPage === 1 && (
            <div className="flex flex-col items-center justify-center gap-2">
              <button
                onClick={nextPage}
                className="w-60 px-4 py-2 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600"
              >
                Add Dish Review
              </button>
              <button
                onClick={handlePostWithoutDishReview}
                className="w-70 px-4 py-2 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600"
              >
                Post Without Dish Review
              </button>
            </div>
          )}

          {currentPage > 1 && currentPage < 7 && (
            <div className="flex flex-col items-center justify-center gap-2">
              <button
                onClick={nextPage}
                className="w-60 px-4 py-2 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600"
              >
                Add Dish Review
              </button>
              <button
                onClick={handlePostAllReviews}
                className="w-60 px-4 py-2 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Saving Modal */}
      {isSaving && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[110]">
          <div className="w-5/6 max-w-md p-6 bg-white rounded-xl shadow-lg text-center">
            <p className="text-lg font-medium">Saving your posts...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostModal;
