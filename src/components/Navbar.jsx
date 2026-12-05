import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <nav className={styles.navbar}>

      <h2 className={styles.logo}>MyPortfolio</h2>

      <div className={styles.links}>

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.active : ''
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? styles.active : ''
          }
        >
          Projects
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? styles.active : ''
          }
        >
          Contact
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;