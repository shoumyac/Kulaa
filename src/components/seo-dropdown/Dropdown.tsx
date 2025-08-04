'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ItemsType {
  areaName: string;
  link: string;
}

interface DropdownProps {
  title: string;
  items: ItemsType[];
}

const Dropdown: React.FC<DropdownProps> = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
      >
        <span className="font-semibold text-contentPrimary">{title}</span>
        <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {isOpen && (
        <div className="mt-2 p-4 bg-white border border-gray-200 rounded-lg">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {items.map((item, index) => (
              <Link
                key={index}
                href={`/search?location=${item.link}`}
                className="text-contentSecondary hover:text-purpleKulaa transition-colors p-2 rounded hover:bg-gray-50"
              >
                {item.areaName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
