import { useSendEmail, useVerifyEmailCode } from '@/data/use-auth';
import {
  useEffect,
  useState,
  useRef,
  ClipboardEvent,
  useCallback,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import { IParamsState } from './EmailVerificationPage';
import { toastNotification } from '@/lib/utils';
import useAuthStore from '@/stores/use-auth-store';
import Footer from '@/components/footer/Footer';

const RenderTimer = ({ email }: { email: string }) => {
  const [show, setShow] = useState(true);
  const [firstClick, setFirstClick] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);

  const { mutateAsync: sendEmail } = useSendEmail();

  const handleResend = async () => {
    setFirstClick(true);
    setShow(true);

    if (firstClick) {
      setTimeLeft(300);
    }

    try {
      await sendEmail({ email });
      toastNotification('Verification code resent successfully!', 'success');
    } catch (error: unknown) {
      let errorMessage = 'An unexpected error occurred.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to send email.';
      }
      console.error('Error sending email:', errorMessage);
      toastNotification(errorMessage, 'error');
    }
  };

  // Handle countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setShow(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, setShow]);

  return (
    <div>
      {timeLeft <= 0 ? (
        <p className="text-sm text-red-500 mt-2">
          Verification code has expired. Please resend the code.
        </p>
      ) : (
        <p className="text-sm text-gray-600 mt-2">
          Time left: {Math.floor(timeLeft / 60)}:
          {String(timeLeft % 60).padStart(2, '0')}
        </p>
      )}

      {!show ||
        (!firstClick && (
          <button
            className="bg-purpleKulaa text-white px-6 py-2 rounded-lg mt-5"
            onClick={handleResend}
          >
            Resend
          </button>
        ))}

      {/* {show && (
        <p className="text-sm text-center">
          Didn’t receive the email?{" "}
          <a
            href="#"
            className="text-sm text-purpleKulaa hover:underline"
            onClick={(e) => {
              e.preventDefault();
              handleResend();
            }}
          >
            Resend
          </a>
        </p>
      )} */}
    </div>
  );
};

const VerificationForm = ({ email, username }: IParamsState) => {
  const navigate = useNavigate();
  const { mutateAsync: verifyEmailCode, isPending } = useVerifyEmailCode();
  const [pin, setPin] = useState(Array(6).fill(''));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleSubmit = useCallback(async () => {
    try {
      await verifyEmailCode({
        email,
        code: pin.join(''),
      });
      navigate('/sign-up-users', {
        state: {
          email,
          username,
        } satisfies IParamsState,
      });
    } catch (error: unknown) {
      let errorMessage = 'An unexpected error occurred.';
      if (isAxiosError(error)) {
        errorMessage = error.response?.data?.message || 'Failed to send email.';
      }
      console.error('Error sending email:', errorMessage);
      toastNotification(errorMessage, 'error');
    }
  }, [pin, email, verifyEmailCode, navigate, username]);

  const maskEmail = (email: string): string => {
    const [localPart, domain] = email.split('@');
    if (!localPart || !domain) return email;
    if (localPart.length <= 2) {
      return `${localPart[0]}*@${domain}`;
    }
    const firstChar = localPart[0];
    const lastChar = localPart[localPart.length - 1];
    return `${firstChar}*${lastChar}@${domain}`;
  };

  // Handle submit pin
  useEffect(() => {
    if (pin.every((digit) => digit)) {
      handleSubmit();
    }
  }, [pin, handleSubmit]);

  return (
    <div className="font-sans text-center h-screen flex flex-col justify-between">
      <div className="flex-1 flex items-center justify-center flex-col">
        <h1 className="text-4xl font-bold mb-2 text-black">Verification</h1>
        <p className="text-lg text-gray-600 mb-10">
          Enter your verification code below
        </p>
        <h3 className="text-xl font-bold text-gray-600 mb-5">
          Email Verification
        </h3>

        <div className="flex justify-center mb-5 space-x-2">
          {pin.map((digit, index) => (
            <input
              disabled={isPending}
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => {
                const { value } = e.target;
                if (!/^[0-9]?$/.test(value)) return;

                const newPin = [...pin];
                newPin[index] = value;
                setPin(newPin);
                if (value && index < 5) {
                  inputsRef.current[index + 1]?.focus();
                }
              }}
              onPaste={(e: ClipboardEvent<HTMLInputElement>) => {
                e.preventDefault();
                const pastedText = e.clipboardData.getData('text');
                if (pastedText.length === 6 && /^[0-9]+$/.test(pastedText)) {
                  setPin(pastedText.split(''));
                  inputsRef.current[5]?.focus();
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !pin[index] && index > 0) {
                  inputsRef.current[index - 1]?.focus();
                }
              }}
              className="w-12 h-12 text-center text-2xl font-bold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purpleKulaa transition-all duration-300"
            />
          ))}
        </div>

        <p className="text-sm text-gray-600 mb-2">
          We have sent the verification code to your email {maskEmail(email)}
        </p>
        <RenderTimer email={email} />
      </div>
      <Footer />
    </div>
  );
};

function Verification() {
  const location = useLocation() as { state: IParamsState };
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user?.token) {
      navigate('/home');
      return;
    }
    if (!location.state) {
      toastNotification(
        'Required information is missing, redirecting.',
        'error'
      );
      navigate('/email-verification-users');
    }
  }, [user, location.state, navigate]);

  if (!location.state) {
    return;
  }

  return <VerificationForm {...location.state} />;
}

export default Verification;
