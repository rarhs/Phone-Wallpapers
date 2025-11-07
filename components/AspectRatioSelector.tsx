
import React from 'react';
import { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  selectedAspectRatio: AspectRatio;
  onAspectRatioChange: (aspectRatio: AspectRatio) => void;
}

const RATIOS: AspectRatio[] = ["9:16", "16:9", "1:1", "4:3", "3:4"];

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selectedAspectRatio, onAspectRatioChange }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 my-4">
      {RATIOS.map((ratio) => (
        <button
          key={ratio}
          onClick={() => onAspectRatioChange(ratio)}
          className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ease-in-out
            ${
              selectedAspectRatio === ratio
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
        >
          {ratio}
        </button>
      ))}
    </div>
  );
};

export default AspectRatioSelector;
