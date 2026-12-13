import { useTranslation } from 'react-i18next';
import { useGetOfferCategoriesQuery } from 'src/app/services/offerApiSlice';
import { categoryColor } from 'src/features/home-page-feature/categoryColors';
import FilterPanel, { FilterList } from 'src/components/FilterPanel/FilterPanel';
import Button from 'src/components/Button/Button';
import Checkbox from 'src/components/Checkbox/Checkbox';
import styles from './OfferCategoryFilters.module.css';

const sameCategory = (a, b) => a.toLowerCase() === b.toLowerCase();

// Checkbox list of all offer categories (hashtags) with their offer counts.
// Shown as a card on the right on large screens and in a drawer (opened
// by the Filters button) on small ones, like the All Robots filters.
const OfferCategoryFilters = ({ selected, onChange, drawerOpen, onDrawerClose }) => {
  const { t } = useTranslation();
  const { data: categories = [], isLoading } = useGetOfferCategoriesQuery();

  // A selected category from the URL that no offer uses anymore still shows,
  // so it can be unchecked.
  const missing = selected
    .filter((name) => !categories.some((category) => sameCategory(category.name, name)))
    .map((name) => ({ name, count: 0 }));
  const options = [...categories, ...missing];

  const isChecked = (name) => selected.some((value) => sameCategory(value, name));

  const toggle = (name, checked) => {
    onChange(checked ? [...selected, name] : selected.filter((value) => !sameCategory(value, name)));
  };

  const renderList = (idSuffix) => (
    <>
      <div className={styles.header}>
        <span>{t('categories')}</span>
        {selected.length > 0 && (
          <Button variant="text" size="sm" onClick={() => onChange([])}>
            {t('clearAll')}
          </Button>
        )}
      </div>
      <FilterList maxHeight="lg">
        {isLoading ? (
          <span className={styles.muted}>…</span>
        ) : options.length === 0 ? (
          <span className={styles.muted}>{t('noCategoriesYet')}</span>
        ) : (
          options.map((category) => (
            <Checkbox
              key={category.name}
              id={`offerCategory${idSuffix}-${category.name}`}
              checked={isChecked(category.name)}
              onChange={(e) => toggle(category.name, e.target.checked)}
              label={
                <>
                  {/* Category colors are computed per name at runtime */}
                  <span className={styles.name} style={{ color: categoryColor(category.name) }}>
                    #{category.name}
                  </span>{' '}
                  <span className={styles.count}>({category.count})</span>
                </>
              }
            />
          ))
        )}
      </FilterList>
    </>
  );

  return (
    <FilterPanel
      title={t('filters')}
      applyLabel={t('apply')}
      drawerOpen={drawerOpen}
      onDrawerClose={onDrawerClose}
      renderFilters={renderList}
    />
  );
};

export default OfferCategoryFilters;
