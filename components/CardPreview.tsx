
import React from 'react';
import { Download, Share2, AlertCircle } from 'lucide-react';
import { GenerationStatus } from '../types';

interface CardPreviewProps {
  status: GenerationStatus;
  imageUrl: string | null;
  error: string | null;
}

export const CardPreview: React.FC<CardPreviewProps> = ({ status, imageUrl, error }) => {
  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `greeting-card-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="h-full flex flex-col justify-center items-center p-4 lg:p-6 bg-stone-100 rounded-2xl border-2 border-dashed border-stone-200 relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {status === 'idle' && (
        <div className="text-center max-w-sm relative z-10">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <span className="text-4xl">💌</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-stone-700 mb-2">Ready to Design</h3>
          <p className="text-stone-500">
            Adjust the settings on the left and click "Generate Card" to create your custom masterpiece.
          </p>
        </div>
      )}

      {status === 'generating' && (
        <div className="text-center relative z-10 w-full flex flex-col items-center">
          <div className="relative w-full max-w-[320px] aspect-[3/4] bg-white rounded-lg shadow-xl mb-8 animate-pulse flex items-center justify-center border border-stone-100 overflow-hidden">
            <div className="flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
                <span className="text-brand-600 font-medium text-sm">AI is painting...</span>
            </div>
          </div>
          <p className="text-stone-600 font-medium animate-pulse">Designing unique artwork...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="text-center max-w-sm relative z-10">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-stone-800 mb-2">Something went wrong</h3>
          <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm border border-red-100">
            {error || "Unable to generate image. Please try again."}
          </p>
        </div>
      )}

      {status === 'success' && imageUrl && (
        <div className="flex flex-col items-center gap-6 w-full relative z-10 animate-fade-in-up">
          <div className="relative group w-full max-w-[450px]">
            {/* Card Mockup Container - Filling more space */}
            <div className="bg-white p-1 rounded shadow-2xl transition-all duration-500 ease-out">
                <img
                src={imageUrl}
                alt="Generated Greeting Card"
                className="w-full h-auto rounded-sm max-h-[75vh] object-contain"
                style={{ aspectRatio: '3/4' }}
                />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-6 py-3 bg-brand-600 text-white font-semibold rounded-full shadow-md hover:bg-brand-700 hover:shadow-lg transition-all active:scale-95"
            >
              <Download className="w-5 h-5" />
              Download & Print
            </button>
            <button
               onClick={() => {
                 navigator.clipboard.writeText(imageUrl);
                 alert("Image URL copied to clipboard!");
               }}
               className="flex items-center gap-2 px-6 py-3 bg-white text-stone-700 font-medium rounded-full shadow-sm border border-stone-200 hover:bg-stone-50 hover:text-brand-600 transition-colors"
            >
              <Share2 className="w-5 h-5" />
              Share
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
