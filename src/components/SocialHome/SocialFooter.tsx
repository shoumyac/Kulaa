

function SocialFooter() {
  return (
    <footer className="px-6 py-4 border-t text-center text-xs text-gray-600">
      <div className="space-y-2">
        <div className="flex justify-center flex-wrap space-x-2">
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <Link to="/jobs" className="hover:underline">
            Jobs
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
          <Link to="/locations" className="hover:underline">
            Locations
          </Link>
          <Link to="/popular" className="hover:underline">
            Popular
          </Link>
        </div>
        <div className="flex justify-center flex-wrap space-x-4">
          <Link to="/terms" className="hover:underline">
            Terms
          </Link>
          <Link to="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link to="/cookies" className="hover:underline">
            Cookies
          </Link>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-4">
        © {new Date().getFullYear()} Kulaa Global Limited.
      </p>
    </footer>
  );
}

export default SocialFooter;
