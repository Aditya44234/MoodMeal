import { useEffect, useRef, useState } from "react";
import { fetchMealsByIngredient, Meal } from "./api/fetchMeals";
import { Mood, moodMap } from "./api/mood";
import IngredientInput from "./component/IngredientInput";
import { Loader } from "./component/Loader";
import MealCard from "./component/MealCard";
import MoodPicker from "./component/MoodPicker";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Home() {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-fill ingredient when mood is selected
  useEffect(() => {
    if (selectedMood) {
      const moodIngredients = moodMap[selectedMood].suggestedIngredients;
      const randomIngredient =
        moodIngredients[Math.floor(Math.random() * moodIngredients.length)];
      setIngredient(randomIngredient);
    }
  }, [selectedMood]);

  const handleSearch = async () => {
    setLoading(true);
    const results = await fetchMealsByIngredient(ingredient);
    setMeals(results);
    setLoading(false);
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
        
      });
    }
  };

  // Auto-slide every 4 seconds if multiple meals
  useEffect(() => {
    if (meals.length > 1 && scrollRef.current) {
      const interval = setInterval(() => {
        scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [meals]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1f1c2c] via-[#928dab] to-[#2c3e50] px-6 py-12 text-white font-sans">
      <div className="max-w-3xl mx-auto text-center bg-white/5 backdrop-blur-md rounded-xl p-8 shadow-2xl border border-white/10">
        <h1 className="text-5xl font-extrabold mb-4 text-yellow-400 drop-shadow-lg">
          MoodMeal 🍽️
        </h1>
        <p className="text-white/80 mb-8 text-lg">
          Let your mood guide your meal. Pick a vibe, get a dish.
        </p>

        <MoodPicker selectedMood={selectedMood} onSelect={setSelectedMood} />
        <IngredientInput
          ingredient={ingredient}
          setIngredient={setIngredient}
          onSearch={handleSearch}
          loading={loading}
        />

        {loading && <Loader />}

        {!loading && meals.length > 0 && (
          <div className="relative mt-10">
            {/* Arrow buttons */}
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full shadow-lg"
            >
              <FaArrowLeft size={20} />
            </button>

            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full shadow-lg"
            >
              <FaArrowRight size={20} />
            </button>

            {/* Horizontal scroll container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scroll-smooth px-2 py-4"
            >
              {meals.map((meal) => (
                <div
                  key={meal.idMeal}
                  className="min-w-[250px] max-w-[300px] flex-shrink-0"
                >
                  <MealCard meal={meal} />
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && meals.length === 0 && ingredient && (
          <p className="mt-8 text-pink-200 italic">
            No meals found for "
            <span className="font-semibold">{ingredient}</span>". Try another
            ingredient or mood!
          </p>
        )}
      </div>
    </main>
  );
}
