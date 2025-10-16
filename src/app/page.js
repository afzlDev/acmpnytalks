import Content from "./cntnt/content";
import Footer from "./components/Footer";
import Hero from "./hero/hero";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <Hero/>
      <Content/>
      <Footer/>
    </div>
  );
}
