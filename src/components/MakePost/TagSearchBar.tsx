import { useState, useEffect } from 'react';
import { fetchTags } from './postService';

interface TagSearchBarProps {
  selectedTags: string[];
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
}

const TagSearchBar: React.FC<TagSearchBarProps> = ({
  selectedTags,
  setSelectedTags,
}) => {
  const [query, setQuery] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    const loadTags = async () => {
      try {
        const tags = await fetchTags();
        setOptions(tags);
      } catch (error) {
        console.error('Error fetching tags:', error);
      }
    };
    loadTags();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === '') {
      setFilteredOptions([]);
    } else {
      setFilteredOptions(
        options.filter(
          (option) =>
            option &&
            option.toLowerCase().includes(value.toLowerCase()) &&
            !selectedTags.includes(option)
        )
      );
    }
  };

  const handleOptionClick = (option: string) => {
    setSelectedTags((prevTags) => [...prevTags, option]);
    setQuery('');
    setFilteredOptions([]);
  };

  const handleTagRemove = (tag: string) => {
    setSelectedTags((prevTags) => prevTags.filter((t) => t !== tag));
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        placeholder="Search for Cuisines..."
        className="w-full border border-gray-300 rounded-2xl p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-purple-600"
      />
      {filteredOptions.length > 0 && (
        <ul className="absolute z-50 mt-2 bg-white border rounded-md shadow-md w-96 max-h-40 overflow-y-auto">
          {filteredOptions.map((option, index) => (
            <li
              key={index}
              onClick={() => handleOptionClick(option)}
              className="cursor-pointer px-3 py-2 hover:bg-purple-100"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap mt-2 gap-2">
        {selectedTags.map((tag, index) => (
          <div
            key={index}
            className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full"
          >
            <span>{tag}</span>
            <button onClick={() => handleTagRemove(tag)}>&times;</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TagSearchBar;
