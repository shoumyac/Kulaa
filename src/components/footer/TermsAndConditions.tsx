function TermsAndConditions() {
  return (
    <div className="py-4 text-gray-600">
      <p>
        © {new Date().getFullYear()} Kula Global Limited.{' '}
        <a href="/terms-and-conditions" className="hover:underline">
          Terms & Conditions{' '}
        </a>
        /{' '}
        <a href="/privacy-policy" className="hover:underline">
          Privacy Policy
        </a>{' '}
        /{' '}
        <a href="/cookies-policy" className="hover:underline">
          Cookies Policy{' '}
        </a>
      </p>
    </div>
  );
}

export default TermsAndConditions;
