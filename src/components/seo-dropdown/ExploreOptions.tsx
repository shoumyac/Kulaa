'use client';

import { useState, useEffect } from 'react';
import Dropdown from './Dropdown';

interface ItemsType {
  areaName: string;
  link: string;
}

interface OptionsType {
  title: string;
  items: ItemsType[];
}

const ExploreOptions = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [options, setOptions] = useState<OptionsType[]>();

  useEffect(() => {
    const fetchAreas = async () => {
      try {
        // Mock data for now - replace with actual API call
        const mockAreas = [
          { areaName: 'Soho', id: 'soho' },
          { areaName: 'Mayfair', id: 'mayfair' },
          { areaName: 'Camden', id: 'camden' },
          { areaName: 'Brick Lane', id: 'brick-lane' },
          { areaName: 'Covent Garden', id: 'covent-garden' },
          { areaName: 'Chelsea', id: 'chelsea' },
        ];

        const newOptions = [
          {
            title: 'Locations',
            items: mockAreas.map((area) => ({
              areaName: area.areaName,
              link: area.id,
            })),
          },
        ];
        setOptions(newOptions);
      } catch (error) {
        console.error('API Error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAreas();
  }, []);

  return (
    <div className="container max-w-7xl mx-auto mt-8 pr-4 pl-0 flex justify-start">
      <div className="w-full max-w-3xl ">
        <h2 className="text-2xl mb-6 font-poppins">Explore options near me</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {options?.map((option: OptionsType, index: number) => (
              <Dropdown key={index} title={option.title} items={option.items} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ExploreOptions;
