import { useState } from 'react';
import Content from './ReviewItems/Content';
import ImageWall from './ReviewItems/ImageWall';
import Rating from './ReviewItems/Rating';
import Search from './ReviewItems/Search';

// Define Image type
interface Image {
  id: string;
  url: string;
}

interface PostBodyProps {
  page: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  data: {
    rating: number;
    content: string;
    selectedImages: string[];
  };
  images: { id: string; url: string }[];
  setImages: React.Dispatch<React.SetStateAction<Image[]>>; // Setter for images
  onUpdate: (
    data: Partial<{
      rating: number;
      content: string;
      selectedImages: string[];
    }>
  ) => void;
  onRestaurantSelected?: (restaurant: { id: string; tags: string[] }) => void;
  onDishSelected?: (dish: { id: string; tags: string[] }) => void;
}

const PostBody: React.FC<PostBodyProps> = ({
  page,
  setCurrentPage,
  data,
  images,
  setImages,
  onUpdate,
  onRestaurantSelected,
  onDishSelected,
}) => {
  const [queries, setQueries] = useState<Record<number, string>>({
    1: '', // Default query for restaurants
    2: '', // Default query for dish 1
    3: '', // Default query for dish 2
    4: '', // Default query for dish 3
    5: '', // Default query for dish 4
    6: '', // Default query for dish 5
  });

  const getQuery = (page: number) => queries[page] || ''; // Get query for a specific page

  const setQuery = (page: number, value: string) => {
    setQueries((prev) => ({
      ...prev,
      [page]: value, // Update only the specific page's query
    }));
  };

  const handleUpload = (newImages: Image[]) => {
    setImages((prevImages) => [...prevImages, ...newImages]);
  };

  const handleRatingChange = (rating: number) => {
    onUpdate({ rating });
  };

  const handleContentChange = (content: string) => {
    onUpdate({ content });
  };

  const handleImageSelection = (selectedImages: string[]) => {
    onUpdate({ selectedImages });
  };

  const handleDelete = (id: string) => {
    setImages((prevImages) => prevImages.filter((image) => image.id !== id));
  };

  return (
    <div className="flex w-full h-full">
      {/* Left part is the search bar, rating, and content components */}
      <div className="flex flex-col w-1/2 p-4">
        <Search
          page={page}
          setCurrentPage={setCurrentPage}
          query={getQuery(page)}
          setQuery={(value) => setQuery(page, value)}
          onRestaurantSelected={onRestaurantSelected}
          onDishSelected={(dish) => {
            onDishSelected?.(dish);
          }}
        />
        <Rating
          page={page}
          rating={data.rating ?? 0}
          onChange={handleRatingChange}
        />
        <Content content={data.content} onChange={handleContentChange} />
      </div>
      {/* Right part is the image wall component */}
      <div className="w-1/2 p-4">
        <ImageWall
          page={page}
          images={images}
          selectedImages={data.selectedImages}
          onSelect={handleImageSelection}
          onDelete={handleDelete}
          onUpload={handleUpload}
        />
      </div>
    </div>
  );
};

export default PostBody;
