import { Link } from "react-router-dom";

const RecipeCard = ({ meal, toggleFavorite, isFavorite }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-card card-hover overflow-hidden border border-orange-50">
      {/* Image Container */}
      <Link to={`/recipe/${meal.idMeal}`} className="block relative overflow-hidden">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Category Badge */}
        {meal.strCategory && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-orange-600 shadow-sm">
            {meal.strCategory}
          </span>
        )}

        {/* View arrow on hover */}
        <div className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <h2 className="font-bold text-lg text-gray-800 group-hover:text-orange-600 transition-colors duration-300 line-clamp-1">
          {meal.strMeal}
        </h2>

        {meal.strArea && (
          <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {meal.strArea}
          </p>
        )}

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(meal)}
          className={`mt-4 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300
            ${isFavorite
              ? "bg-red-50 text-red-500 border border-red-200 hover:bg-red-100"
              : "bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100"
            }`}
        >
          {isFavorite ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              Remove Favorite
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Add Favorite
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;

