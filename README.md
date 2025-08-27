# 🌟 MoodMeal 🍽️

Let your mood guide your meal. Pick a vibe, get a dish.

## ✨ Overview

MoodMeal is a mood-driven meal suggestion app that blends emotional context with culinary discovery. Users select a mood, receive a suggested ingredient, and explore delicious meals fetched from TheMealDB API. With glowing UI, smooth transitions, and auto-sliding meal cards, MoodMeal delivers a delightful and intuitive experience.

## 🚀 Features

- 🎭 **Mood-Based Ingredient Suggestions**  
  Select a mood and get a culturally nuanced, emotionally resonant ingredient auto-filled.

- 🔍 **Ingredient-Based Meal Search**  
  Fetch meals using TheMealDB API based on the selected or manually entered ingredient.

- 🌀 **Animated Meal Carousel**  
  Horizontally scrollable meal cards with auto-slide and manual navigation via arrow buttons.

- ⚡ **Responsive & Premium UI**  
  Glassmorphic containers, glowing highlights, and smooth scroll behavior for a luxury feel.

## 🧩 Tech Stack

| Layer      | Tech Used                                       |
| ---------- | ----------------------------------------------- |
| Frontend   | React, TypeScript, Tailwind CSS                 |
| Animation  | Framer Motion (optional for future polish)      |
| Icons      | React Icons (`react-icons/fa`)                  |
| API        | TheMealDB (via custom `fetchMealsByIngredient`) |
| State Mgmt | React Hooks (`useState`, `useEffect`, `useRef`) |

## 📁 Folder Structure

```
src/
├── api/
│   ├── fetchMeals.ts         # API call logic
│   └── mood.ts               # Mood-to-ingredient mapping
├── component/
│   ├── IngredientInput.tsx   # Input field with search button
│   ├── Loader.tsx            # Loading spinner
│   ├── MealCard.tsx          # Individual meal display
│   └── MoodPicker.tsx        # Mood selection UI
└── Home.tsx                  # Main page logic and layout
```

## 🧠 Logic Highlights

- **Mood-to-Ingredient Mapping**:  
  When a mood is selected, a random ingredient from its mapped list is auto-filled.

- **Meal Fetching**:  
  On search, meals are fetched asynchronously and displayed as scrollable cards.

- **Auto-Slide Carousel**:  
  If multiple meals are found, the carousel auto-scrolls every 2 seconds.

- **Fallback Messaging**:  
  If no meals are found, a friendly message prompts users to try another mood or ingredient.

## 🖼️ UI Design Philosophy

- Glassmorphic containers with blurred backgrounds and soft shadows
- Vibrant gradients and glowing text for emotional resonance
- Responsive layout with smooth scroll and intuitive navigation

## 🛠️ Setup Instructions

```bash
# Clone the repo
git clone https://github.com/Aditya44234/MoodMeal.git

# Navigate into the project
cd moodmeal

# Install dependencies
npm install

# Start the development server
npm run dev
```

## 📌 Credits

Powered by [TheMealDB](https://www.themealdb.com/)  
Crafted with ❤️ by AJ

---
