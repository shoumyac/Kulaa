import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faUniversity } from '@fortawesome/free-solid-svg-icons';
import { faCreditCard as faCreditCardRegular } from '@fortawesome/free-regular-svg-icons';
import { loadStripe } from '@stripe/stripe-js';
import { StripeAPI } from '@/config/StripeAPI';
import { STRIPE_CONFIG } from '@/config/stripe';


// Load Stripe with the publishable key from config
const stripePromise = loadStripe(STRIPE_CONFIG.PUBLISHABLE_KEY);

interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}

const BuyCredits = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [savedCardId, setSavedCardId] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedCards, setSavedCards] = useState<SavedCard[]>([]);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Handle selected card from SavedCards page
  useEffect(() => {
    if (location.state?.selectedCardId) {
      setSavedCardId(location.state.selectedCardId);
      // Clear the state to prevent re-selection on re-render
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Get or create customer when component mounts
  useEffect(() => {
    const initializeCustomer = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          throw new Error('User ID not found');
        }
        const response = await StripeAPI.getCustomerByUserId(userId);
        setCustomerId(response.data.customerId);

        // Load saved cards
        const paymentMethodsResponse = await StripeAPI.getPaymentMethods(
          response.data.customerId
        );
        setSavedCards(
          paymentMethodsResponse.data.paymentMethods.map((pm) => ({
            id: pm.id,
            brand: pm.card.brand,
            last4: pm.card.last4,
            expMonth: pm.card.expMonth,
            expYear: pm.card.expYear,
          }))
        );
      } catch (err) {
        console.error('Error initializing customer:', err);
        setError(
          'Failed to initialize payment system. Please try again later.'
        );
      }
    };

    initializeCustomer();
  }, []);

  useEffect(() => {
    const createSetupIntent = async () => {
      if (paymentMethod === 'credit' && !clientSecret && customerId) {
        try {
          const response = await StripeAPI.createSetupIntent(customerId);
          setClientSecret(response.data.clientSecret);
        } catch (err) {
          setError('Failed to initialize payment form. Please try again.');
          console.error('Error creating setup intent:', err);
        }
      }
    };

    createSetupIntent();
  }, [paymentMethod, customerId, clientSecret]);

  const handleCheckout = async () => {
    if (paymentMethod === 'credit' && savedCardId && customerId) {
      try {
        // Convert price to cents (assuming the price is in dollars)
        const amount = 9150; // $91.50 in cents
        const response = await StripeAPI.createCheckoutIntent(
          amount,
          customerId,
          savedCardId
        );
        console.log('Checkout intent created:', response);

        if (response.data.status === 'requires_confirmation') {
          // Get Stripe instance
          const stripe = await stripePromise;
          if (!stripe) {
            throw new Error('Stripe failed to initialize');
          }

          // Confirm the payment with the saved card
          const result = await stripe.confirmCardPayment(
            response.data.clientSecret,
            {
              payment_method: savedCardId,
            }
          );

          if (result.error) {
            console.error('Payment confirmation error:', result.error);
            setError(
              result.error.message ||
                'Payment confirmation failed. Please try again.'
            );
          } else if (result.paymentIntent.status === 'succeeded') {
            console.log('✅ Payment successful!');
            navigate('/credits-success');
          } else {
            setError('Payment processing failed. Please try again.');
          }
        } else if (response.data.status === 'succeeded') {
          navigate('/credits-success');
        } else {
          setError('Payment processing failed. Please try again.');
        }
      } catch (err) {
        console.error('Error creating checkout intent:', err);
        setError('Failed to process payment. Please try again.');
      }
    }
  };

  return (
    <div className="bg-gray-50 font-inter">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <main className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">
          {/* Back Button */}
          <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-md mb-6">
            <FontAwesomeIcon icon={faChevronLeft} className="text-black" />
          </button>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-600">
              {error}
            </div>
          )}

          {/* Offer Details */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Advertise on kulaa </h2>
            <div className="flex items-center">
              <img
                src="src/assets/kulaa-logo.png"
                alt="Food dish"
                className="w-20 h-20 rounded-lg object-cover mr-4"
              />
              <div>
                <h3 className="text-lg font-semibold">50 kulaa credits</h3>
                <a href="#" className="text-gray-500 text-sm underline">
                  view details
                </a>
              </div>
            </div>
          </section>

          <hr className="border-gray-100 my-6" />

          {/* Payment Method */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

            <div className="mb-3">
              <label
                className={`flex items-center p-3 border ${paymentMethod === 'credit' ? 'border-purple-primary bg-purple-light' : 'border-gray-200'} rounded-md cursor-pointer`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'credit'}
                  onChange={() => setPaymentMethod('credit')}
                  className="form-radio text-purple-primary h-4 w-4"
                />
                <div className="ml-3 flex items-center justify-between w-full">
                  <div className="flex items-center">
                    <FontAwesomeIcon
                      icon={faCreditCardRegular}
                      className="mr-2"
                    />
                    <span>Credit/Debit Card</span>
                  </div>
                  <div className="flex items-center text-purple-primary">
                    <button
                      onClick={() =>
                        navigate('/saved-cards', {
                          state: { from: location.pathname },
                        })
                      }
                      className="flex items-center hover:text-[#6a2bbb] transition"
                    >
                      <span className="mr-1">
                        {savedCards.length > 0
                          ? `${savedCards.length} card(s) saved`
                          : 'Choose a card'}
                      </span>
                      <FontAwesomeIcon
                        icon={faChevronLeft}
                        className="text-xs rotate-180"
                      />
                    </button>
                  </div>
                </div>
              </label>

              {/* Display selected card if any */}
              {savedCardId &&
                savedCards.find((card) => card.id === savedCardId) && (
                  <div className="mt-4 p-4 border border-gray-200 rounded-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center">
                          <span className="capitalize font-medium">
                            {
                              savedCards.find((card) => card.id === savedCardId)
                                ?.brand
                            }
                          </span>
                          <span className="ml-2 text-gray-600">
                            ••••{' '}
                            {
                              savedCards.find((card) => card.id === savedCardId)
                                ?.last4
                            }
                          </span>
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          Expires{' '}
                          {
                            savedCards.find((card) => card.id === savedCardId)
                              ?.expMonth
                          }
                          /
                          {
                            savedCards.find((card) => card.id === savedCardId)
                              ?.expYear
                          }
                        </div>
                      </div>
                      <button
                        onClick={() => navigate('/saved-cards')}
                        className="text-[#8039DD] hover:text-[#6a2bbb] font-medium"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                )}
            </div>

            <div className="mb-3">
              <label
                className={`flex items-center p-3 border ${paymentMethod === 'virtual' ? 'border-purple-primary bg-purple-light' : 'border-gray-200'} rounded-md cursor-pointer`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'virtual'}
                  onChange={() => setPaymentMethod('virtual')}
                  className="form-radio text-purple-primary h-4 w-4"
                />
                <div className="ml-3 flex items-center">
                  <FontAwesomeIcon icon={faUniversity} className="mr-2" />
                  <span>Virtual Account</span>
                </div>
              </label>
            </div>

            <div>
              <label
                className={`flex items-center p-3 border ${paymentMethod === 'ewallet' ? 'border-purple-primary bg-purple-light' : 'border-gray-200'} rounded-md cursor-pointer`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'ewallet'}
                  onChange={() => setPaymentMethod('ewallet')}
                  className="form-radio text-purple-primary h-4 w-4"
                />
                <div className="ml-3 flex items-center">
                  <FontAwesomeIcon
                    icon={faCreditCardRegular}
                    className="mr-2"
                  />
                  <span>E-Wallet</span>
                </div>
              </label>
            </div>
          </section>

          <hr className="border-gray-100 my-6" />

          {/* Payment Summary */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Payment summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Coupon price</span>
                <span className="font-medium">$100</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Discount</span>
                <span className="text-green-500">- $10</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Tax & services</span>
                <span className="font-medium">$15</span>
              </div>
            </div>

            <div className="flex justify-between font-semibold text-lg">
              <span>Total Price</span>
              <span>$105</span>
            </div>
          </section>

          {/* Agreement and Auto Top-up Checkboxes */}
          <div className="mb-6 flex flex-col items-center space-y-4 w-full">
            <label className="flex items-center w-full max-w-xl px-2 py-1 space-x-3">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-purple-primary rounded-lg min-w-[20px] min-h-[20px]"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                required
              />
              <span className="text-gray-400 text-sm leading-snug">
                By continuing you agree to Kulaa's{' '}
                <Link
                  to="/credit-terms"
                  className="font-semibold text-black hover:text-gray-600"
                >
                  Credit Terms & Conditions
                </Link>
              </span>
            </label>
            <label className="flex items-center w-full max-w-xl px-2 py-1 space-x-3">
              <input
                type="checkbox"
                className="form-checkbox h-5 w-5 text-purple-primary rounded-lg min-w-[20px] min-h-[20px]"
              />
              <span className="text-gray-500 text-sm leading-snug">
                Never miss a sale - Top up with automatic top up to connect with
                users when your account is 0 (recommended)
              </span>
            </label>
          </div>

          {/* Checkout Button */}
          <button
            className="w-full bg-[#8039DD] hover:bg-[#6a2bbb] text-white font-medium py-3 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              (paymentMethod === 'credit' && !savedCardId) || !termsAccepted
            }
            onClick={handleCheckout}
          >
            Proceed to checkout
          </button>
        </main>
      </div>
    </div>
  );
};

export default BuyCredits;
