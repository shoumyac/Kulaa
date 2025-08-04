import { useState, useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

interface Image {
  id: string;
  url: string;
}

interface ImageWallProps {
  page: number;
  images: Image[];
  selectedImages: string[];
  onSelect: (selected: string[]) => void;
  onDelete: (imageId: string) => void;
  onUpload: (newImages: Image[]) => void;
}

const ImageWall: React.FC<ImageWallProps> = ({
  page,
  images,
  selectedImages,
  onSelect,
  onDelete,
  onUpload,
}) => {
  const [highlightedImage, setHighlightedImage] = useState<string | null>(
    images.length > 0 ? images[0].id : null
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null); // Store the timer reference

  // Helper function to start the carousel timer
  /*const startCarouselTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current); // Clear existing timer
    timerRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
  };*/

  // Initialize carousel logic
  useEffect(() => {
    if (images.length > 0) {
      // Ensure currentIndex is within valid range
      const newIndex = Math.min(currentIndex, images.length - 1);
      setCurrentIndex(newIndex);
      setHighlightedImage(images[newIndex]?.id); // Safely set highlightedImage
      //startCarouselTimer();
    } else {
      // Reset when images array becomes empty
      setCurrentIndex(0);
      setHighlightedImage(null);
    }

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images, currentIndex]);

  useEffect(() => {
    if (images.length > 0) {
      setHighlightedImage(images[currentIndex].id);
    }
  }, [currentIndex, images]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    //startCarouselTimer(); // Reset timer after user interaction
  };

  const handlePrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
    //startCarouselTimer(); // Reset timer after user interaction
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = files.map((file, index) => ({
      id: `image-${Date.now()}-${index}`,
      url: URL.createObjectURL(file),
      file, // Store the file object for later use
    }));
    onUpload(newImages); // Upload the new images to parent component
  };

  const toggleImage = (imageId: string) => {
    const newSelected = new Set(selectedImages);
    if (newSelected.has(imageId)) {
      newSelected.delete(imageId);
    } else {
      newSelected.add(imageId);
    }
    onSelect(Array.from(newSelected));
  };

  const handleThumbnailClick = (imageId: string) => {
    const index = images.findIndex((image) => image.id === imageId);
    if (index !== -1) {
      setCurrentIndex(index); // Switch to the clicked image
      setHighlightedImage(imageId); // Update highlighted image
      //startCarouselTimer(); // Reset timer
    }
  };

  // Handle deletion of image
  const handleDelete = (id: string) => {
    onDelete(id);
    const updatedImages = images.filter((image) => image.id !== id);

    if (updatedImages.length === 0) {
      setCurrentIndex(0); // Reset index when no images are left
      setHighlightedImage(null);
    } else {
      const newIndex = Math.min(currentIndex, updatedImages.length - 1);
      setCurrentIndex(newIndex);
      setHighlightedImage(updatedImages[newIndex]?.id);
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Title according to page (Restaurant or Dish) */}
      <h2 className="text-lg font-semibold mb-2">
        {page === 1
          ? 'Select Restaurant Images (optional)'
          : 'Select Dish Images (optional)'}
      </h2>

      {/* Show the highlighted image */}
      <div className="relative w-96 max-w-xl aspect-square">
        {highlightedImage && (
          <div className="relative w-full h-full">
            <img
              src={images.find((image) => image.id === highlightedImage)?.url}
              alt="Highlighted"
              className="w-full h-full object-cover shadow-lg"
            />
            {/* Left Arrow */}
            <button
              className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-100/60 text-gray-600 hover:bg-gray-200 hover:text-gray-800 p-1 rounded-full shadow-md"
              onClick={handlePrevious}
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>

            {/* Right Arrow */}
            <button
              className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-100/60 text-gray-600 hover:bg-gray-200 hover:text-gray-800 p-1 rounded-full shadow-md"
              onClick={handleNext}
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>

            {selectedImages.includes(highlightedImage) && (
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center">
                ✓
              </div>
            )}
          </div>
        )}

        {/* Dots Overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`w-3 h-3 rounded-full ${
                currentIndex === index ? 'bg-purple-600' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* Show the thumbnails of the images */}
      <div className="grid grid-cols-5 w-96 max-w-xl gap-0">
        {images.map((image) => (
          <div
            key={image.id}
            className={`relative border-2 overflow-hidden cursor-pointer ${
              selectedImages.includes(image.id)
                ? 'border-purple-500'
                : 'border-gray-300'
            }`}
            onClick={() => {
              toggleImage(image.id);
              handleThumbnailClick(image.id);
            }}
          >
            {/* Dimmed Layer */}
            <div
              className={`absolute inset-0 ${
                selectedImages.includes(image.id)
                  ? 'opacity-0'
                  : 'opacity-50 bg-gray-300'
              } pointer-events-none`}
            ></div>
            {/* Thumbnail Image */}
            <img
              src={image.url}
              alt=""
              className="w-full aspect-square object-cover"
            />
            {/* Purple Checkmark for Selected Images */}
            {selectedImages.includes(image.id) && (
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-purple-600 text-white rounded-full flex items-center justify-center">
                ✓
              </div>
            )}
            {/* Red Cross Button */}
            <button
              className="absolute top-1 left-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering parent click event
                onDelete(image.id);
                handleDelete(image.id);
              }}
              title="Delete Image"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Upload Button */}
      <div className="flex flex-col items-center justify-center mt-4">
        <label
          htmlFor="image-upload"
          className="flex flex-col items-center cursor-pointer"
        >
          {/* Upload Button Image */}
          <img
            src="upload-button.png"
            alt="Upload Button"
            className="w-12 h-12 mb-2"
          />
          {/* Text */}
          <span className="text-purple-500 font-semibold hover:text-purple-600">
            Upload More Images
          </span>
        </label>
        <input
          type="file"
          id="image-upload"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default ImageWall;
