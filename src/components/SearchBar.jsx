const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search recipes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
    />
  );
};

export default SearchBar;

