import { FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { RiTiktokLine } from 'react-icons/ri';

function ContactSocial() {
  return (
    <div className="w-full md:w-1/3 lg:w-1/4 text-right">
      <p className="font-bold text-gray-900 mb-2 text-base md:text-lg">
        Contact
      </p>
      <p className="text-gray-600 mb-4">
        <a href="mailto:team@kulaa.co.uk" className="hover:underline">
          team@kulaa.co.uk
        </a>
      </p>
      <div className="flex justify-end space-x-4 mt-4 text-lg md:text-xl">
        <a
          href="https://www.instagram.com/kulaaofficial/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram className="text-purple-600 hover:text-purple-800" />
        </a>

        <a href="https://www.tiktok.com/@kulaaofficial?lang=en">
          <RiTiktokLine className="text-purple-600 hover:text-purple-800" />
        </a>

        <a href="https://x.com/kulaaofficial">
          <FaXTwitter className="text-purple-600 hover:text-purple-800" />
        </a>
      </div>
    </div>
  );
}

export default ContactSocial;
