import cx from 'src/utils/cx';
import styles from './Tabs.module.css';

// Row of tabs (underlined strip, active tab raised).
//   items: [{ value, label }], value: active tab, onChange(value)
const Tabs = ({ items, value, onChange, className }) => (
  <div role="tablist" className={cx(styles.tabs, className)}>
    {items.map((item) => {
      const active = item.value === value;
      return (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={active}
          className={cx(styles.tab, active && styles.active)}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      );
    })}
  </div>
);

export default Tabs;
