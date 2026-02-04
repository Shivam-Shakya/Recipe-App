import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-orange-500 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        🍽️ RecipeApp
      </Link>

      <div className="space-x-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/favorites" className="hover:underline">
          Favorites ❤️
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
