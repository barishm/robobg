import styles from './Spinner.module.css';

// Spinning ring with a screen-reader label.
const Spinner = ({ label = 'Loading...' }) => (
  <div className={styles.spinner} role="status">
    <span className={styles.srOnly}>{label}</span>
  </div>
);

export default Spinner;
