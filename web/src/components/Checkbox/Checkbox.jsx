import { forwardRef, useId } from 'react';
import cx from 'src/utils/cx';
import styles from './Checkbox.module.css';

// Checkbox with its label. `label` can be any node.
const Checkbox = forwardRef(function Checkbox({ label, id, className, labelClassName, ...rest }, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className={cx(styles.check, className)}>
      <input ref={ref} id={inputId} type="checkbox" className={styles.input} {...rest} />
      {label !== undefined && (
        <label htmlFor={inputId} className={cx(styles.label, labelClassName)}>
          {label}
        </label>
      )}
    </div>
  );
});

export default Checkbox;
