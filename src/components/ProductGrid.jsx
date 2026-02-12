import { useEffect, useState } from "react";
import Product from "./Product";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ searchTerm }) {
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
    return title.includes(term) || desc.includes(term);
  });

  return (
    <section className={styles.productGrid} aria-label="Produktoversigt">
      {filteredProducts.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </section>
  );
}
