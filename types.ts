
export enum CardCategory {
  Birthday = 'Birthday',
  Anniversary = 'Anniversary',
  GetWell = 'Get Well Soon',
  Christmas = 'Christmas',
  Hanukkah = 'Hanukkah',
}

export enum CardTone {
  Serious = 'Serious',
  Sweet = 'Sweet',
  Sincere = 'Sincere',
  Comedy = 'Comedy',
  Sarcastic = 'Sarcastic',
}

export enum FontStyle {
  Handwriting = 'Handwriting',
  Calligraphy = 'Calligraphy',
  Serif = 'Serif',
  SansSerif = 'Sans-Serif',
}

export enum Gender {
  Neutral = 'Neutral',
  Female = 'Female',
  Male = 'Male',
}

export interface CardOptions {
  category: CardCategory;
  tone: CardTone;
  fontStyle: FontStyle;
  gender: Gender;
  age: number;
  showAge: boolean;
  recipientName?: string;
  customPrompt?: string;
  customText?: string;
}

export interface GeneratedCard {
  imageUrl: string;
  promptUsed: string;
}

export type GenerationStatus = 'idle' | 'generating' | 'success' | 'error';
