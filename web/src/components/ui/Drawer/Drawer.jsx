import { useId } from 'react';
import cx from 'src/utils/cx';
import CloseButton from '../CloseButton/CloseButton';
import useDialog from './useDialog';
import styles from './Drawer.module.css';

// Panel that slides in from the left edge over the page (used for the
// filters on small screens). open / onClose: controlled visibility.
const Drawer = ({ open, onClose, title, className, children }) => {
  const dialogProps = useDialog(open, onClose);
  const titleId = useId();
  return (
    <dialog {...dialogProps} aria-labelledby={titleId} className={cx(styles.drawer, className)}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <CloseButton onClick={onClose} />
      </div>
      <div className={styles.body}>{children}</div>
    </dialog>
  );
};

export default Drawer;
