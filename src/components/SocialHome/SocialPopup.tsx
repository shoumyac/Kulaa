import { useState } from 'react';
import { deleteDishReview, reportPost } from '../MakePost/postService';

import { ModalType } from '../Modals/ModalType';
import { RestaurantReviewIdentifier } from '@/components/EditReviewGroup/EditReviewGroup';

interface SocialPopupProps {
  isOpen: boolean;
  onClose: (value: boolean) => void;
  restaurantReviewIdentifier: RestaurantReviewIdentifier;
  postId: string;
}

const SocialPopup: React.FC<SocialPopupProps> = ({
  isOpen,
  onClose,
  restaurantReviewIdentifier,
  postId,
}) => {
  const [isDeleteClicked, setIsDeleteClicked] = useState(false);

  const editRestaurantReviewGroup = useOutletContext<{
    editRestaurantReviewGroup: (
      restaurantReviewIdentifier: RestaurantReviewIdentifier,
      type: ModalType
    ) => void;
  }>().editRestaurantReviewGroup;
  const [isReportClicked, setIsReportClicked] = useState(false);
  // If modal is not open, return null
  if (!isOpen) return null;

  const handleClosePopup = () => {
    onClose(false);
  };

  const handleDeletePost = () => {
    setIsDeleteClicked(true);
  };

  const handleCloseDeletePopup = () => {
    setIsDeleteClicked(false);
  };
  const handleCloseReportPopup = () => {
    setIsReportClicked(false);
  };

  const handleReportPost = () => {
    setIsReportClicked(true);
  };
  const handleConfirmReportPost = () => {
    try {
      const jwtToken = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');
      // console.log("JWT token:", jwtToken);
      if (!jwtToken || !userId) {
        alert('You need to be logged in to report a post.');
        return;
      }
      reportPost(postId, userId);
      setIsReportClicked(false);
      handleClosePopup();
    } catch (e) {
      console.log(e);
    }
  };

  const handleConfirmDeletePost = () => {
    try {
      deleteDishReview(postId);
      setIsDeleteClicked(false);
      handleClosePopup();
    } catch (e) {
      console.log(e);
    }
  };

  if (isDeleteClicked) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
        <div className="grid grid-cols-1 place-content-center bg-white p-6 rounded-lg shadow-lg w-1/4">
          <h1 className="p-2 text-purple-600 text-lg font-bold hover:text-purple-300 text-center">
            Are you sure you want to delete this post?
          </h1>
          <button
            type="button"
            onClick={handleConfirmDeletePost}
            className="p-2 text-purple-600 text-lg font-bold hover:text-purple-300 text-center"
          >
            Yes
          </button>
          <hr />
          <button
            onClick={handleCloseDeletePopup}
            className="p-2 text-lg font-bold hover:text-purple-300 text-center"
          >
            No
          </button>
        </div>
      </div>
    );
  } else if (isReportClicked) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
        <div className="grid grid-cols-1 place-content-center bg-white p-6 rounded-lg shadow-lg w-1/4">
          <h1 className="p-2 text-purple-600 text-lg font-bold hover:text-purple-300 text-center">
            Are you sure you want to report this post?
          </h1>
          <button
            onClick={handleConfirmReportPost}
            className="p-2 text-purple-600 text-lg font-bold hover:text-purple-300 text-center"
          >
            Yes
          </button>
          <hr />
          <button
            onClick={handleCloseReportPopup}
            className="p-2 text-lg font-bold hover:text-purple-300 text-center"
          >
            No
          </button>
        </div>
      </div>
    );
  } else {
    //userId of logged in user.
    const userId = localStorage.getItem('userId');
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
        <div className="grid grid-cols-1 place-content-center bg-white p-6 rounded-lg shadow-lg w-1/4">
          {userId === restaurantReviewIdentifier.userID && (
            <div className="grid grid-cols-1 place-content-center">
              <button
                onClick={() => {
                  editRestaurantReviewGroup(
                    restaurantReviewIdentifier,
                    ModalType.EditPost
                  );
                  handleClosePopup();
                }}
                className="p-4 text-purple-600 text-base font-bold hover:text-purple-300 text-center"
              >
                Edit
              </button>

              <button
                onClick={handleDeletePost}
                className="p-4 text-purple-600 text-base font-bold hover:text-purple-300"
              >
                Delete
              </button>
            </div>
          )}
          {userId !== restaurantReviewIdentifier.userID && (
            <button
              onClick={handleReportPost}
              className="p-4 text-purple-600 text-base font-bold hover:text-purple-300 text-center"
            >
              Report post
            </button>
          )}

          <button
            onClick={handleClosePopup}
            className="p-4 text-base font-bold hover:text-purple-300 text-center"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }
};

export default SocialPopup;
