import styles from "./About.module.css";

export default function About() {
  return (
    <div className={styles.about}>
      <header>
        <h1>About us</h1>
      </header>
      <main>
        <p>
          We are a small team of passionate developers who love creating web
          applications. Our mission is to build high-quality products that
          provide value to our users. We believe in the power of technology to
          make a positive impact on people's lives, and we strive to create
          applications that are not only functional but also enjoyable to use.
        </p>
      </main>
    </div>
  );
}
