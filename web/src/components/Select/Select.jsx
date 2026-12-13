import { forwardRef } from 'react';
import cx from 'src/utils/cx';
import controls from '../Input/controls.module.css';
import styles from './Select.module.css';

// Native <select> with the shared control look. Pass <option>s as children,
// or `options` as [{ value, label, disabled }].
const Select = forwardRef(function Select(
  { size = 'md', invalid = false, options, placeholder, className, children, ...rest },
  ref
) {
  return (
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx(controls.control, styles.select, size === 'sm' && controls.sm, invalid && controls.invalid, className)}
      {...rest}
    >
      {placeholder !== undefined && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options
        ? options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))
        : children}
    </select>
  );
});

export default Select;
