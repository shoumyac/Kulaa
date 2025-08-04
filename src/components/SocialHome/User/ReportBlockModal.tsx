interface ReportBlockModalProps {
  onClose: () => void;
}

const ReportBlockModal: React.FC<ReportBlockModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-10 flex items-center justify-center"
      onClick={onClose} // Close modal when clicking on the backdrop
    >
      {/* Modal */}
      <div
        className="w-[300px] bg-white rounded-lg p-6 text-center shadow-lg"
        onClick={(e) => e.stopPropagation()} // Prevent click events inside the modal from propagating to the backdrop
      >
        {/* Block Button */}
        <button
          className="w-full py-3 text-purple-600 font-bold text-lg"
          onClick={() => {
            console.log('User blocked');
            onClose();
          }}
        >
          Block
        </button>

        <hr className="my-2 border-gray-300" />

        {/* Report Button */}
        <button
          className="w-full py-3 text-purple-600 font-bold text-lg"
          onClick={() => {
            console.log('User reported');
            onClose();
          }}
        >
          Report
        </button>

        <hr className="my-2 border-gray-300" />

        {/* Cancel Button */}
        <button
          className="w-full py-3 text-black font-bold text-lg"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ReportBlockModal;
