import RecipeCard from "../components/RecipeCard";
import { useState } from "react";

const Favorites = () => {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const toggleFavorite = (meal) => {
    const updated = favorites.filter((f) => f.idMeal !== meal.idMeal);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (favorites.length === 0) {
    return <p className="p-6">No favorite recipes added yet ❤️</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {favorites.map((meal) => (
        <RecipeCard
          key={meal.idMeal}
          meal={meal}
          toggleFavorite={toggleFavorite}
          isFavorite={true}
        />
      ))}
    </div>
  );
};

export default Favorites;
