import { Link } from "react-router-dom";

const RecipeCard = ({ meal, toggleFavorite, isFavorite }) => {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
      <Link to={`/recipe/${meal.idMeal}`}>
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-t-lg w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4">
        <h2 className="font-bold text-lg">{meal.strMeal}</h2>
        <p className="text-sm text-gray-500">{meal.strCategory}</p>

        <button
          onClick={() => toggleFavorite(meal)}
          className="mt-2 text-sm text-red-500"
        >
          {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;

