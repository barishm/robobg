import Drawer from 'src/components/ui/Drawer/Drawer';
import Card from 'src/components/ui/Card/Card';
import Button from 'src/components/ui/Button/Button';
import styles from './FilterPanel.module.css';

// Filters shown as a card in the sidebar from the lg breakpoint, and in a
// drawer (opened by the page's Filters button) on smaller screens.
//   renderFilters(idSuffix): the filter fields; idSuffix keeps input ids
//   unique between the drawer and the card copies
const FilterPanel = ({ title, applyLabel, drawerOpen, onDrawerClose, renderFilters }) => (
  <>
    <Drawer open={drawerOpen} onClose={onDrawerClose} title={title}>
      {renderFilters('M')}
      <Button className={styles.apply} onClick={onDrawerClose}>
        {applyLabel}
      </Button>
    </Drawer>
    <Card className={styles.card}>
      <Card.Header>
        <h5 className={styles.title}>
          <i className="fa-solid fa-filter fa-sm"></i> {title}
        </h5>
      </Card.Header>
      <Card.Body className={styles.body}>{renderFilters('')}</Card.Body>
    </Card>
  </>
);

// Scrollable bordered box for long checkbox lists
export const FilterList = ({ maxHeight = 'md', children }) => (
  <Card className={maxHeight === 'lg' ? styles.listTall : styles.list}>{children}</Card>
);

export default FilterPanel;
