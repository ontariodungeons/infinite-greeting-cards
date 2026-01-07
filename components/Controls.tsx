
import React, { useState } from 'react';
import { CardCategory, CardTone, CardOptions, FontStyle, Gender } from '../types';
import { CATEGORIES, TONES, TEMPLATES, FONT_STYLES, ART_STYLES, GENDERS } from '../constants';
import { Wand2, Loader2, Sparkles, Type, Baseline, Palette, User, Calendar, Smile } from 'lucide-react';

interface ControlsProps {
  options: CardOptions;
  setOptions: React.Dispatch<React.SetStateAction<CardOptions>>;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  options,
  setOptions,
  onGenerate,
  isGenerating,
}) => {
  const [selectedArtStyle, setSelectedArtStyle] = useState('');

  const handleChange = <K extends keyof CardOptions>(key: K, value: CardOptions[K]) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const applyTemplate = (templateOptions: Partial<CardOptions>) => {
    setOptions((prev) => ({ ...prev, ...templateOptions }));
    // If template has a customPrompt, we might want to reset the art style selector
    setSelectedArtStyle('');
  };

  const handleArtStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const styleValue = e.target.value;
    setSelectedArtStyle(styleValue);
    if (styleValue) {
      handleChange('customPrompt', styleValue);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 h-full flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-stone-800 mb-1">Card Details</h2>
        <p className="text-sm text-stone-500">Customize the perfect card.</p>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-2">
        
        {/* Templates Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-brand-500" />
            <label className="text-sm font-semibold text-stone-800">Quick Start Templates</label>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
            {TEMPLATES.map((template) => (
              <button
                key={template.label}
                onClick={() => applyTemplate(template.options)}
                disabled={isGenerating}
                className="flex flex-col items-center justify-center p-3 rounded-xl border border-stone-200 bg-stone-50 hover:bg-brand-50 hover:border-brand-300 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">{template.icon}</span>
                <span className="text-xs font-medium text-stone-600 group-hover:text-brand-700 text-center leading-tight">
                  {template.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <hr className="border-stone-100" />

        {/* Category */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Occasion</label>
          </div>
          <select
            value={options.category}
            onChange={(e) => handleChange('category', e.target.value as CardCategory)}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tone */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Smile className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Tone</label>
          </div>
          <select
            value={options.tone}
            onChange={(e) => handleChange('tone', e.target.value as CardTone)}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50"
          >
            {TONES.map((tone) => (
              <option key={tone.value} value={tone.value}>
                {tone.label}
              </option>
            ))}
          </select>
        </div>

        {/* Font Style */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Baseline className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Font Style</label>
          </div>
          <select
            value={options.fontStyle}
            onChange={(e) => handleChange('fontStyle', e.target.value as FontStyle)}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50"
          >
            {FONT_STYLES.map((font) => (
              <option key={font.value} value={font.value}>
                {font.label}
              </option>
            ))}
          </select>
        </div>

        {/* Recipient Name (Optional) */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Recipient</label>
          </div>
          <div className="flex gap-2 mb-2">
              {GENDERS.map(g => (
                <button
                  key={g.value}
                  onClick={() => handleChange('gender', g.value)}
                  className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md border transition-all ${
                    options.gender === g.value
                      ? 'bg-brand-50 border-brand-500 text-brand-700 shadow-sm' 
                      : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {g.label}
                </button>
              ))}
          </div>
          <input
            type="text"
            placeholder="Name (e.g. Grandma, Sarah, Bob)"
            value={options.recipientName || ''}
            onChange={(e) => handleChange('recipientName', e.target.value)}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50"
          />
        </div>

        {/* Age */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-stone-700">Recipient's Age</label>
          <div className="flex items-center gap-4">
             <input
              type="range"
              min="1"
              max="100"
              value={options.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="flex-1 h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
            />
            <input
              type="number"
              min="1"
              max="120"
              value={options.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              className="w-20 rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2 px-3 text-center bg-stone-50"
            />
          </div>
        </div>

        {/* Show Age Toggle */}
        <div className="flex items-center justify-between p-3 bg-stone-50 rounded-lg border border-stone-100">
          <span className="text-sm font-medium text-stone-700">Show age on card?</span>
          <button
            onClick={() => handleChange('showAge', !options.showAge)}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              options.showAge ? 'bg-brand-600' : 'bg-stone-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                options.showAge ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Custom Text Section */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Type className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Message on Card</label>
          </div>
          <input
            type="text"
            placeholder="e.g. Happy 50th Birthday!"
            value={options.customText || ''}
            onChange={(e) => handleChange('customText', e.target.value)}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50"
          />
          <p className="text-xs text-stone-500">
            This exact text will be written on the card front.
          </p>
        </div>

        {/* Theme & Style (Optional) */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-stone-400" />
            <label className="text-sm font-medium text-stone-700">Theme & Style (Optional)</label>
          </div>
          
          <select
            value={selectedArtStyle}
            onChange={handleArtStyleChange}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2 px-3 bg-stone-50 text-sm"
          >
            <option value="" disabled={selectedArtStyle !== ''}>Select an Art Style...</option>
            {ART_STYLES.map((style) => (
              <option key={style.label} value={style.value}>
                {style.label}
              </option>
            ))}
          </select>

          <textarea
            placeholder="Describe specific visual elements or an art style you'd like to see..."
            value={options.customPrompt || ''}
            onChange={(e) => {
              handleChange('customPrompt', e.target.value);
              // Clear selector if user types manually and it doesn't match a style
              if (!ART_STYLES.find(s => s.value === e.target.value)) {
                setSelectedArtStyle('');
              }
            }}
            className="w-full rounded-lg border-stone-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 py-2.5 px-3 bg-stone-50 min-h-[80px] resize-y text-sm"
          />
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-medium transition-all shadow-md hover:shadow-lg ${
          isGenerating
            ? 'bg-stone-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 active:scale-[0.98]'
        }`}
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Creating...
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            Generate Card
          </>
        )}
      </button>
    </div>
  );
};
