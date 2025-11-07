
import React, 'react';
import DownloadIcon from './icons/DownloadIcon';
import RemixIcon from './icons/RemixIcon';
import XIcon from './icons/XIcon';

interface FullScreenModalProps {
  image: string;
  onClose: () => void;
  onRemix: () => void;
}

const FullScreenModal: React.FC<FullScreenModalProps> = ({ image, onClose, onRemix }) => {
  if (!image) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50 p-4 animate-fade-in">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-gray-800 bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors z-10"
        aria-label="Close"
      >
        <XIcon className="w-6 h-6" />
      </button>

      <div className="relative w-full h-full max-w-md max-h-[80vh] flex items-center justify-center">
        <img src={image} alt="Full screen view" className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
      </div>

      <div className="flex space-x-4 mt-6">
        <a
          href={image}
          download={`vibewall-${Date.now()}.png`}
          className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-transform transform hover:scale-105 shadow-lg"
        >
          <DownloadIcon className="w-5 h-5" />
          Download
        </a>
        <button
          onClick={onRemix}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition-transform transform hover:scale-105 shadow-lg"
        >
          <RemixIcon className="w-5 h-5" />
          Remix
        </button>
      </div>
    </div>
  );
};

export default FullScreenModal;
