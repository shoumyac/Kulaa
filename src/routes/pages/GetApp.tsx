import { Link } from 'react-router-dom';

export default function GetApp() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="w-full flex flex-col justify-start items-center flex-grow px-4 py-20 font-poppins bg-gray-50">
        <div className="max-w-2xl w-full">
          <Link
            to="/"
            className="text-purple-600 hover:underline mb-6 inline-block"
          >
            &lt; Back
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mb-8">
            Be the first to unlock restaurant rewards on our app!
          </h1>
          <p className="text-lg leading-relaxed text-gray-600 mb-8">
            Gain early access to the kulaa app and be the first to unlock
            restaurant rewards, discover hidden menu items & share your food
            journey with friends.
          </p>
          <form className="space-y-6">
            <div>
              <label htmlFor="first-name" className="sr-only">
                First Name
              </label>
              <input
                type="text"
                id="first-name"
                placeholder="First Name"
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-purple-600 focus:border-purple-600"
              />
            </div>
            <div>
              <label htmlFor="last-name" className="sr-only">
                Last Name
              </label>
              <input
                type="text"
                id="last-name"
                placeholder="Last Name"
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-purple-600 focus:border-purple-600"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-purple-600 focus:border-purple-600"
              />
            </div>
            <div>
              <label htmlFor="phone" className="sr-only">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-full border border-gray-300 focus:ring-purple-600 focus:border-purple-600"
              />
            </div>
            <div className="mt-8">
              <button
                type="submit"
                className="w-full bg-purple-600 text-white font-semibold py-3 rounded-full hover:bg-purple-700 transition duration-300"
              >
                Join
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
