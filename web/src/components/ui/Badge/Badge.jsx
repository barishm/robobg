import cx from 'src/utils/cx';
import styles from './Badge.module.css';

// Small label. variant: danger | secondary | custom (pass a background via
// `color`, e.g. a category color). pill: fully rounded.
const Badge = ({ variant = 'secondary', pill = false, color, className, style, ...rest }) => (
  <span
    className={cx(styles.badge, styles[variant], pill && styles.pill, className)}
    // Category colors are computed at runtime, so they can't live in CSS.
    style={color ? { '--badge-bg': color, ...style } : style}
    {...rest}
  />
);

export default Badge;
