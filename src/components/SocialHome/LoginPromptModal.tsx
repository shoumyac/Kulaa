'use client';

// components/LoginPromptModal.tsx
import React from 'react';
import Login from '@/routes/pages/Login';

interface Props {
  onClose: () => void;
}

const LoginPromptModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl shadow-lg w-[80vh] h-[800px] max-w-full mx-4 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <Login isPopup />
      </div>
    </div>
  );
};

export default LoginPromptModal;
