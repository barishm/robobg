import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CHAT_APPS, chatLinkProps } from 'src/utils/chatApps';
import cx from 'src/utils/cx';
import styles from './ChatWidget.module.css';

// Chat button fixed in the bottom right corner of every page. It opens the
// WhatsApp, Viber and Messenger buttons to its left. Escape or a click outside
// closes them.
const ChatWidget = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handlePointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const label = open ? t('chat.close') : t('chat.open');

  return (
    <div ref={rootRef} className={cx(styles.widget, open && styles.open)}>
      <button
        ref={toggleRef}
        type="button"
        className={cx(styles.button, styles.toggle)}
        aria-expanded={open}
        aria-controls="chatWidgetApps"
        aria-label={label}
        title={label}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.chatIcon} aria-hidden="true">
          <i className="fa-solid fa-comment-dots"></i>
        </span>
        <span className={styles.closeIcon} aria-hidden="true">
          <i className="fa-solid fa-xmark"></i>
        </span>
      </button>

      <ul id="chatWidgetApps" className={styles.apps}>
        {CHAT_APPS.map((app) => (
          <li key={app.key}>
            <a
              className={cx(styles.button, styles[app.key])}
              aria-label={app.name}
              title={app.name}
              onClick={() => setOpen(false)}
              {...chatLinkProps(app)}
            >
              <i className={app.icon} aria-hidden="true"></i>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatWidget;
