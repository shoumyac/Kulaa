

const CreditsSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full flex flex-col items-center">
        <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
          <img
            src="src/assets/kulaa-logo.png"
            alt="Food dish"
            className="w-20 h-20 rounded-lg object-cover"
          />
        </div>

        {/* Success message */}
        <h1 className="text-3xl font-bold text-center mb-4">
          Credits Purchase Successful! 🙌
        </h1>

        {/* Description text */}
        <p className="text-gray-600 text-center mb-10 leading-relaxed">
          Kulaa will begin advertising your restaurant, top dishes & offers on
          our platform & your credits will only be deducted when a user buys
          your offer or books your restaurant.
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

export default CreditsSuccess;
