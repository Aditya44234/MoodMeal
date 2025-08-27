import { Mood, moodMap } from "../api/mood"

export default function MoodPicker({
  selectedMood,
  onSelect,
}: {
  selectedMood: Mood | null;
  onSelect: (mood: Mood) => void;
}) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-2 text-white/90 text-center">
        What’s your mood today?
      </h3>
      <div className="flex flex-wrap justify-center gap-2">
        {Object.values(moodMap).map((mood) => (
          <button
            key={mood.mood}
            onClick={() => onSelect(mood.mood)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              selectedMood === mood.mood
                ? "bg-yellow-500 text-white shadow-md"
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            {mood.mood === "happy" && "😊 Happy"}
            {mood.mood === "sad" && "😢 Sad"}
            {mood.mood === "tired" && "😴 Tired"}
            {mood.mood === "romantic" && "❤️ Romantic"}
            {mood.mood === "stressed" && "😖 Stressed"}
            {mood.mood === "festive" && "🎉 Festive"}
            {mood.mood === "lazy" && "🛋️ Lazy"}
            {mood.mood === "energetic" && "⚡ Energetic"}
          </button>
        ))}
      </div>
    </div>
  );
}
