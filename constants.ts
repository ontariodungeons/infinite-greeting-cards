
import { CardCategory, CardTone, CardOptions, FontStyle, Gender } from './types';

export const CATEGORIES = [
  { value: CardCategory.Birthday, label: 'Birthday' },
  { value: CardCategory.Anniversary, label: 'Anniversary' },
  { value: CardCategory.GetWell, label: 'Get Well Soon' },
  { value: CardCategory.Christmas, label: 'Christmas' },
  { value: CardCategory.Hanukkah, label: 'Hanukkah' },
];

export const TONES = [
  { value: CardTone.Sweet, label: 'Sweet & Heartwarming' },
  { value: CardTone.Sincere, label: 'Sincere & Thoughtful' },
  { value: CardTone.Comedy, label: 'Funny & Comedic' },
  { value: CardTone.Sarcastic, label: 'Sarcastic & Witty' },
  { value: CardTone.Serious, label: 'Serious & Elegant' },
];

export const FONT_STYLES = [
  { value: FontStyle.Handwriting, label: 'Casual Handwriting' },
  { value: FontStyle.Calligraphy, label: 'Elegant Calligraphy' },
  { value: FontStyle.Serif, label: 'Classic Serif' },
  { value: FontStyle.SansSerif, label: 'Modern Sans-Serif' },
];

export const GENDERS = [
  { value: Gender.Neutral, label: 'Any / Neutral' },
  { value: Gender.Female, label: 'Female' },
  { value: Gender.Male, label: 'Male' },
];

export const ART_STYLES = [
  { label: 'Custom Style', value: '' },
  { label: 'Watercolor', value: 'soft watercolor painting with delicate brushstrokes and pastel colors' },
  { label: 'Minimalist', value: 'clean, minimalist design with plenty of white space and simple geometric shapes' },
  { label: 'Vintage Retro', value: '1970s vintage retro style, distressed texture, warm earthy tones' },
  { label: '3D Illustration', value: 'cute 3D clay-style illustration, soft lighting, vibrant colors' },
  { label: 'Oil Painting', value: 'thick oil painting texture, rich colors, classical art style' },
  { label: 'Line Art', value: 'elegant black and white line art with fine details' },
  { label: 'Pop Art', value: 'bold pop art style, halftone patterns, vibrant primary colors' },
  { label: 'Art Deco', value: 'luxurious art deco style, gold geometric patterns, Gatsby aesthetic' },
  { label: 'Pencil Sketch', value: 'hand-drawn pencil sketch with cross-hatching and graphite texture' },
];

export const DEFAULT_AGE = 7;

export interface CardTemplate {
  label: string;
  icon: string;
  options: Partial<CardOptions>;
}

export const TEMPLATES: CardTemplate[] = [
  {
    label: "Elegant Birthday",
    icon: "🎂",
    options: {
      category: CardCategory.Birthday,
      tone: CardTone.Serious,
      fontStyle: FontStyle.Calligraphy,
      customPrompt: "Minimalist floral design with gold foil accents, cream background",
      showAge: false,
      gender: Gender.Female,
    },
  },
  {
    label: "Dino Party",
    icon: "🦖",
    options: {
      category: CardCategory.Birthday,
      tone: CardTone.Comedy,
      fontStyle: FontStyle.Handwriting,
      age: 7,
      showAge: true,
      customPrompt: "Cute cartoon T-Rex wearing a party hat, colorful confetti background",
      gender: Gender.Neutral,
    },
  },
  {
    label: "Cozy Holiday",
    icon: "🎄",
    options: {
      category: CardCategory.Christmas,
      tone: CardTone.Sweet,
      fontStyle: FontStyle.Serif,
      customPrompt: "Snowy cabin in the woods, warm light from windows, classic painterly style",
      showAge: false,
      gender: Gender.Neutral,
    },
  },
  {
    label: "Menorah Light",
    icon: "🕯️",
    options: {
      category: CardCategory.Hanukkah,
      tone: CardTone.Sincere,
      fontStyle: FontStyle.Calligraphy,
      customPrompt: "Silver menorah with glowing candles on deep blue velvet background",
      showAge: false,
      gender: Gender.Neutral,
    },
  },
  {
    label: "Get Well Soup",
    icon: "🍵",
    options: {
      category: CardCategory.GetWell,
      tone: CardTone.Sweet,
      fontStyle: FontStyle.Handwriting,
      customPrompt: "Steaming bowl of chicken noodle soup, cozy illustration, pastel colors",
      showAge: false,
      gender: Gender.Neutral,
    },
  },
  {
    label: "Cactus Love",
    icon: "🌵",
    options: {
      category: CardCategory.Anniversary,
      tone: CardTone.Comedy,
      fontStyle: FontStyle.SansSerif,
      customPrompt: "Two cute cactus plants hugging, flat vector art style",
      showAge: false,
      gender: Gender.Neutral,
    },
  },
];
