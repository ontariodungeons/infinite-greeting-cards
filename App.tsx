
import React, { useState } from 'react';
import { CardCategory, CardTone, CardOptions, GenerationStatus, FontStyle, Gender } from './types';
import { DEFAULT_AGE } from './constants';
import { Controls } from './components/Controls';
import { CardPreview } from './components/CardPreview';
import { generateCardImage, generateCardMessage } from './services/geminiService';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [options, setOptions] = useState<CardOptions>({
    category: CardCategory.Birthday,
    tone: CardTone.Sweet,
    fontStyle: FontStyle.Handwriting,
    gender: Gender.Neutral,
    age: DEFAULT_AGE,
    showAge: true,
    recipientName: '',
    customPrompt: '',
    customText: '',
  });

  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [promptUsed, setPromptUsed] = useState<string | null>(null);
  const [insideText, setInsideText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setStatus('generating');
    setError(null);
    setImageUrl(null);
    setPromptUsed(null);
    setInsideText(null);

    try {
      // Generate both image and text in parallel
      const [generatedCard, generatedMessage] = await Promise.all([
        generateCardImage(options),
        generateCardMessage(options)
      ]);
      
      setImageUrl(generatedCard.imageUrl);
      setPromptUsed(generatedCard.promptUsed);
      setInsideText(generatedMessage);
      setStatus('success');
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setError(err.message || 'Failed to generate card. Please check your connection and API key.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-brand-100">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-500 p-1.5 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-serif font-bold tracking-tight text-stone-800">
              Gemini Cards
            </h1>
          </div>
          <div className="text-xs font-medium bg-brand-50 text-brand-700 px-3 py-1 rounded-full border border-brand-100">
             Powered by Gemini 2.5 Flash Image & 3.0 Flash
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-8rem)] min-h-[600px]">
          
          {/* Left Panel: Controls */}
          <div className="lg:col-span-4 h-full">
            <Controls
              options={options}
              setOptions={setOptions}
              onGenerate={handleGenerate}
              isGenerating={status === 'generating'}
            />
          </div>

          {/* Right Panel: Preview */}
          <div className="lg:col-span-8 h-full">
            <CardPreview
              status={status}
              imageUrl={imageUrl}
              promptUsed={promptUsed}
              insideText={insideText}
              error={error}
            />
          </div>
        </div>
      </main>
      
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
