import Card from 'src/components/ui/Card/Card';
import { NO_IMAGE } from 'src/constants';
import styles from './ProductCard.module.css';

// Grid of product cards: 2 columns on phones, 3 from md, 4 from xl.
export const ProductGrid = ({ children }) => <div className={styles.grid}>{children}</div>;

// Robot / consumable tile: image and title open the product, `badge` sits
// in the top-right corner, `footer` holds prices or actions.
const ProductCard = ({ image, imageAlt = '', title, onOpen, badge, footer, fullHeight = false }) => (
  <Card variant="muted" className={fullHeight ? styles.fullHeight : undefined}>
    {badge && <span className={styles.badge}>{badge}</span>}
    <button type="button" className={styles.imageButton} onClick={onOpen} tabIndex={-1} aria-hidden="true">
      <img className={styles.image} src={image || NO_IMAGE} alt={imageAlt} />
    </button>
    <Card.Body className={styles.body}>
      <h5 className={styles.title}>
        <button type="button" className={styles.titleButton} onClick={onOpen}>
          {title}
        </button>
      </h5>
    </Card.Body>
    {footer && <div className={styles.footer}>{footer}</div>}
  </Card>
);

export default ProductCard;
