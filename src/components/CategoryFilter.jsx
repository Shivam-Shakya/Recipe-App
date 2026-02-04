const CategoryFilter = ({ categories, selected, setSelected }) => {
  return (
    <select
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
      className="p-3 border rounded mb-6 w-full"
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat.idCategory} value={cat.strCategory}>
          {cat.strCategory}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;
