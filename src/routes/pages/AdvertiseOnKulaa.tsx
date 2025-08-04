export default function AdvertiseOnKulaa() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="w-full flex flex-col justify-start items-center flex-grow px-4 py-20 font-poppins bg-gray-50">
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Advertising on kulaa
          </h1>
          <div className="text-lg leading-relaxed text-gray-600 mb-12 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Why advertise with kulaa?
              </h2>
              <p>
                Kulaa gives restaurants the freedom to focus on their business
                by creating the first fully automated marketing tool for
                restaurants to attract new business & promote special offers.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                How it works
              </h2>
              <p>Restaurants buy kulaa credits.</p>
              <p>
                When one of our users clicks your booking link or buys your
                offer, credits are deducted from your balance. This approach
                gives restaurants the confidence that they are only charged when
                meaningful action is taken with their business.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Rates
              </h2>
              <p>Deals = 10% of sale price</p>
              <p>Booking URL clicks £2 per click</p>
            </div>

            <div className="mt-8">
              <button className="bg-purple-600 text-white font-semibold py-3 w-48 rounded-full hover:bg-purple-700 transition duration-300">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
