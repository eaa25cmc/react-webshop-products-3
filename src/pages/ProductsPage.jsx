import ProductGrid from "../components/ProductGrid";
import styles from "./ProductsPage.module.css";

export default function ProductsPage() {
  return (
    <div className={styles.productsPage}>
      <header>
        <h1>Products</h1>
      </header>
      <main>
        <ProductGrid />
      </main>
    </div>
  );
}
