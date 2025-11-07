
import React from 'react';

interface ImageGridProps {
  images: string[];
  onImageClick: (image: string) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {images.map((img, index) => (
        <div key={index} className="aspect-w-9 aspect-h-16 bg-gray-800 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
          <img
            src={img}
            alt={`Generated wallpaper ${index + 1}`}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => onImageClick(img)}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
