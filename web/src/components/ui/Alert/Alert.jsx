import cx from 'src/utils/cx';
import styles from './Alert.module.css';

// Colored message box. variant: danger | success
const Alert = ({ variant = 'danger', className, ...rest }) => (
  <div role="alert" className={cx(styles.alert, styles[variant], className)} {...rest} />
);

export default Alert;
