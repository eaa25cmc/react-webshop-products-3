import { useState } from "react";
import ProductGrid from "../components/ProductGrid";
import styles from "./ProductsPage.module.css";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className={styles.productsPage}>
      <header>
        <h1>Products</h1>
        {/* 🔎 Søgefelt */}
        <label htmlFor="search">Search products</label>
        <input
          id="search"
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </header>
      <main>
        <ProductGrid searchTerm={searchTerm} />
      </main>
    </div>
  );
}
