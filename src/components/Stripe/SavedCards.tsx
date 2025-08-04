import { useState, useEffect } from 'react';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { StripeAPI } from '@/config/StripeAPI';
import { STRIPE_CONFIG } from '@/config/stripe';


// Load Stripe with the publishable key from config
const stripePromise = loadStripe(STRIPE_CONFIG.PUBLISHABLE_KEY);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
};

interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}

interface CardInputFormProps {
  clientSecret: string;
  onCardSaved: () => void;
}

const CardInputForm = ({ clientSecret, onCardSaved }: CardInputFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProcessing(true);
    setError(null);

    if (!stripe || !elements) {
      return;
    }

    try {
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        throw new Error('Card element not found');
      }

      const result = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: 'Customer Name', // You might want to get this from your form
          },
        },
      });

      if (result.error) {
        setError(result.error.message || 'An error occurred');
      } else if (result.setupIntent?.payment_method) {
        console.log('Success! Payment method saved');
        onCardSaved();
      }
    } catch {
      setError('An unexpected error occurred.');
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="p-4 border border-gray-200 rounded-md">
        <CardElement options={CARD_ELEMENT_OPTIONS} />
      </div>
      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
      <button
        type="submit"
        disabled={!stripe || processing}
        className="mt-4 w-full bg-[#8039DD] hover:bg-[#6a2bbb] text-white font-medium py-2 px-4 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {processing ? 'Saving...' : 'Save Card'}
      </button>
    </form>
  );
};

const SavedCards = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/initial-payment';
  const [savedCards, setSavedCards] = useState<SavedCard[]>([]);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [showNewCardForm, setShowNewCardForm] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const loadSavedCards = async (customerId: string) => {
    try {
      const paymentMethodsResponse =
        await StripeAPI.getPaymentMethods(customerId);
      console.log('Payment Methods Response:', paymentMethodsResponse);
      const mappedCards = paymentMethodsResponse.data.paymentMethods.map(
        (pm) => {
          console.log('Processing card:', pm);
          return {
            id: pm.id,
            brand: pm.card.brand,
            last4: pm.card.last4,
            expMonth: pm.card.expMonth,
            expYear: pm.card.expYear,
          };
        }
      );
      console.log('Mapped Cards:', mappedCards);
      setSavedCards(mappedCards);
    } catch (error) {
      console.error('Error loading saved cards:', error);
      setError('Failed to load saved cards');
    }
  };

  useEffect(() => {
    const initializeCustomer = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          throw new Error('User ID not found');
        }
        const customer = await StripeAPI.getCustomerByUserId(userId);
        if (customer?.data?.customerId) {
          setCustomerId(customer.data.customerId);
          await loadSavedCards(customer.data.customerId);
        }
      } catch (error) {
        console.error('Error initializing customer:', error);
        setError('Failed to load saved cards');
      }
    };

    initializeCustomer();
  }, []);

  const handleAddNewCard = () => {
    navigate('/add-new-card', { state: { from } });
  };

  const handleCardSaved = async () => {
    if (!customerId) return;

    try {
      const paymentMethodsResponse =
        await StripeAPI.getPaymentMethods(customerId);
      setSavedCards(
        paymentMethodsResponse.data.paymentMethods.map((pm) => ({
          id: pm.id,
          brand: pm.card.brand,
          last4: pm.card.last4,
          expMonth: pm.card.expMonth,
          expYear: pm.card.expYear,
        }))
      );
      setShowNewCardForm(false);
      setClientSecret(null);
    } catch (err) {
      console.error('Error refreshing saved cards:', err);
      setError('Failed to refresh saved cards. Please try again.');
    }
  };

  const handleSelectCard = (cardId: string) => {
    setSelectedCardId(cardId);
  };

  const handleSubmit = () => {
    if (selectedCardId) {
      navigate(from, { state: { selectedCardId } });
    }
  };

  const handleDeleteCard = async (cardId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card selection when clicking delete
    if (!confirm('Are you sure you want to delete this card?')) {
      return;
    }

    setIsDeleting(cardId);
    try {
      await StripeAPI.deletePaymentMethod(cardId);
      setSavedCards(savedCards.filter((card) => card.id !== cardId));
      if (selectedCardId === cardId) {
        setSelectedCardId(null);
      }
    } catch (error) {
      console.error('Error deleting card:', error);
      setError('Failed to delete card. Please try again.');
    } finally {
      setIsDeleting(null);
    }
  };

  const getCardLogo = (brand: string): string | undefined => {
    switch (brand.toLowerCase()) {
      case 'visa':
        return 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png';
      case 'mastercard':
        return 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png';
      case 'amex':
        return 'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg';
      default:
        return undefined;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 mx-4">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate(from)}
            className="p-3 rounded-full hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-6">Choose credit card</h1>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-600">
            {error}
          </div>
        )}

        {/* Saved Cards List */}
        <div className="space-y-4">
          {savedCards.map((card) => {
            console.log('Rendering card expiry:', {
              expMonth: card.expMonth,
              expYear: card.expYear,
            });
            return (
              <div
                key={card.id}
                className="card-container p-4 flex items-center justify-between"
                onClick={() => handleSelectCard(card.id)}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mr-4">
                    {getCardLogo(card.brand) ? (
                      <img
                        src={getCardLogo(card.brand)}
                        alt={`${card.brand} logo`}
                        className="w-10 h-auto"
                      />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-blue-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                        />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium">
                      {card.brand} ending in {card.last4}
                    </p>
                    <p className="text-gray-500">
                      Expiry{' '}
                      {card.expMonth?.toString().padStart(2, '0') || 'MM'}/
                      {card.expYear || 'YYYY'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={(e) => handleDeleteCard(card.id, e)}
                    disabled={isDeleting === card.id}
                    className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors disabled:opacity-50"
                  >
                    {isDeleting === card.id ? (
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    )}
                  </button>
                  <div
                    className={`radio-custom ${selectedCardId === card.id ? 'selected' : ''}`}
                  ></div>
                </div>
              </div>
            );
          })}

          {/* Add New Card */}
          {!showNewCardForm && (
            <div
              className="card-container p-4 flex items-center justify-between cursor-pointer"
              onClick={handleAddNewCard}
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mr-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-purple-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>
                <p className="font-medium">Add new card</p>
              </div>
              <div className="add-button"></div>
            </div>
          )}
        </div>

        {/* Add New Card Form */}
        {showNewCardForm && clientSecret && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-4">Add New Card</h2>
            <Elements stripe={stripePromise}>
              <CardInputForm
                clientSecret={clientSecret}
                onCardSaved={handleCardSaved}
              />
            </Elements>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedCardId}
          className="w-full bg-[#8039DD] text-white py-4 rounded-xl mt-8 font-medium hover:bg-[#6a2bbb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Choose credit card
        </button>
      </div>

      <style>{`
                .card-container {
                    border-radius: 12px;
                    border: 1px solid #e5e7eb;
                }
                .radio-custom {
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    border: 2px solid #d1d5db;
                    position: relative;
                }
                .radio-custom.selected {
                    border: 2px solid #7e3af2;
                }
                .radio-custom.selected::after {
                    content: "";
                    width: 12px;
                    height: 12px;
                    background-color: #7e3af2;
                    border-radius: 50%;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .add-button {
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    border: 2px solid #000;
                    position: relative;
                }
                .add-button::before {
                    content: "";
                    width: 12px;
                    height: 2px;
                    background-color: #000;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
                .add-button::after {
                    content: "";
                    width: 2px;
                    height: 12px;
                    background-color: #000;
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
            `}</style>
    </div>
  );
};

export default SavedCards;
