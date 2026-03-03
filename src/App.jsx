import styles from "./style";
import { Navbar, Hero, About, Skills, Projects, Contact } from "./components";

const App = () => (
  <div className="bg-black w-full overflow-hidden flex flex-col">
    <Navbar />

    <section className={`bg-black ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Hero />
      </div>
    </section>

    <main className={`bg-black ${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </main>

  </div>
);

export default App;