import { Link } from 'react-router-dom';
import cx from 'src/utils/cx';
import styles from './Breadcrumb.module.css';

// Trail of links ending at the current page.
//   items: [{ label, to }]; the last item is the current page. Items with
//   `to` are links (the last one too, e.g. while the page is loading).
//   truncate: keep one line, cutting a long last item with "…"
const Breadcrumb = ({ items, truncate = false, className }) => (
  <nav aria-label="breadcrumb" className={className}>
    <ol className={cx(styles.list, truncate && styles.truncate)}>
      {items.map((item, index) => {
        const current = index === items.length - 1;
        return (
          <li
            key={`${index}-${item.to ?? item.label}`}
            className={cx(styles.item, current && styles.current)}
            aria-current={current ? 'page' : undefined}
            title={current && truncate && typeof item.label === 'string' ? item.label : undefined}
          >
            {item.to ? <Link to={item.to}>{item.label}</Link> : item.label}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumb;
