import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.home}>

      <section className={styles.hero}>

        <p className={styles.greeting}>
          Hello, Welcome to my Portfolio!
        </p>

        <h1>
          Hi, I'm <span>Developer</span>
        </h1>

        <h2>Frontend React Developer</h2>

        <p className={styles.description}>
          I am passionate about building beautiful,
          responsive and user-friendly websites.
          I enjoy learning new technologies and
          creating real-world projects.
        </p>

        <div className={styles.buttons}>

          <Link to="/projects" className={styles.primaryBtn}>
            View My Projects
          </Link>

          <Link to="/contact" className={styles.secondaryBtn}>
            Contact Me
          </Link>

        </div>

      </section>

      <section className={styles.skills}>

        <h2>My Skills</h2>

        <div className={styles.skillList}>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Java</span>
        </div>

      </section>

    </div>
  );
}

export default Home;