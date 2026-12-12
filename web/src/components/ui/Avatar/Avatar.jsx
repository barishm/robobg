import cx from 'src/utils/cx';
import styles from './Avatar.module.css';

const SIZES = { sm: styles.sm, md: styles.md, lg: styles.lg };

// Round profile picture, or a person icon when there is none.
//   size: sm (30px) | md (40px) | lg (56px)
//   tone: muted (grey placeholder) | inverse (white ring, for the navy header)
const Avatar = ({ src, alt = '', size = 'md', tone = 'muted', className }) =>
  src ? (
    <img src={src} alt={alt} className={cx(styles.avatar, SIZES[size], tone === 'inverse' && styles.ring, className)} />
  ) : (
    <span
      className={cx(styles.avatar, styles.placeholder, SIZES[size], tone === 'inverse' ? styles.ring : styles.muted, className)}
      aria-hidden={!alt}
    >
      <i className={cx('fa-solid fa-user', size === 'lg' && 'fa-lg')}></i>
    </span>
  );

export default Avatar;
