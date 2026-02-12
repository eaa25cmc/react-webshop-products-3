import { useEffect, useState } from "react";
import Product from "./Product";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({
  searchTerm = "",
  selectedCategory = "ALL",
  sortOption = "NONE",
}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const url =
        "https://raw.githubusercontent.com/cederdorff/race/refs/heads/master/data/webshop/products.json";
      const response = await fetch(url);
      const data = await response.json();
      setProducts(data);
    }

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const term = (searchTerm ?? "").toLowerCase();
    const title = (product.title ?? "").toLowerCase();
    const desc = (product.description ?? "").toLowerCase();
    const matchesSearch = title.includes(term) || desc.includes(term);

    const matchesCategory =
      selectedCategory === "ALL" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sorter de filtrerede produkter ved sort by
  const sortedProducts = [...filteredProducts];

  if (sortOption === "PRICE_ASC") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "PRICE_DESC") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "NAME_ASC") {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  return (
    <section className={styles.productGrid} aria-label="Produktoversigt">
      {sortedProducts.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </section>
  );
}
