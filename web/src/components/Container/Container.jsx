import cx from 'src/utils/cx';
import styles from './Container.module.css';

// Centered page-width wrapper (widens at each breakpoint). fluid: full width.
const Container = ({ as: Component = 'div', fluid = false, className, ...rest }) => (
  <Component className={cx(styles.container, fluid && styles.fluid, className)} {...rest} />
);

export default Container;
