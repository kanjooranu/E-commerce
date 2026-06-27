const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Wearables', 'Audio'];

export default function SidebarFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  inStockOnly,
  onInStockChange,
  featuredOnly,
  onFeaturedChange,
}) {
  const options = categories.length
    ? ['All', ...categories.filter((c) => c !== 'All')]
    : CATEGORIES;

  return (
    <aside className="sidebar-filters" id="categories">
      <h2>Explore Products</h2>
      <p className="sidebar-subtitle">Browse products using smart filters.</p>

      <div className="filter-group">
        <h3>Categories</h3>
        <div className="filter-chips">
          {options.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3>Availability</h3>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
          />
          In Stock Only
        </label>
      </div>

      <div className="filter-group">
        <h3>Highlights</h3>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => onFeaturedChange(e.target.checked)}
          />
          Featured Products
        </label>
      </div>
    </aside>
  );
}
