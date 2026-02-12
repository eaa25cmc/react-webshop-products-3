import { useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import Product from "../components/Product";

export default function HomeProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      const url =
        "https://raw.githubusercontent.com/cederdorff/race/refs/heads/master/data/webshop/products.json";
      const response = await fetch(url);
      const data = await response.json();

      // kun 3 produkter
      setProducts(data.slice(0, 3));
    }

    fetchProducts();
  }, []);

  return (
    <div className={styles.homePage}>
      <header>
        <h1>Home Page</h1>
      </header>
      <main>
        <h2>Welcome to the Home Page</h2>
        <p>This is the main landing page of the application.</p>
        <section className={styles.productGrid}>
          {products.map((product) => (
            <Product key={product.id} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}
