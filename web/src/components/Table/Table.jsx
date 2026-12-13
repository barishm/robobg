import cx from 'src/utils/cx';
import styles from './Table.module.css';

// Data table. bordered: lines around every cell; fixed: equal-width columns.
const Table = ({ bordered = false, fixed = false, className, ...rest }) => (
  <table className={cx(styles.table, bordered && styles.bordered, fixed && styles.fixed, className)} {...rest} />
);

export default Table;
