import { forwardRef } from 'react';
import cx from 'src/utils/cx';
import styles from './controls.module.css';

// Text-like <input>. `suffix` adds a unit box after it ("Pa", "ml"...).
//   size: sm | md, invalid: red border, filled: grey background below lg,
//   chevron: select-like down arrow on the right
const Input = forwardRef(function Input(
  { size = 'md', invalid = false, filled = false, chevron = false, suffix, className, ...rest },
  ref
) {
  const input = (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx(
        styles.control,
        size === 'sm' && styles.sm,
        filled && styles.filled,
        chevron && styles.chevron,
        invalid && styles.invalid,
        !suffix && className
      )}
      {...rest}
    />
  );
  if (!suffix) return input;
  return (
    <div className={cx(styles.group, className)}>
      {input}
      <span className={styles.addon}>{suffix}</span>
    </div>
  );
});

export default Input;
