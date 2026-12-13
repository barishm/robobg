import cx from 'src/utils/cx';
import styles from './Collapse.module.css';

// Shows/hides its content with a height animation. Hidden content can't be
// focused or reached by screen readers.
const Collapse = ({ open, id, className, children }) => (
  <div
    id={id}
    className={cx(styles.collapse, open && styles.open, className)}
    aria-hidden={!open}
    // `inert` isn't a known React 18 prop; an empty string sets the attribute
    inert={open ? undefined : ''}
  >
    <div className={styles.inner}>{children}</div>
  </div>
);

export default Collapse;
