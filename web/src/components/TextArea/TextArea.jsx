import { forwardRef } from 'react';
import cx from 'src/utils/cx';
import controls from '../Input/controls.module.css';
import styles from './TextArea.module.css';

// Multi-line text input with the same look as Input.
const TextArea = forwardRef(function TextArea({ size = 'md', invalid = false, tall = false, className, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx(
        controls.control,
        styles.textarea,
        size === 'sm' && controls.sm,
        invalid && controls.invalid,
        tall && styles.tall,
        className
      )}
      {...rest}
    />
  );
});

export default TextArea;
