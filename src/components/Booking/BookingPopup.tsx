import EatingTogether from '@/assets/eating-together.svg';
import CloseButton from '@/assets/close-button.svg';
import PhoneIcon from '@/assets/phone-icon.svg';

interface BookingPopupProps {
  isOpen: boolean;
  onClose: (value: boolean) => void;
  phone: string;
  //TODO @Add Restaurant Props
}

const BookingPopup: React.FC<BookingPopupProps> = ({
  isOpen,
  onClose,
  phone,
}) => {
  if (!isOpen) return null;

  const handleClosePopup = () => {
    onClose(false);
  };

  return (
    /*Header */
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[100]">
      <div className="w-11/12 max-w-sm md:max-w-sm lg:max-w-sm h-auto max-h-[98vh] bg-white p-4 md:p-6 lg:p-8 rounded-lg shadow-lg relative overflow-y-auto">
        {phone ? (
          //Phone number exists
          <div>
            <div className="flex justify-center items-center relative mb-2">
              <button
                onClick={handleClosePopup}
                className="absolute right-0 text-gray-500 border border-tertiaryContent rounded-sm hover:text-gray-800 font-semibold"
              >
                <img className="p-2" src={CloseButton} alt="Close popup"></img>
              </button>
              <h2 className="text-xl font-bold text-center">
                Restaurant Booking
              </h2>
            </div>
            <div className="flex justify-center">
              <p className="w-5/6 text-sm text-contentSecondary font-normal mb-2 text-center">
                You can book the restaurant by calling the restaurant phone
                number.
              </p>
            </div>
            <div className="flex justify-center items-center relative mb-3 mt-3 border border-tertiaryContent rounded-sm">
              <div className="flex mb-5 mt-5 justify-center items-center relative w-full">
                <button className="absolute left-3">
                  <img src={PhoneIcon}></img>
                </button>
                <p className="text-contentPrimary text-center">
                  {phone.toString()}
                </p>
              </div>
            </div>
          </div>
        ) : (
          //No booking link
          <div>
            <div className="flex justify-center items-center relative mb-3 mt-3">
              <button
                onClick={handleClosePopup}
                className="absolute right-0 text-gray-500 border border-tertiaryContent rounded-sm hover:text-gray-800 font-semibold"
              >
                <img className="p-2" src={CloseButton}></img>
              </button>
            </div>
            <div className="flex justify-center items-center relative mb-5">
              <img src={EatingTogether} />
            </div>
            <h2 className="text-xl font-bold text-center">
              Restaurant Booking
            </h2>
            <p className="text-sm border-tertiaryContent font-normal mb-2 text-center">
              Unfortunately, this restaurant didn’t have specific booking link
              or phone number, you can directly come to the restaurant for
              booking
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPopup;
