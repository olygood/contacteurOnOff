import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      
        <h1 className={styles.title}> ON / OFF</h1>
        <h2>Contacteur Lampe</h2>
        <p className={styles.description}>Appuie sur le Bouton</p>
        <div className={styles["container-BTN"]}>
          <div className={styles["BTN-on"]}>on</div>
          <div className={styles["BTN-off"]}>off</div>
        </div>
      
    </div>
  );
}
