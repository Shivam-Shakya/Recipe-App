import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <Navbar />
        <main className="animate-fade-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<RecipeDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
        {/* Footer */}
        <footer className="mt-16 border-t border-orange-100 bg-white/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center">
            <p className="text-gray-500 text-sm">
              Made with <span className="text-red-500 animate-pulse-soft inline-block">&#10084;</span> by RecipeApp
            </p>
            <p className="text-gray-400 text-xs mt-1">Powered by TheMealDB</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
