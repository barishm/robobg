import Dropdown from 'src/components/Dropdown/Dropdown';
import cx from 'src/utils/cx';
import styles from './ActionsMenu.module.css';

// Three vertical dots that open a dropdown of admin actions (change image,
// edit, delete...).
//
// items: [{ label, icon, onClick, danger }]
// placement: "corner" pins the menu to the top-right of its positioned parent
// from md up. On phones the button stays where it is in the layout, and the
// list lines up with the parent's right edge so it always fits the screen.
const ActionsMenu = ({ items, placement, className }) => (
  <Dropdown
    align="end"
    className={cx(placement === 'corner' && styles.corner, className)}
    renderToggle={(toggleProps) => (
      <button {...toggleProps} className={styles.toggle} aria-label="Actions" title="Actions">
        <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
      </button>
    )}
  >
    {items.map(({ label, icon, onClick, danger }) => (
      <Dropdown.Item key={label} icon={icon} danger={danger} onClick={onClick}>
        {label}
      </Dropdown.Item>
    ))}
  </Dropdown>
);

export default ActionsMenu;
