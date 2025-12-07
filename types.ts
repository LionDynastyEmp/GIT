export enum HealthGoal {
  Energy = "Instant Energy",
  Immunity = "Immunity Boost",
  SkinHair = "Glowing Skin & Hair",
  WeightLoss = "Weight Management",
  HeartHealth = "Heart Health"
}

export enum FlavorProfile {
  Natural = "Natural / Raw",
  Salted = "Lightly Salted",
  Spicy = "Spicy Masala",
  Sweet = "Honey Glazed",
  Chocolate = "Dark Chocolate Coated"
}

export interface Ingredient {
  name: string;
  percentage: string;
  benefits: string;
  imageIcon?: string;
}

export interface MixRecipe {
  name: string;
  description: string;
  ingredients: Ingredient[];
  nutritionalHighlights: string[];
  estimatedPrice: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  groundingLinks?: { title: string; url: string }[];
  isThinking?: boolean;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  type: string;
  category: string;
  description?: string;
  sku?: string;
}