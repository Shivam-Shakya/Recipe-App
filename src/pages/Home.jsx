import { useEffect, useState } from "react";
import axios from "axios";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

const Home = () => {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => setMeals(res.data.meals || []));
  }, [search]);

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => setCategories(res.data.categories));
  }, []);

  const toggleFavorite = (meal) => {
    let updated;
    if (favorites.find((f) => f.idMeal === meal.idMeal)) {
      updated = favorites.filter((f) => f.idMeal !== meal.idMeal);
    } else {
      updated = [...favorites, meal];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const filteredMeals = selectedCategory
    ? meals.filter((m) => m.strCategory === selectedCategory)
    : meals;

  return (
    <div className="p-6">
      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        setSelected={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredMeals.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            toggleFavorite={toggleFavorite}
            isFavorite={favorites.some((f) => f.idMeal === meal.idMeal)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
