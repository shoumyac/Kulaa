import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import { ModalType } from '../components/Modals/ModalType';
import EditReviewGroup from '@/components/EditReviewGroup/EditReviewGroup';
import { RestaurantReviewIdentifier } from '@/components/EditReviewGroup/EditReviewGroup';
import PostCreationModal from '@/components/MakePost/PostModalNew';
import SocialSidebar from '@/components/SocialHome/SocialSidebar';
import HeaderFloating from '@/components/HeaderFloating/HeaderFloating';
import LoginPromptModal from '@/components/SocialHome/LoginPromptModal';
import useModalsStore from '@/stores/use-modals.store';
import useAuthStore from '@/stores/use-auth-store';

export default function Layout() {
  const { isAuthUser } = useAuthStore();

  const [isPostModalOpen, setPostModalOpen] = useState(false);
  const openPostModal = () => setPostModalOpen(true);
  const closePostModal = () => setPostModalOpen(false);

  const { isLoginPromptModalOpen, closeLoginPromptModal } = useModalsStore();

  //Indicates which modal should be displayed (create, edit, delete etc)
  const [DisplayedModal, setDisplayedModal] = useState<ModalType>();
  //Post that action (e.g edit, delete etc) has been selected for
  const [restaurantReviewGroup, setRestaruantReviewGroup] =
    useState<RestaurantReviewIdentifier>({
      userID: '',
      restaurantID: '', //Restaurant for review
    });
  /*
  Wrapper functions setting targetted post and displayed Modal
  Allows for additional validation of parameters if required
  */
  const closeModal = () => {
    setDisplayedModal(ModalType.None);
    setRestaruantReviewGroup({
      userID: '',
      restaurantID: '', //Restaurant for review
    });
  };

  const editRestaurantReviewGroup = (
    restaurantReviewIdentifier: RestaurantReviewIdentifier,
    type: ModalType
  ) => {
    //Closes the currentModal
    closeModal();
    //Opens a modal of the correct type for a given post
    setRestaruantReviewGroup(restaurantReviewIdentifier);
    setDisplayedModal(type);
  };

  return (
    <div className={'w-full'}>
      {/* PostModal Component */}
      {/* <PostModal isOpen={isPostModalOpen} onClose={closePostModal} /> */}
      {isPostModalOpen && (
        <PostCreationModal
          open={isPostModalOpen}
          onOpenChange={closePostModal}
        />
      )}
      {restaurantReviewGroup.restaurantID != '' && (
        <EditReviewGroup
          restaurantReviewGroup={restaurantReviewGroup}
          isOpen={DisplayedModal == ModalType.EditPost}
          onClose={closeModal}
        />
      )}

      <div className="flex h-screen">
        {/* profile float right top */}

        {isAuthUser && <HeaderFloating />}

        <SocialSidebar openPostModal={openPostModal} />
        <div className="w-full">
          <Outlet
            context={{ openPostModal, editRestaurantReviewGroup, closeModal }}
          />
        </div>

        {isLoginPromptModalOpen && (
          <LoginPromptModal onClose={closeLoginPromptModal} />
        )}
      </div>
    </div>
  );
}
