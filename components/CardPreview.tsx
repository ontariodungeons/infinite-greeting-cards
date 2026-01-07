
import React, { useState, useEffect } from 'react';
import { Download, Share2, AlertCircle, Copy, FileText, Image as ImageIcon, Terminal, Check } from 'lucide-react';
import { GenerationStatus } from '../types';

interface CardPreviewProps {
  status: GenerationStatus;
  imageUrl: string | null;
  promptUsed: string | null;
  insideText: string | null;
  error: string | null;
}

export const CardPreview: React.FC<CardPreviewProps> = ({ status, imageUrl, promptUsed, insideText, error }) => {
  const [activeTab, setActiveTab] = useState<'front' | 'inside'>('front');
  const [showPrompt, setShowPrompt] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  useEffect(() => {
    if (status === 'generating') {
      setActiveTab('front');
      setShowPrompt(false);
      setCopiedPrompt(false);
    }
  }, [status]);

  const handleDownload = () => {
    if (activeTab === 'front' && imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `greeting-card-front-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopyText = () => {
    if (insideText) {
      navigator.clipboard.writeText(insideText);
      alert("Message copied to clipboard!");
    }
  };

  const handlePromptClick = () => {
    if (promptUsed) {
      navigator.clipboard.writeText(promptUsed);
      setShowPrompt(!showPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col p-4 lg:p-6 bg-stone-100 rounded-2xl border-2 border-dashed border-stone-200 relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {/* Tabs */}
      {(status === 'success' || status === 'generating') && (
        <div className="flex justify-center mb-6 relative z-10 w-full animate-fade-in-up">
          <div className="bg-white/80 backdrop-blur-sm p-1 rounded-full border border-stone-200 shadow-sm flex">
            <button
              onClick={() => setActiveTab('front')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'front' 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              Card Front
            </button>
            <button
              onClick={() => setActiveTab('inside')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'inside' 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <FileText className="w-4 h-4" />
              Inside Message
            </button>
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full relative z-10 overflow-y-auto max-h-full pb-8">
        
        {status === 'idle' && (
          <div className="text-center max-w-sm">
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
          <div className="text-center w-full flex flex-col items-center">
            <div className="relative w-full max-w-[320px] aspect-[3/4] bg-white rounded-lg shadow-xl mb-8 animate-pulse flex items-center justify-center border border-stone-100 overflow-hidden">
              <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
                  <span className="text-brand-600 font-medium text-sm">AI is creating...</span>
              </div>
            </div>
            <p className="text-stone-600 font-medium animate-pulse">Designing your unique card...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-stone-800 mb-2">Something went wrong</h3>
            <p className="text-red-600 bg-red-50 p-3 rounded-lg text-sm border border-red-100">
              {error || "Unable to generate image. Please try again."}
            </p>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center gap-6 w-full animate-fade-in-up">
            <div className="relative group w-full max-w-[450px]">
              
              {/* FRONT VIEW */}
              {activeTab === 'front' && imageUrl && (
                <div className="bg-white p-1 rounded shadow-2xl transition-all duration-500 ease-out">
                    <img
                      src={imageUrl}
                      alt="Generated Greeting Card"
                      className="w-full h-auto rounded-sm max-h-[60vh] object-contain"
                      style={{ aspectRatio: '3/4' }}
                    />
                </div>
              )}

              {/* INSIDE VIEW */}
              {activeTab === 'inside' && (
                <div 
                  className="bg-white p-8 sm:p-12 rounded shadow-2xl flex flex-col items-center justify-center text-center relative mx-auto"
                  style={{ aspectRatio: '3/4', maxHeight: '60vh', width: '100%' }}
                >
                  <p className="font-serif text-stone-800 text-base sm:text-xl leading-loose whitespace-pre-wrap max-w-[90%]">
                    {insideText || "Wishing you a wonderful day!\nHope it is the best one yet."}
                  </p>
                  <div className="absolute bottom-8 text-xs text-stone-400 font-sans">
                    Greeting Card Inside
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-center gap-3">
              {activeTab === 'front' ? (
                <>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-full shadow-md hover:bg-brand-700 hover:shadow-lg transition-all active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  <button
                    onClick={handlePromptClick}
                    className={`flex items-center gap-2 px-5 py-2.5 font-semibold rounded-full shadow-sm border transition-all active:scale-95 text-sm ${
                      showPrompt 
                        ? 'bg-stone-800 border-stone-800 text-white' 
                        : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-brand-600'
                    }`}
                  >
                    <Terminal className="w-4 h-4" />
                    Greeting Card Prompt
                  </button>
                  <button
                    onClick={() => {
                      if (imageUrl) {
                         navigator.clipboard.writeText(imageUrl);
                         alert("Image URL copied to clipboard!");
                      }
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-white text-stone-700 text-sm font-medium rounded-full shadow-sm border border-stone-200 hover:bg-stone-50 hover:text-brand-600 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </>
              ) : (
                <button
                  onClick={handleCopyText}
                  className="flex items-center gap-2 px-6 py-3 bg-brand-600 text-white font-semibold rounded-full shadow-md hover:bg-brand-700 hover:shadow-lg transition-all active:scale-95"
                >
                  <Copy className="w-5 h-5" />
                  Copy Text
                </button>
              )}
            </div>

            {/* Prompt Reveal Section */}
            {activeTab === 'front' && showPrompt && promptUsed && (
              <div className="w-full max-w-[450px] bg-stone-800 text-stone-300 rounded-xl p-5 text-xs font-mono overflow-hidden border border-stone-700 shadow-2xl animate-fade-in-up">
                <div className="flex justify-between items-center mb-3 pb-2 border-b border-stone-700">
                  <span className="text-stone-500 uppercase tracking-widest text-[10px] font-sans">Full Image Generation Prompt</span>
                  {copiedPrompt && (
                    <span className="text-brand-400 flex items-center gap-1 animate-pulse font-sans">
                      <Check className="w-3 h-3" />
                      Copied to Clipboard
                    </span>
                  )}
                </div>
                <div className="max-h-[200px] overflow-y-auto custom-scrollbar leading-relaxed">
                  {promptUsed}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};
