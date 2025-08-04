import React, { useState, useRef, ChangeEvent } from 'react';
import { api } from '@/config/api.ts';
import { X } from 'lucide-react';

interface EditModalProps {
  onClose: () => void;
  avatar: string; // Current user's avatar URL, passed from Profile
  // profileId is no longer used for update bio
  onUpdateSuccess: () => void; // Callback to refresh Profile data upon success
}

const EditModal: React.FC<EditModalProps> = ({
  onClose,
  avatar,
  onUpdateSuccess,
}) => {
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
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No userId found in local storage.');
      return;
    }
    if (!selectedFile) {
      console.error('No file selected. Please choose a file before updating.');
      return;
    }
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      const response = await api.post(
        `/profiles/uploadImage/${userId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      console.log(response.data.message);
      onUpdateSuccess(); // Refresh Profile data
      onClose(); // Close Modal
      window.location.reload();
    } catch (error) {
      console.error('Error updating avatar', error);
    }
  };

  // Update bio: call API to update bio using the userId from localStorage
  const handleUpdateBio = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      console.error('No userId found in local storage.');
      return;
    }
    console.log('Updating bio using userId:', userId);
    try {
      const payload = { bio: bioText };
      const response = await api.post(
        `/profiles/updateBio/${userId}`,
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      console.log(response.data.message);
      onUpdateSuccess(); // Refresh Profile data
      onClose(); // Close Modal
      window.location.reload();
    } catch (error) {
      console.error('Error updating bio', error);
    }
  };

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
            className="text-purpleKulaa text-lg font-medium py-4 w-full text-center"
          >
            Upload Photo
          </button>
          <button
            onClick={handleUpdateAvatar}
            className="text-green-600 text-lg font-medium py-4 w-full text-center"
          >
            Confirm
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
            className="text-purpleKulaa text-lg font-medium py-4 w-full text-center"
          >
            Update Bio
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
