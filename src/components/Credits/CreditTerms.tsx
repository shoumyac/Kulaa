
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';

const CreditTerms = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white font-sans text-kulaa-gray">
      <div className="max-w-3xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-md mb-6 hover:bg-gray-50"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-black" />
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-4">
          Kulaa Coins Terms & Conditions
        </h1>

        {/* Introduction */}
        <p className="mb-6 text-base leading-relaxed">
          These Terms and Conditions ("Terms") govern the purchase, use, and
          redemption of Kulaa Coins ("Coins") by restaurants ("you" or
          "Restaurant") on the Kulaa platform ("we," "us," "our," or "Kulaa").
          By purchasing or using Kulaa Coins, you agree to be bound by these
          Terms.
        </p>

        {/* Section 1 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">1. About Kulaa Coins</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Kulaa Coins are credits purchased in advance by Restaurants for
              use on the Kulaa platform.
            </li>
            <li>
              Coins are only deducted when:
              <ul className="list-disc pl-6 mt-2 space-y-2">
                <li>
                  A user purchases your special deal or promotion listed on
                  Kulaa.
                </li>
                <li>
                  A user books your restaurant via your Kulaa advertising
                  listing.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Section 2 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">2. Purchasing Kulaa Coins</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Coins must be purchased in advance through your Kulaa account.
            </li>
            <li>
              Coin purchases are non-refundable, except where required by
              applicable law.
            </li>
            <li>
              Coin prices and purchase options are subject to change, but any
              changes will not affect Coins already purchased.
            </li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">
            3. Use and Deduction of Coins
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Coins will be automatically deducted from your balance when a
              qualifying user action occurs (purchase or booking).
            </li>
            <li>
              The number of Coins deducted per action will be based on the rate
              communicated to you at the time of listing or advertising.
            </li>
            <li>
              You are responsible for maintaining a sufficient balance of Coins.
              If your balance is insufficient, your promotions or listings may
              be paused until additional Coins are purchased.
            </li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">4. Expiry of Coins</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Unless otherwise stated, purchased Coins are valid for 12 months
              from the date of purchase.
            </li>
            <li>
              Unused Coins will expire after the validity period and will not be
              refunded or carried over.
            </li>
          </ul>
        </div>

        {/* Section 5 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">
            5. Termination and Suspension
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              We reserve the right to suspend or terminate your access to Kulaa
              Coins if you breach these Terms or our broader Restaurant Terms of
              Service.
            </li>
            <li>
              In the event of suspension or termination, unused Coins may be
              forfeited.
            </li>
          </ul>
        </div>

        {/* Section 6 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">6. Changes to Terms</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>We may update or amend these Terms from time to time.</li>
            <li>
              Any material changes will be notified to you via email or through
              your Kulaa account. Continued use of Kulaa Coins after changes are
              posted constitutes your acceptance of the updated Terms.
            </li>
          </ul>
        </div>

        {/* Section 7 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">7. Limitation of Liability</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Kulaa Coins have no cash value and cannot be exchanged for cash.
            </li>
            <li>
              We are not responsible for any loss or damage arising from the
              use, loss, or expiration of Kulaa Coins, except to the extent
              required by law.
            </li>
          </ul>
        </div>

        {/* Section 8 */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">8. Contact</h2>
          <p className="mb-2">
            For any questions regarding Kulaa Coins, please contact us at:
          </p>
          <p className="mb-1">
            Email: <span className="font-medium">team@kulaa.co.uk</span>
          </p>
          <p>Address: 145 City Rd, London EC1V 1AZ, United Kingdom</p>
        </div>
      </div>
    </div>
  );
};

export default CreditTerms;
