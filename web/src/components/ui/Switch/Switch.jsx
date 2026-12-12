import { forwardRef } from 'react';
import cx from 'src/utils/cx';
import styles from './Switch.module.css';

// On/off toggle (a checkbox with role="switch").
const Switch = forwardRef(function Switch({ className, ...rest }, ref) {
  return <input ref={ref} type="checkbox" role="switch" className={cx(styles.switch, className)} {...rest} />;
});

export default Switch;
