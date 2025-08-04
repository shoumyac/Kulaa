'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import paperPlane from '@/assets/paper-plane.svg';

interface CuisineCategory {
  id: number;
  tagName: string;
  imageURL: string;
}

interface LandingHeaderProps {
  tags: CuisineCategory[];
}

const LandingHeader: React.FC<LandingHeaderProps> = ({ tags }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tags_new = useMemo(
    () => [...tags.sort((a, b) => a.tagName.localeCompare(b.tagName))],
    [tags]
  );

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [itemsPerRowStart, setItemsPerRowStart] = useState<number>(12);
  
  // Ensure tags is valid before using it
  const validTags = Array.isArray(tags_new) ? tags_new : [];

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Initialize selected category from URL params
  useEffect(() => {
    const tagParam = searchParams.get('tag');
    if (tagParam) {
      const category = tags_new.find(cat => cat.tagName === tagParam);
      if (category) {
        setSelectedCategory(category.id);
      }
    }
  }, [searchParams, tags_new]);

  // Save selected tag to URL when it changes
  useEffect(() => {
    if (selectedCategory !== null) {
      const selectedTagName = tags_new.find(
        (cat) => cat.id === selectedCategory
      )?.tagName;

      if (selectedTagName) {
        router.push(`/landing?tag=${selectedTagName}`);
      }
    }
    // Removed the else clause that was redirecting to /search
  }, [selectedCategory, router, tags_new]);

  const toggleCategory = (categoryId: number) => {
    setSelectedCategory((prevSelected) =>
      prevSelected === categoryId ? null : categoryId
    );
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    categoryId: number
  ) => {
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        toggleCategory(categoryId);
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        focusNextButton(index);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        focusPreviousButton(index);
        break;
      default:
        break;
    }
  };

  const focusNextButton = (currentIndex: number) => {
    const nextIndex = (currentIndex + 1) % (tags_new.length + 1);
    buttonRefs.current[nextIndex]?.focus();
  };

  const focusPreviousButton = (currentIndex: number) => {
    const prevIndex =
      (currentIndex - 1 + (tags_new.length + 1)) % (tags_new.length + 1);
    buttonRefs.current[prevIndex]?.focus();
  };

  const splitIntoRows = (
    items: CuisineCategory[] = [], // Default to an empty array
    start: number,
    decrement: number,
    min: number
  ): CuisineCategory[][] => {
    const rows: CuisineCategory[][] = [];
    const remaining = [...items];
    let count = start;

    while (remaining.length > 0 && count >= min) {
      const row = remaining.splice(0, count);
      rows.push(row);
      count -= decrement;
      if (count < min) count = min;
    }

    if (remaining.length > 0) {
      rows.push(remaining);
    }

    return rows;
  };

  const updateItemsPerRow = () => {
    const width = window.innerWidth;
    if (width >= 1600) {
      setItemsPerRowStart(12);
    } else if (width >= 1400) {
      setItemsPerRowStart(10);
    } else if (width >= 1200) {
      setItemsPerRowStart(8);
    } else if (width >= 1000) {
      setItemsPerRowStart(6);
    } else {
      setItemsPerRowStart(4);
    }
  };

  useEffect(() => {
    updateItemsPerRow();
    window.addEventListener('resize', updateItemsPerRow);
    return () => window.removeEventListener('resize', updateItemsPerRow);
  }, []);

  const rows = splitIntoRows(validTags, itemsPerRowStart, 2, 4);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold text-contentPrimary text-center">
          Discover the best food in London
        </h1>
        <p className="text-lg text-contentSecondary text-center">
          Find the highest rated dishes, restaurants and offers near you
        </p>
      </div>

      <SearchBar />

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <img src={paperPlane} alt="Paper plane" className="w-6 h-6" />
          <h2 className="text-xl font-semibold text-contentPrimary">
            Explore by cuisine
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap gap-2 justify-center"
            >
              {row.map((category, index) => {
                const globalIndex = rows
                  .slice(0, rowIndex)
                  .reduce((acc, r) => acc + r.length, 0) + index;
                const isSelected = selectedCategory === category.id;

                return (
                  <button
                    key={category.id}
                    ref={(el) => (buttonRefs.current[globalIndex] = el)}
                    onClick={() => toggleCategory(category.id)}
                    onKeyDown={(e) =>
                      handleKeyDown(e, globalIndex, category.id)
                    }
                    className={`px-4 py-2 rounded-full border transition-all duration-200 ${
                      isSelected
                        ? 'bg-purpleKulaa text-white border-purpleKulaa'
                        : 'bg-white text-contentPrimary border-gray-300 hover:border-purpleKulaa hover:text-purpleKulaa'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span className="mr-2">{category.imageURL}</span>
                    {category.tagName}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingHeader;
