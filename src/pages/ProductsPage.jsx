import { useEffect, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import styles from "./ProductsPage.module.css";
import FilterBar from "../components/FilterBar";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [categories, setCategories] = useState([]);
  const [sortOption, setSortOption] = useState("NONE");

  useEffect(() => {
    async function fetchProducts() {
      const url =
        "https://raw.githubusercontent.com/cederdorff/race/refs/heads/master/data/webshop/products.json";
      const response = await fetch(url);
      const data = await response.json();

      // find unikke kategorier
      const uniqueCategories = [...new Set(data.map((p) => p.category))];
      setCategories(uniqueCategories);
    }

    fetchProducts();
  }, []);

  return (
    <div className={styles.productsPage}>
      <header>
        <h1>Products</h1>
        <div className={styles.filterBar}>
          <FilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />
        </div>
      </header>
      <main>
        <ProductGrid
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          sortOption={sortOption}
        />
      </main>
    </div>
  );
}
