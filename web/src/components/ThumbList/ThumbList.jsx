import { NO_IMAGE } from 'src/constants';
import cx from 'src/utils/cx';
import styles from './ThumbList.module.css';

// Grid of links with a small image and a name, separated by lines: two
// columns, one on phones. Goes inside a SectionCard. Used for a robot's
// consumables and a consumable's compatible robots.
//   items: [{ id, image, label, onClick }]
const ThumbList = ({ items, className }) => (
  <ul className={cx(styles.list, className)}>
    {items.map((item) => (
      <li key={item.id} className={styles.item}>
        <button type="button" className={styles.button} onClick={item.onClick}>
          <img src={item.image || NO_IMAGE} alt="" className={styles.image} />
          <span className={styles.label}>{item.label}</span>
          <i className={`fa-solid fa-chevron-right ${styles.arrow}`} aria-hidden="true"></i>
        </button>
      </li>
    ))}
  </ul>
);

export default ThumbList;
