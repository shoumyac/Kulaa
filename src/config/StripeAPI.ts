import { api } from './api';

interface SetupIntentResponse {
  code: number;
  message: string;
  data: {
    id: string;
    clientSecret: string;
    status: string;
  };
}

interface PaymentIntentResponse {
  code: number;
  message: string;
  data: {
    id: string;
    status: string;
    paymentMethod: string;
  };
}

interface CustomerResponse {
  code: number;
  message: string;
  data: {
    customerId: string;
    email: string;
    createdAt: string;
  };
}

interface PaymentMethod {
  id: string;
  card: {
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
  };
}

interface PaymentMethodsResponse {
  code: number;
  message: string;
  data: {
    paymentMethods: PaymentMethod[];
  };
}

interface CheckoutIntentResponse {
  code: number;
  message: string;
  data: {
    id: string;
    status: string;
    paymentMethod: string;
    clientSecret: string;
  };
}

interface DeletePaymentMethodResponse {
  code: number;
  message: string;
  data: {
    id: string;
    type: string;
    card: {
      brand: string;
      last4: string;
      exp_month: number;
      exp_year: number;
    };
  };
}

export const StripeAPI = {
  /**
   * Creates a new Stripe customer
   * @param email Customer's email
   * @param userId User's ID in your system
   * @returns Promise with customer data
   */
  createCustomer: async (
    email: string,
    userId: string
  ): Promise<CustomerResponse> => {
    try {
      const response = await api.post('/api/v1/payment/create-customer', {
        email,
        userId,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  },

  /**
   * Gets a Stripe customer by user ID
   * @param userId User's ID in your system
   * @returns Promise with customer data
   */
  getCustomerByUserId: async (userId: string): Promise<CustomerResponse> => {
    try {
      const response = await api.get(`/api/v1/payment/customer/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error getting customer:', error);
      throw error;
    }
  },

  /**
   * Gets all saved payment methods for a customer
   * @param customerId Stripe customer ID
   * @returns Promise with payment methods data
   */
  getPaymentMethods: async (
    customerId: string
  ): Promise<PaymentMethodsResponse> => {
    try {
      const response = await api.get(
        `/api/v1/payment/payment-methods/${customerId}`
      );
      return response.data;
    } catch (error) {
      console.error('Error getting payment methods:', error);
      throw error;
    }
  },

  /**
   * Creates a SetupIntent for saving a card
   * @param customerId Optional Stripe Customer ID
   * @returns Promise with setup intent data
   */
  createSetupIntent: async (
    customerId?: string
  ): Promise<SetupIntentResponse> => {
    try {
      const response = await api.post('/api/v1/payment/create-setup-intent', {
        customerId,
        paymentMethodTypes: ['card'],
      });
      return response.data;
    } catch (error) {
      console.error('Error creating setup intent:', error);
      throw error;
    }
  },

  /**
   * Retrieves the status of a SetupIntent
   * @param setupIntentId The ID of the setup intent to retrieve
   * @returns Promise with setup intent status
   */
  getSetupIntent: async (
    setupIntentId: string
  ): Promise<PaymentIntentResponse> => {
    try {
      const response = await api.get(
        `/api/v1/payment/setup-intent/${setupIntentId}`
      );
      return response.data;
    } catch (error) {
      console.error('Error retrieving setup intent:', error);
      throw error;
    }
  },

  /**
   * Creates a PaymentIntent for making a payment with a saved card
   * @param amount Amount to charge in cents
   * @param paymentMethodId ID of the saved payment method
   * @param currency Currency code (default: 'usd')
   * @returns Promise with payment intent data
   */
  createPaymentIntent: async (
    amount: number,
    paymentMethodId: string,
    currency: string = 'usd'
  ): Promise<PaymentIntentResponse> => {
    try {
      const response = await api.post('/api/v1/payment/create-intent', {
        amount,
        currency,
        paymentMethodId,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw error;
    }
  },

  /**
   * Creates a CheckoutIntent for processing a payment
   * @param amount Amount to charge in cents
   * @param customerId Stripe customer ID
   * @param paymentMethodId ID of the saved payment method
   * @returns Promise with checkout intent data
   */
  createCheckoutIntent: async (
    amount: number,
    customerId: string,
    paymentMethodId: string
  ): Promise<CheckoutIntentResponse> => {
    try {
      const response = await api.post('/api/v1/payment/checkout-intent', {
        amount,
        customerId,
        paymentMethodId,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating checkout intent:', error);
      throw error;
    }
  },

  /**
   * Deletes a saved payment method
   * @param paymentMethodId ID of the payment method to delete
   * @returns Promise with deletion confirmation
   */
  deletePaymentMethod: async (
    paymentMethodId: string
  ): Promise<DeletePaymentMethodResponse> => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found');
      }

      const response = await api.delete(
        `/api/v1/payment/payment-method/${paymentMethodId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Error deleting payment method:', error);
      throw error;
    }
  },
};
