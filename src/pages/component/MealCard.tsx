import { Meal } from "../api/fetchMeals";

export default function MealCard({ meal }: { meal: Meal }) {
  return (
    <div className="bg-white/10 rounded-xl overflow-hidden border border-white/20 shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all">
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="p-4">
        <h4 className="text-lg font-bold text-white drop-shadow-sm">
          {meal.strMeal}
        </h4>
      </div>
    </div>
  );
}
