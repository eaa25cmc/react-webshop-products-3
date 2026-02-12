import { Link } from "react-router";
import styles from "./Product.module.css";

export default function Product({ product }) {
  return (
    <Link to={`/products/${product.id}`} className={styles.cardLink}>
      <article className={styles.productCard}>
        <img src={product.image} className={styles.productImage} />
        <div className={styles.productInfo}>
          <h2 className={styles.productTitle}>{product.title}</h2>
          <p className={styles.productDescription}>{product.description}</p>
          <p className={styles.productPrice}>DKK {product.price}</p>
          <span
            className={`${styles.productStock}  ${product.inStock ? styles.inStock : styles.outOfStock}`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </article>
    </Link>
  );
}
