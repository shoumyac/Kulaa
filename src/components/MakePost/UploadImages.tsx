import { useState } from 'react';

// Define uploadImagesProps type
interface UploadImagesProps {
  images: { id: string; url: string; name?: string }[];
  onUpload: (images: { id: string; url: string; name?: string }[]) => void;
}

const UploadImages: React.FC<UploadImagesProps> = ({ images, onUpload }) => {
  const [localImages, setLocalImages] =
    useState<{ id: string; url: string; name?: string }[]>(images);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const totalImages = localImages.length + files.length;

    if (totalImages > 10) {
      setErrorMessage('You can upload a maximum of 10 images.');
      return;
    }

    const newImages = files.map((file, index) => ({
      id: `image-${localImages.length + index}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }));

    const updatedImages = [...localImages, ...newImages];
    setLocalImages(updatedImages);
    setErrorMessage(''); // clear error message
    onUpload(updatedImages);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center mt-5">
      {/* Line on top of the page */}
      <div className="w-full h-1 bg-gray-200 shadow-sm mb-10"></div>

      {/* Camera icon */}
      <div className="mb-10">
        <img
          src="https://cdn-icons-png.flaticon.com/128/45/45010.png"
          alt="Camera Icon"
          className="h-24 w-24"
        />
      </div>

      {/* Text */}
      <div className="flex flex-col items-center justify-center text-2xl mb-10">
        <p>Add all of your restaurant &</p>
        <p>dish images here</p>
        <p className="mt-20">(Video coming soon)</p>
      </div>

      {/* Upload button */}
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="image-upload"
      />
      <label
        htmlFor="image-upload"
        className="px-6 py-3 bg-purple-500 text-white font-semibold rounded-2xl hover:bg-purple-600 cursor-pointer"
      >
        Select Images
      </label>

      {/* Error message */}
      {errorMessage && (
        <div className="mt-4 text-red-600 font-semibold">{errorMessage}</div>
      )}

      {/* Feedback message */}
      {localImages.length > 0 && (
        <div className="mt-6 w-full max-w-lg text-center">
          <p className="text-green-600 font-semibold">
            {localImages.length} image(s) uploaded successfully!
          </p>
        </div>
      )}
    </div>
  );
};

export default UploadImages;
