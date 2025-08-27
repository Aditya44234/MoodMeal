export default function IngredientInput({
  ingredient,
  setIngredient,
  onSearch,
  loading,
}: {
  ingredient: string;
  setIngredient: (val: string) => void;
  onSearch: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-4">
      <input
        type="text"
        placeholder="Type an ingredient (e.g. paneer, tomato...)"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
      />
      {ingredient.trim() && (
        <button
          onClick={onSearch}
          disabled={loading}
          className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-full text-white font-semibold shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? "Cooking..." : "Find Meals"}
        </button>
      )}
    </div>
  );
}