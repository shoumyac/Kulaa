import Content from '@/components/MakePost/ReviewItems/Content';
import ImageWall from '@/components/MakePost/ReviewItems/ImageWall';
import Rating from '@/components/MakePost/ReviewItems/Rating';
import EditSearch from '@/components/EditReviewGroup/ReviewItems/EditSearch';

// Define Image type
interface Image {
  id: string;
  url: string;
}

interface EditReviewGroupBodyProps {
  page: number;
  restaurantId: string | null;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  queries: Record<number, string>;
  setQuery: (page: number, value: string) => void;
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

const EditReviewGroupBody: React.FC<EditReviewGroupBodyProps> = ({
  page,
  restaurantId,
  queries,
  setQuery,
  setCurrentPage,
  data,
  images,
  setImages,
  onUpdate,
  onRestaurantSelected,
  onDishSelected,
}) => {
  const getQuery = (page: number) => queries[page] || ''; // Get query for a specific page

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
        <EditSearch
          page={page}
          setCurrentPage={setCurrentPage}
          query={getQuery(page)}
          setQuery={(value) => setQuery(page, value)}
          restaurantIdfilter={restaurantId}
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

export default EditReviewGroupBody;
