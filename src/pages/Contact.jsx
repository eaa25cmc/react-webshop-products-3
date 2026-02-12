import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <div className={styles.contactPage}>
      <header>
        <h1>Contact us</h1>
      </header>
      <main>
        <p>
          If you have any questions, feedback, or inquiries, please don't
          hesitate to reach out to us. You can contact us via email at
          requ@gmail.com.
        </p>
      </main>
    </div>
  );
}
