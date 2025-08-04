import React from 'react';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuspend: () => void;
  onDelete: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onSuspend,
  onDelete,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 m-4 max-w-sm w-full text-center">
        <p className="text-gray-800 text-lg mb-6 font-semibold">
          Deleting means all data will be permanently lost. Would you like to
          suspend instead?
        </p>

        <div className="">
          <button
            onClick={onSuspend}
            className="w-full py-5 text-purple-600 font-semibold border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200"
          >
            Yes
          </button>
          <button
            onClick={onClose} // Or a different action if 'No' should do something else
            className="w-full py-5 text-gray-800 font-semibold border-b border-gray-200 hover:bg-gray-50 transition-colors duration-200"
          >
            No
          </button>
          <button onClick={onDelete} className="w-full py-5 ">
            Permanently Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
