import { useState, useEffect } from 'react';

import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { StripeAPI } from '@/config/StripeAPI';
import { STRIPE_CONFIG } from '@/config/stripe';

// Load Stripe with the publishable key from config
const stripePromise = loadStripe(STRIPE_CONFIG.PUBLISHABLE_KEY);

const ELEMENT_OPTIONS = {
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

interface CardFormProps {
  clientSecret: string;
  onSuccess: () => void;
}

const CardForm = ({ clientSecret, onSuccess }: CardFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [postalCode, setPostalCode] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);

    try {
      const cardNumberElement = elements.getElement(CardNumberElement);
      const cardExpiryElement = elements.getElement(CardExpiryElement);
      const cardCvcElement = elements.getElement(CardCvcElement);

      if (!cardNumberElement || !cardExpiryElement || !cardCvcElement) {
        throw new Error('Card elements not found');
      }

      const result = await stripe.confirmCardSetup(clientSecret, {
        payment_method: {
          card: cardNumberElement,
          billing_details: {
            address: {
              postal_code: postalCode,
            },
          },
        },
      });

      if (result.error) {
        console.error('Stripe error:', result.error.message);
      } else {
        onSuccess();
      }
    } catch (err) {
      console.error('Error saving card:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6">
        <label className="block text-gray-900 font-medium mb-2">
          Card number
        </label>
        <div className="relative">
          <div className="px-4 py-3 border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-purple-primary">
            <CardNumberElement options={ELEMENT_OPTIONS} />
          </div>
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png"
              alt="Mastercard"
              className="h-6 w-10 object-contain"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png"
              alt="Visa"
              className="h-6 w-10 object-contain"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png"
              alt="American Express"
              className="h-6 w-10 object-contain"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-900 font-medium mb-2">
            Expiry Date
          </label>
          <div className="px-4 py-3 border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-purple-primary">
            <CardExpiryElement options={ELEMENT_OPTIONS} />
          </div>
        </div>
        <div>
          <label className="block text-gray-900 font-medium mb-2">CVV</label>
          <div className="px-4 py-3 border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-purple-primary">
            <CardCvcElement options={ELEMENT_OPTIONS} />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-gray-900 font-medium mb-2">
          Postal Code
        </label>
        <input
          type="text"
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
          placeholder="Enter postal code"
          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-primary"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-[#8039DD] text-white py-4 rounded-lg font-medium hover:bg-[#6a2bbb] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Adding card...' : 'Add card'}
      </button>
    </form>
  );
};

const AddNewCard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/initial-payment';
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeSetupIntent = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          throw new Error('User ID not found');
        }
        const customer = await StripeAPI.getCustomerByUserId(userId);
        if (customer?.data?.customerId) {
          const response = await StripeAPI.createSetupIntent(
            customer.data.customerId
          );
          setClientSecret(response.data.clientSecret);
        }
      } catch (error) {
        console.error('Error initializing setup intent:', error);
        setError('Failed to initialize card form. Please try again.');
      }
    };

    initializeSetupIntent();
  }, []);

  const handleSuccess = () => {
    navigate('/saved-cards', { state: { from } });
  };

  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen">
      <div className="bg-white rounded-3xl w-full max-w-2xl p-8 mx-4">
        <div className="mb-6">
          <button
            onClick={() => navigate('/saved-cards', { state: { from } })}
            className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-800"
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

        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          Add a new card
        </h1>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md text-red-600">
            {error}
          </div>
        )}

        {clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CardForm clientSecret={clientSecret} onSuccess={handleSuccess} />
          </Elements>
        ) : (
          <div className="text-center text-gray-500">Loading card form...</div>
        )}
      </div>
    </div>
  );
};

export default AddNewCard;
