import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import cx from 'src/utils/cx';
import styles from './Dropdown.module.css';

const DropdownContext = createContext({ close: () => {}, closeOnSelect: true });

const focusableItems = (menu) => Array.from(menu?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])') ?? []);

// Menu that opens under a toggle button.
//   renderToggle(props): renders the toggle; spread `props` on a button
//   align:         start | end (which edge of the toggle the menu lines up with)
//   closeOnSelect: false keeps the menu open when something inside is
//                  clicked (closes on outside click / Escape only)
// Children: Dropdown.Item, Dropdown.Divider, or any content.
const Dropdown = ({ renderToggle, align = 'start', closeOnSelect = true, className, menuClassName, children }) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const menuId = useId();

  const close = useCallback((focusToggle = false) => {
    setOpen(false);
    if (focusToggle) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') close(true);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  // Arrow keys move between items
  const handleMenuKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = focusableItems(menuRef.current);
    if (!items.length) return;
    const index = items.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? (index + 1) % items.length : (index <= 0 ? items.length - 1 : index - 1);
    items[next].focus();
  };

  const toggleProps = {
    ref: toggleRef,
    type: 'button',
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': menuId,
    onClick: (e) => {
      e.stopPropagation();
      setOpen((value) => !value);
    },
    onKeyDown: (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => focusableItems(menuRef.current)[0]?.focus());
      }
    },
  };

  return (
    <DropdownContext.Provider value={{ close, closeOnSelect }}>
      <div ref={rootRef} className={cx(styles.dropdown, className)}>
        {renderToggle(toggleProps)}
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          hidden={!open}
          onKeyDown={handleMenuKeyDown}
          className={cx(styles.menu, align === 'end' && styles.end, menuClassName)}
        >
          {children}
        </div>
      </div>
    </DropdownContext.Provider>
  );
};

// A menu entry: a link when `href` is given, else a button.
//   icon: Font Awesome icon name ("fa-pen"), danger: red text,
//   active: highlighted (current choice), disabled: greyed, not clickable
const Item = ({ href, icon, danger = false, active = false, disabled = false, onClick, className, children, ...rest }) => {
  const { close, closeOnSelect } = useContext(DropdownContext);
  const classes = cx(styles.item, danger && styles.danger, active && styles.active, disabled && styles.disabled, className);
  const content = (
    <>
      {icon && <i className={`fa-solid ${icon} fa-fw`} aria-hidden="true"></i>}
      {children}
    </>
  );

  if (disabled) {
    return (
      <span role="menuitem" aria-disabled="true" className={classes} {...rest}>
        {content}
      </span>
    );
  }

  const handleClick = (e) => {
    onClick?.(e);
    if (closeOnSelect) close();
  };

  if (href) {
    return (
      <a role="menuitem" href={href} className={classes} onClick={handleClick} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" role="menuitem" className={classes} onClick={handleClick} {...rest}>
      {content}
    </button>
  );
};

const Divider = () => <hr className={styles.divider} />;

Dropdown.Item = Item;
Dropdown.Divider = Divider;

export default Dropdown;
