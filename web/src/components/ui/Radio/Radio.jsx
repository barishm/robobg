import { forwardRef, useId } from 'react';
import cx from 'src/utils/cx';
import styles from './Radio.module.css';

// Radio input with its label.
//   appearance: "default" (round dot) | "button" (the label is a toggle
//   button that looks pressed when selected)
const Radio = forwardRef(function Radio({ label, id, appearance = 'default', className, ...rest }, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const asButton = appearance === 'button';
  return (
    <span className={cx(asButton ? styles.buttonWrap : styles.radio, className)}>
      <input
        ref={ref}
        id={inputId}
        type="radio"
        className={asButton ? styles.hiddenInput : styles.input}
        {...rest}
      />
      <label htmlFor={inputId} className={asButton ? styles.buttonLabel : styles.label}>
        {label}
      </label>
    </span>
  );
});

export default Radio;
