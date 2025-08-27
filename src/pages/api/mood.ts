export type Mood =
  | "happy"
  | "sad"
  | "tired"
  | "romantic"
  | "stressed"
  | "festive"
  | "lazy"
  | "energetic";

export interface MoodSuggestion {
  mood: Mood;
  description: string;
  suggestedIngredients: string[];
}

export const moodMap: Record<Mood, MoodSuggestion> = {
  happy: {
    mood: "happy",
    description: "Bright flavors to match your mood!",
    suggestedIngredients: ["mango", "pineapple", "mint", "lemon", "orange", "corn"],
  },
  sad: {
    mood: "sad",
    description: "Comfort food to lift your spirits.",
    suggestedIngredients: ["cheese", "potato", "chocolate", "paneer", "rice", "butter"],
  },
  tired: {
    mood: "tired",
    description: "Quick energy boosters to recharge.",
    suggestedIngredients: ["banana", "egg", "oats", "coffee", "dates", "milk"],
  },
  romantic: {
    mood: "romantic",
    description: "Sensual flavors for a cozy vibe.",
    suggestedIngredients: ["strawberry", "basil", "dark chocolate", "wine", "figs"],
  },
  stressed: {
    mood: "stressed",
    description: "Soothing ingredients to calm your nerves.",
    suggestedIngredients: ["green tea", "avocado", "yogurt", "honey", "almonds"],
  },
  festive: {
    mood: "festive",
    description: "Celebrate with bold, vibrant tastes!",
    suggestedIngredients: ["dry fruits", "ghee", "saffron", "cardamom", "rose water"],
  },
  lazy: {
    mood: "lazy",
    description: "Minimal effort, maximum flavor.",
    suggestedIngredients: ["bread", "butter", "instant noodles", "cheese", "jam"],
  },
  energetic: {
    mood: "energetic",
    description: "Fuel your fire with power-packed picks.",
    suggestedIngredients: ["nuts", "chicken", "spinach", "quinoa", "lentils"],
  },
};