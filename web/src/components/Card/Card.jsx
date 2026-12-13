import cx from 'src/utils/cx';
import styles from './Card.module.css';

// Bordered white box. Compose with Card.Header / Card.Body / Card.Footer.
//   variant: default | muted (grey fill) | plain (no border)
//   interactive: pointer cursor (whole card is clickable)
const Card = ({ as: Component = 'div', variant = 'default', interactive = false, className, ...rest }) => (
  <Component
    className={cx(
      styles.card,
      variant === 'muted' && styles.muted,
      variant === 'plain' && styles.plain,
      interactive && styles.interactive,
      className
    )}
    {...rest}
  />
);

const Header = ({ className, ...rest }) => <div className={cx(styles.header, className)} {...rest} />;
const Body = ({ className, ...rest }) => <div className={cx(styles.body, className)} {...rest} />;
const Footer = ({ className, ...rest }) => <div className={cx(styles.footer, className)} {...rest} />;

Card.Header = Header;
Card.Body = Body;
Card.Footer = Footer;

export default Card;
