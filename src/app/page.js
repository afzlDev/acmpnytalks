import Content from "./cntnt/content";
import Hero from "./hero/hero";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <Hero/>
      <Content/>
    </div>
  );
}
