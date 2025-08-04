/* eslint-disable @typescript-eslint/no-unused-vars */
import { useCallback, useEffect, useState } from 'react';
import UploadImages from '@/components/MakePost/UploadImages';
import EditReviewGroupBody from '@/components/EditReviewGroup/EditReviewGroupBody';
import { ChevronLeftIcon } from 'lucide-react';
import AddRestaurant from '@/components/MakePost/AddRestaurant';
import { api } from '@/config/api';
// service to post review without dish
import {
  postReviewWithoutDish,
  postDishReview,
} from '@/components/MakePost/postService';
import {
  getuserPosts,
  getRestaurant,
  getRestaurantDishes,
  updateDishReview,
} from './updatePostService';

import AddDish from '@/components/MakePost/AddDish';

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

//Identifies restaurant and dish reviews for a particular restaurant
export interface RestaurantReviewIdentifier {
  restaurantID: string; //Restaurant for review
  userID: string; //userID for review (may be unecessary can be taken from JWT token)
  postID?: string; //post that has been navigated to from
}

// Define PostModalProps type
interface EditPostModalProps {
  restaurantReviewGroup: RestaurantReviewIdentifier;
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

const emptyQueryState: Record<number, string> = {
  1: '', // Default query for restaurants
  2: '', // Default query for dish 1
  3: '', // Default query for dish 2
  4: '', // Default query for dish 3
  5: '', // Default query for dish 4
  6: '', // Default query for dish 5
};
const emptyInitialPostState: Record<number, Post | undefined> = {
  1: undefined,
  2: undefined,
  3: undefined,
  4: undefined,
  5: undefined,
  6: undefined,
};

//Allows a user to modify their reviews for a particular restaurant and
const EditPostModal: React.FC<EditPostModalProps> = ({
  restaurantReviewGroup,
  isOpen,
  onClose,
}) => {
  const [currentPage, setCurrentPage] = useState<number>(1); // Initial page is page 0
  const [images, setImages] = useState<Image[]>([]); // Images uploaded on page 0
  const [bodyData, setBodyData] =
    useState<Record<number, BodyData>>(initialState); // Body data of each page

  //Determines if a new review can be added.
  const [initialPosts, setInitialPosts] = useState<
    Record<number, Post | undefined>
  >(emptyInitialPostState);

  const [queries, setQueries] =
    useState<Record<number, string>>(emptyQueryState);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [dishIds, setDishIds] = useState<Record<number, string>>({});
  const [dishTags, setDishTags] = useState<Record<number, string[]>>({});
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const setQuery = (page: number, value: string) => {
    setQueries((prev) => ({
      ...prev,
      [page]: value, // Update only the specific page's query
    }));
  };
  const updateInitialPost = useCallback(
    (page: number, post: Post | undefined) => {
      setInitialPosts((prev) => ({
        ...prev,
        [page]: post,
      }));
    },
    [setInitialPosts]
  );
  // Update body data
  const updateBodyData = useCallback(
    (body: number, data: Partial<BodyData>) => {
      setBodyData((prev) => ({
        ...prev,
        [body]: {
          ...prev[body],
          ...data,
        },
      }));
    },
    [setBodyData]
  );

  // Fetch all images and add them to the required posts
  const importImages = useCallback(
    async (post: Post) => {
      if (post.images && post.images.length > 0) {
        try {
          const fetchedImages: Image[] = [];
          for (let i = 0; i < post.images.length; i++) {
            const imageId = post.images[i];
            //Image has not already been added
            if (!images.some((item) => item.id == imageId)) {
              const response = await api.get(`/files/${imageId}`, {
                responseType: 'blob',
              });
              const blobUrl = URL.createObjectURL(response.data);
              fetchedImages.push({ id: imageId, url: blobUrl });
            }
          }
          setImages((prev) => [...prev, ...fetchedImages]);
        } catch (error) {
          console.error('Failed to fetch images:', error);
        }
      }
    },
    [images]
  );

  //Update the images
  const initialiseRestaurantReview = useCallback(
    (post: Post, restaurant: Restaurant) => {
      if (post && restaurant) {
        const postData: BodyData = {
          rating: post.rating,
          content: post.content,
          selectedImages: post.images || [],
        };
        importImages(post);
        updateBodyData(1, postData);
        setQuery(1, restaurant.name);
        setRestaurantId(post.restaurantId);
        setTags(post.tags);
        updateInitialPost(1, post);
      } else {
        updateInitialPost(1, undefined);
      }
    },
    [importImages, updateBodyData, updateInitialPost]
  );
  const initialiseDishReview = useCallback(
    (page: number, post: Post, dish: Dish) => {
      if (post && dish) {
        const postData: BodyData = {
          rating: post.rating,
          content: post.content,
          selectedImages: post.images || [],
        };
        importImages(post);
        updateBodyData(page, postData);
        setQuery(page, dish.dishName);
        setDishIds((prev) => ({ ...prev, [page]: post.dishId }));
        setDishTags((prev) => ({ ...prev, [page]: post.tags }));
        updateInitialPost(page, post);
      } else {
        updateInitialPost(page, undefined);
      }
    },
    [importImages, updateBodyData, updateInitialPost]
  );

  useEffect(() => {
    const loadInitialPost = async () => {
      try {
        if (restaurantReviewGroup.restaurantID) {
          const restaurantData: Restaurant = await getRestaurant(
            restaurantReviewGroup.restaurantID
          );
          //Obtains a users posts for a particular restaurant
          const posts: Post[] = await getuserPosts(
            restaurantReviewGroup.userID
          );

          const restaurantReviews = posts.filter(
            (post) => post.restaurantId === restaurantReviewGroup.restaurantID
          );

          if (restaurantReviews.length > 0) {
            let chosenRestaurantReview = restaurantReviews[0];
            if (restaurantReviewGroup.postID !== undefined) {
              const postIndex = restaurantReviews.findIndex(
                (post) => post.id == restaurantReviewGroup.postID
              );
              //Was not found
              if (postIndex != -1) {
                chosenRestaurantReview = restaurantReviews[postIndex];
                setCurrentPage(1); //Sets page to restaurant review
              }
            }
            initialiseRestaurantReview(chosenRestaurantReview, restaurantData);
          } else {
            setRestaurantId(restaurantReviewGroup.restaurantID);
            setTags([]);
          }

          //Map to get from dishID to properties
          const restaurantDishObjects = await getRestaurantDishes(
            restaurantReviewGroup.restaurantID
          );
          const restaurantDishMap = new Map<string, Dish>();
          restaurantDishObjects.forEach((dish) => {
            restaurantDishMap.set(dish.id, dish);
          });

          const dishReviews = posts.filter((post) =>
            restaurantDishMap.has(post.dishId)
          );
          if (dishReviews.length > 0) {
            const chosenDishReviews = dishReviews.slice(0, 5);
            if (restaurantReviewGroup.postID !== undefined) {
              const postIndex = dishReviews.findIndex(
                (post) => post.id == restaurantReviewGroup.postID
              );
              if (postIndex != -1) {
                //If post has been identified than retrieve
                if (postIndex >= 5) {
                  //Ensures that the intended post is always included
                  chosenDishReviews[0] = dishReviews[postIndex];
                  const page = 0 + 2;
                  setCurrentPage(page); //Sets page to chosen dish review
                } else {
                  const page = postIndex + 2;
                  setCurrentPage(page);
                }
              }
            }
            chosenDishReviews.forEach((review, index) => {
              const page = 2 + index;
              const dish: Dish | undefined = restaurantDishMap.get(
                review.dishId
              );
              if (dish) {
                initialiseDishReview(page, review, dish);
              }
            });
          }
        }
      } catch (error) {
        console.error('Error loading initial post:', error);
      }
    };
    //Clears any data from the current form, anad reloads the given post
    clearModel();
    loadInitialPost();
  }, [initialiseDishReview, initialiseRestaurantReview, restaurantReviewGroup]);

  const clearModel = () => {
    setCurrentPage(1);
    setImages([]);
    setBodyData(initialState);
    setQueries(emptyQueryState);
    setInitialPosts(emptyInitialPostState);
    setRestaurantId(null);
    setTags([]);
    setDishIds([]);
    setDishTags([]);
    setIsSaving(false);
  };
  // Close modal after posting and reset states
  const closeModal = () => {
    clearModel();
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

  const authId = localStorage.getItem('userId');

  const postExists = (page: number) => {
    return page > 0 && page < 7 && initialPosts[page] != undefined;
  };

  const handleDishSelected = (
    page: number,
    dish: { id: string; tags: string[] }
  ) => {
    setDishIds((prev) => ({ ...prev, [page]: dish.id || '' }));
    setDishTags((prev) => ({ ...prev, [page]: dish.tags || [] }));
  };

  const handlePostAllReviews = async () => {
    const jwtToken = localStorage.getItem('token');
    if (!jwtToken) {
      alert('You need to be logged in to post a review.');
      return;
    }

    // Save restaurant review
    const restaurantBodyData = bodyData[1];
    const { rating, content, selectedImages } = restaurantBodyData;

    if (!authId || !restaurantId || !rating || !content) {
      alert(
        'Please login and fill out all required fields for the restaurant review.'
      );
      return;
    }
    try {
      setIsSaving(true);
      const restaurantFormData = new FormData();
      restaurantFormData.append('authId', authId);
      restaurantFormData.append('restaurantId', restaurantId);
      restaurantFormData.append('content', content);
      restaurantFormData.append('rating', rating.toString());
      if (tags && tags.length > 0) {
        tags.forEach((tag, index) => {
          restaurantFormData.append(`tags[${index}]`, tag);
        });
      } else {
        restaurantFormData.append('tags', JSON.stringify([]));
      }

      for (const imageId of selectedImages) {
        const image = images.find((img) => img.id === imageId);
        if (image) {
          const blob = await fetch(image.url).then((res) => res.blob());
          restaurantFormData.append('images', blob, `${imageId}.jpg`);
        }
      }
      //If post already exists, update, otherwise add an additional post
      try {
        if (initialPosts[1] == undefined) {
          await postReviewWithoutDish(restaurantFormData);
        } else {
          restaurantFormData.append('id', initialPosts[1].id);
          await updateDishReview(restaurantFormData);
        }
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
          page: page,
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

          const post: Post | undefined = initialPosts[Number(dish.page)];
          if (post == undefined) {
            await postDishReview(dishFormData);
          } else {
            dishFormData.append('id', post.id);
            await updateDishReview(dishFormData);
          }
        } catch (error) {
          alert(`Failed to post review for Dish ${dish.dishId}.`);
        }
      }

      setIsSaving(false); // End saving state after all requests
      closeModal(); // Close modal after all operations are completed
      //Refresh page to show changes to post
      window.location.reload();
    } finally {
      setIsSaving(false);
    }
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
            <EditReviewGroupBody
              page={currentPage}
              queries={queries}
              setQuery={setQuery}
              restaurantId={restaurantId}
              setCurrentPage={setCurrentPage}
              data={bodyData[currentPage]}
              images={images}
              setImages={setImages}
              onUpdate={(data: Partial<BodyData>) =>
                updateBodyData(currentPage, data)
              }
              onRestaurantSelected={({ id, tags }) => {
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

          {currentPage > 0 && currentPage < 7 && (
            <div className="flex flex-col items-center justify-center gap-2">
              <button
                onClick={nextPage}
                className="w-60 px-4 py-2 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-600"
              >
                {postExists(currentPage + 1) ? 'Next' : 'Add Dish Review'}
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

export default EditPostModal;
