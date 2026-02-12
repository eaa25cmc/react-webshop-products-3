import { NavLink } from "react-router";
import styles from "./NavigationBar.module.css";

export default function NavigationBar() {
  return (
    <nav className={styles.navigationBar}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}
