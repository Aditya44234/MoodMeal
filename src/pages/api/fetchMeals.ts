export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export async function fetchMealsByIngredient(ingredient: string): Promise<Meal[]> {
  if (!ingredient.trim()) return [];
  const endpoint = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`;
  try {
    const response = await fetch(endpoint);
    const data = await response.json();
    return data.meals || [];
  } catch {
    return [];
  }
}