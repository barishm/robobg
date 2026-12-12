import { useEffect, useRef } from 'react';
import Button from '../Button/Button';
import styles from './ConfirmBar.module.css';

// "Are you sure?" bar shown in the page, next to the thing it is about.
// Render it only while a confirmation is needed. Escape cancels.
const ConfirmBar = ({ message, confirmLabel = 'Delete', busy = false, onConfirm, onCancel }) => {
  const cancelRef = useRef(null);

  // Moves keyboard focus here and brings the bar into view
  useEffect(() => {
    cancelRef.current?.focus();
  }, []);

  return (
    <div
      role="group"
      aria-label={message}
      className={styles.bar}
      onKeyDown={(e) => e.key === 'Escape' && onCancel()}
    >
      <span className={styles.message}>{message}</span>
      <div className={styles.actions}>
        <Button ref={cancelRef} size="sm" variant="secondary" className={styles.cancel} onClick={onCancel}>
          Cancel
        </Button>
        <Button size="sm" variant="danger" disabled={busy} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
};

export default ConfirmBar;
