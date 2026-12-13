import cx from 'src/utils/cx';
import styles from './BrandLogo.module.css';

// Robot-vacuum outline + "RoboBG" wordmark, used in the header and footer.
export const RobotVacuumIcon = ({ size = 36, strokeWidth = 2.4, className = '' }) => (
  <svg
    className={className}
    width={size}
    height={size * (32 / 48)}
    viewBox="0 0 48 32"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <ellipse cx="24" cy="11" rx="21" ry="8" />
    <path d="M3 11v8c0 4.4 9.4 8 21 8s21-3.6 21-8v-8" />
    <path d="M3.6 15.5c1.8 3.8 10.2 6.5 20.4 6.5s18.6-2.7 20.4-6.5" />
    <ellipse cx="24" cy="9.5" rx="4.5" ry="2" />
  </svg>
);

// variant: header | footer (wordmark size)
const BrandLogo = ({ size = 36, variant = 'header', className = '' }) => (
  <span className={cx(styles.logo, className)}>
    <RobotVacuumIcon size={size} />
    <span className={variant === 'footer' ? styles.textFooter : styles.textHeader}>RoboBG</span>
  </span>
);

export default BrandLogo;
