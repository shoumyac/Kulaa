

const OfferSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full flex flex-col items-center">
        {/* Email with checkmark icon */}
        <div className="relative w-48 h-48 mb-8">
          {/* Envelope */}
          <div className="absolute inset-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 150"
              className="w-full h-full"
            >
              <path
                d="M10,10 L190,10 L190,140 L10,140 Z"
                fill="none"
                stroke="#000"
                strokeWidth="1.5"
              />
              <path
                d="M10,10 L100,70 L190,10"
                fill="none"
                stroke="#000"
                strokeWidth="1.5"
              />
              <path
                d="M10,140 L80,80 M190,140 L120,80"
                fill="none"
                stroke="#000"
                strokeWidth="1.5"
              />
              <rect
                x="30"
                y="120"
                width="50"
                height="5"
                fill="#8039DD"
                rx="2"
                ry="2"
              />
            </svg>
          </div>

          {/* Checkmark card */}
          <div className="absolute top-5 left-1/2 transform -translate-x-1/2 w-28 h-28 bg-white border border-gray-300 shadow-md rotate-6">
            <div className="w-full h-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-16 h-16 text-[#8039DD]"
              >
                <path
                  fill="currentColor"
                  d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Success message */}
        <h1 className="text-3xl font-bold text-center mb-4">
          Offer Purchase Successful! 🙌
        </h1>

        {/* Description text */}
        <p className="text-gray-600 text-center text-lg mb-10">
          The offer will be sent to your email and can be used by presenting
          this email in the restaurant
        </p>

        {/* Home button */}
        <button
          onClick={() => navigate('/home')}
          className="w-full bg-[#8039DD] text-white py-3 px-6 rounded-lg text-center font-medium text-lg hover:bg-[#6a2bbb] transition-colors"
        >
          Home
        </button>
      </div>
    </div>
  );
};

export default OfferSuccess;
