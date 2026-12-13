import cx from 'src/utils/cx';
import styles from './SectionCard.module.css';

// Bordered card with a navy title bar, like the sections of the compare table.
//   icon: Font Awesome class shown before the title
const SectionCard = ({ title, icon, className, children }) => (
  <section className={cx(styles.card, className)}>
    <h2 className={styles.title}>
      {icon && <i className={cx(icon, styles.icon)} aria-hidden="true"></i>}
      {title}
    </h2>
    {children}
  </section>
);

export default SectionCard;
