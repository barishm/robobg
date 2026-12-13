import { NO_IMAGE } from 'src/constants';
import cx from 'src/utils/cx';
import styles from './ThumbList.module.css';

// List of rows with a small image and a name, separated by lines. Used for
// a robot's consumables and a consumable's compatible robots.
//   items: [{ id, image, label, onClick }]
const ThumbList = ({ items, className }) => (
  <ul className={cx(styles.list, className)}>
    {items.map((item) => (
      <li key={item.id} className={styles.item}>
        <button type="button" className={styles.button} onClick={item.onClick}>
          <img src={item.image || NO_IMAGE} alt="" className={styles.image} />
          <span>{item.label}</span>
        </button>
      </li>
    ))}
  </ul>
);

export default ThumbList;
