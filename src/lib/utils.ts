import { type ClassValue, clsx } from 'clsx';
import { Bounce, toast } from 'react-toastify';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const currencyMap = {
  USD: '$', // US Dollar
  EUR: '€', // Euro
  GBP: '£', // British Pound
  JPY: '¥', // Japanese Yen
  AUD: '$', // Australian Dollar
  CAD: 'C$', // Canadian Dollar
  CHF: 'Fr', // Swiss Franc
  CNY: '¥', // Chinese Yuan
  SEK: 'kr', // Swedish Krona
  NZD: 'NZ$', // New Zealand Dollar
  MXN: '$', // Mexican Peso
  SGD: 'S$', // Singapore Dollar
  HKD: 'HK$', // Hong Kong Dollar
  NOK: 'kr', // Norwegian Krone
  KRW: '₩', // South Korean Won
  TRY: '₺', // Turkish Lira
  INR: '₹', // Indian Rupee
  BRL: 'R$', // Brazilian Real
  ZAR: 'R', // South African Rand
  RUB: '₽', // Russian Ruble
} as const;

type CurrencyCode = keyof typeof currencyMap;

export const currencyCodeToSymbol = (code: string): string => {
  return code in currencyMap ? currencyMap[code as CurrencyCode] : code;
};

export const toastNotification = (
  message: string,
  type: 'success' | 'error' | 'warning' | 'info'
) => {
  switch (type) {
    case 'success':
      toast.success(message, {
        position: 'bottom-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        transition: Bounce,
      });
      break;
    case 'error':
      toast.error(message, {
        position: 'bottom-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        transition: Bounce,
      });
      break;
    case 'warning':
      toast.warning(message, {
        position: 'bottom-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        transition: Bounce,
      });
      break;
    case 'info':
      toast.info(message, {
        position: 'bottom-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'colored',
        transition: Bounce,
      });
      break;
  }
}; 