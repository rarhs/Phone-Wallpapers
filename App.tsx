
import React, { useState, useCallback } from 'react';
import { generateWallpapers } from './services/geminiService';
import { AspectRatio } from './types';
import Spinner from './components/Spinner';
import ImageGrid from './components/ImageGrid';
import FullScreenModal from './components/FullScreenModal';
import AspectRatioSelector from './components/AspectRatioSelector';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('cosmic owl in a neon jungle');
  const [currentGenerationPrompt, setCurrentGenerationPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleGenerate = useCallback(async (currentPrompt: string, currentRatio: AspectRatio) => {
    if (!currentPrompt) {
      setError('Please enter a vibe to generate a wallpaper.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setImages([]);
    setCurrentGenerationPrompt(currentPrompt);

    try {
      const generatedImages = await generateWallpapers(currentPrompt, currentRatio);
      setImages(generatedImages);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGenerate(prompt, aspectRatio);
  };

  const handleRemix = () => {
    if (selectedImage) {
      setSelectedImage(null);
      handleGenerate(currentGenerationPrompt, aspectRatio);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            VibeWall
          </span>
        </h1>
        <p className="text-gray-400 mt-2">AI-Powered Wallpapers for Your Phone</p>
      </header>

      <main className="w-full max-w-4xl mx-auto flex-grow">
        <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-800/50 rounded-xl shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your vibe... e.g., 'rainy cyberpunk lo-fi'"
              className="flex-grow bg-gray-700 border border-gray-600 text-white rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-purple-600 text-white font-bold py-3 px-8 rounded-full hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-md"
            >
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>
           <AspectRatioSelector selectedAspectRatio={aspectRatio} onAspectRatioChange={setAspectRatio} />
        </form>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center mb-6">
            <p>{error}</p>
          </div>
        )}

        <div className="w-full max-w-md mx-auto">
            {isLoading && (
              <div className="text-center">
                <Spinner />
                <p className="mt-4 text-gray-400">Conjuring your vibe...</p>
              </div>
            )}

            {!isLoading && images.length === 0 && (
                <div className="text-center text-gray-500 py-10">
                    <p>Describe a vibe and click "Generate" to create your unique wallpaper.</p>
                </div>
            )}
            
            {images.length > 0 && <ImageGrid images={images} onImageClick={setSelectedImage} />}
        </div>

      </main>

      {selectedImage && (
        <FullScreenModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onRemix={handleRemix}
        />
      )}
    </div>
  );
};

export default App;
