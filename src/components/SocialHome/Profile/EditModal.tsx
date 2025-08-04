import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import { X } from 'lucide-react';
import useAuthStore from '@/stores/use-auth-store';
import {
  useGetProfileByUserId,
  useUpdateProfileBio,
  useUploadProfileImage,
} from '@/data/use-user';
import { toastNotification } from '@/lib/utils';

interface EditModalProps {
  onClose: () => void;
  avatar: string; // Current user's avatar URL, passed from Profile
  onUpdateSuccess: () => void; // Callback to refresh Profile data upon success
}

const EditModal: React.FC<EditModalProps> = ({
  onClose,
  avatar,
  onUpdateSuccess,
}) => {
  const { user } = useAuthStore();
  const { mutateAsync: uploadImage, isPending: isUploadPending } =
    useUploadProfileImage();
  const { mutateAsync: updateBio, isPending: isUpdatePending } =
    useUpdateProfileBio();
  const { data: userData, refetch } = useGetProfileByUserId(user?.userId);

  // mode: "initial" shows the initial menu; "editPhoto" displays avatar editing; "editBio" displays bio editing mode
  const [mode, setMode] = useState<'initial' | 'editPhoto' | 'editBio'>(
    'initial'
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(avatar);
  const [bioText, setBioText] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generate preview URL when a file is selected
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  // Trigger the file input
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Update avatar: use FormData to upload the file, using token from localStorage for Authorization
  const handleUpdateAvatar = async () => {
    if (!selectedFile) {
      toastNotification(
        'No file selected. Please choose a file before updating.',
        'error'
      );
      return;
    }
    try {
      await uploadImage({
        userId: user?.userId || '',
        file: selectedFile,
      });
      onUpdateSuccess(); // Refresh Profile data
      onClose(); // Close Modal
      toastNotification('Avatar updated successfully', 'success');
    } catch (error) {
      console.error('Error updating avatar', error);
      toastNotification('Failed to update avatar', 'error');
    }
  };

  // Update bio: call API to update bio using the userId from localStorage
  const handleUpdateBio = async () => {
    try {
      const payload = { bio: bioText };
      await updateBio(payload);
      onUpdateSuccess(); // Refresh Profile data
      onClose(); // Close Modal
      toastNotification('Bio updated successfully', 'success');
      refetch();
    } catch (error) {
      console.error('Error updating bio', error);
      toastNotification('Failed to update bio', 'error');
    }
  };

  useEffect(() => {
    setBioText(userData?.bio || '');
  }, [userData]);

  if (mode === 'editPhoto') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-50 flex flex-col items-center bg-white rounded-[30px] p-6 w-[400px]"
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          <img
            src={previewUrl}
            alt="Avatar Preview"
            className="w-36 h-36 rounded-full object-cover mb-4"
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            onClick={triggerFileInput}
            disabled={isUploadPending}
            className="text-purpleKulaa text-lg font-medium py-4 w-full text-center"
          >
            Upload Photo
          </button>
          <button
            onClick={handleUpdateAvatar}
            className={
              'text-green-600 text-lg font-medium py-4 w-full text-center' +
              (isUploadPending ? ' opacity-50 cursor-not-allowed' : '')
            }
            disabled={isUploadPending}
          >
            {isUploadPending ? 'Uploading...' : 'Confirm'}
          </button>
          <button
            disabled={isUploadPending}
            onClick={() => setMode('initial')}
            className="text-red-500 text-lg font-medium py-4 w-full text-center"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'editBio') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-50 flex flex-col items-center bg-white rounded-[30px] p-6 w-[400px]"
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          <textarea
            value={bioText}
            onChange={(e) => setBioText(e.target.value)}
            placeholder="Enter your new bio..."
            className="w-full h-40 resize-none mb-4 p-2 border border-gray-300 rounded"
          />
          <button
            onClick={handleUpdateBio}
            disabled={isUpdatePending}
            className={
              'text-purpleKulaa text-lg font-medium py-4 w-full text-center' +
              (isUpdatePending ? ' opacity-50 cursor-not-allowed' : '')
            }
          >
            {isUpdatePending ? 'Updating...' : 'Update Bio'}
          </button>
          <button
            onClick={() => setMode('initial')}
            className="text-red-500 text-lg font-medium py-4 w-full text-center"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // Initial menu mode
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center">
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-50 w-80 bg-white rounded-[30px] p-6 flex flex-col items-center divide-y divide-gray-300"
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <button
          onClick={() => setMode('editPhoto')}
          className="text-purpleKulaa text-lg font-medium py-4 w-full text-center"
        >
          Edit Photo
        </button>
        <button
          onClick={() => setMode('editBio')}
          className="text-purpleKulaa text-lg font-medium py-4 w-full text-center"
        >
          Edit Bio
        </button>
        <button
          onClick={onClose}
          className="text-red-500 text-lg font-medium py-4 w-full text-center"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditModal;
