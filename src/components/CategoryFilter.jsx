const CategoryFilter = ({ categories, selected, setSelected }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {/* All Categories pill */}
      <button
        onClick={() => setSelected("")}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
          ${selected === ""
            ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-300/40 scale-105"
            : "bg-white/80 text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50"
          }`}
      >
        ✨ All
      </button>

      {/* Category pills */}
      {categories.map((cat) => (
        <button
          key={cat.idCategory}
          onClick={() => setSelected(cat.strCategory)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 
            ${selected === cat.strCategory
              ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-300/40 scale-105"
              : "bg-white/80 text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50"
            }`}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
