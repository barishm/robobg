import cx from 'src/utils/cx';
import styles from './CloseButton.module.css';

// "×" button. tone "light" is for dark/colored backgrounds; size "sm" for chips.
const CloseButton = ({ tone = 'dark', size = 'md', className, 'aria-label': ariaLabel = 'Close', ...rest }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    className={cx(styles.close, tone === 'light' && styles.light, size === 'sm' && styles.sm, className)}
    {...rest}
  >
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </button>
);

export default CloseButton;
