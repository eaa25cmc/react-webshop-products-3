import styles from "./Filterbar.module.css";

export default function ProductFilters({
  searchTerm,
  setSearchTerm,
  categories,
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
}) {
  return (
    <>
      {/* Søgefelt */}
      <div className={styles.search}>
        <label htmlFor="search">Search products</label>
        <input
          id="search"
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Kategori knapper */}
      <div className={styles.categoryFilters}>
        <button
          className={`${styles.categoryButton} ${
            selectedCategory === "ALL" ? styles.activeCategory : ""
          }`}
          onClick={() => setSelectedCategory("ALL")}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.categoryButton} ${
              selectedCategory === category ? styles.activeCategory : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sortering */}
      <div className={styles.sorting}>
        <label htmlFor="sort">Sort by</label>
        <select
          id="sort"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="NONE">None</option>
          <option value="PRICE_ASC">Price (low → high)</option>
          <option value="PRICE_DESC">Price (high → low)</option>
          <option value="NAME_ASC">Name (A-Z)</option>
        </select>
      </div>
    </>
  );
}
