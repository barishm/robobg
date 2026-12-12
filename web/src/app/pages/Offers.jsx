import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import OffersFeed from 'src/features/home-page-feature/Offers';
import OfferCategoryFilters from 'src/features/offers-page-feature/OfferCategoryFilters';
import { categoryColor } from 'src/features/home-page-feature/categoryColors';
import SidebarLayout from 'src/components/ui/SidebarLayout/SidebarLayout';
import Button from 'src/components/ui/Button/Button';
import Badge from 'src/components/ui/Badge/Badge';
import CloseButton from 'src/components/ui/CloseButton/CloseButton';
import styles from './Offers.module.css';

// All offers, filterable by category (hashtag). The selected categories live
// in the URL (/offers?category=Dog&category=Cat), so clicking a hashtag in an
// offer opens this page already filtered.
const Offers = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const categoryParams = searchParams.getAll('category').join('\n');
  const categories = useMemo(() => (categoryParams ? categoryParams.split('\n') : []), [categoryParams]);

  // Changing the filter starts again from the first page
  const setCategories = (next) => {
    setSearchParams((params) => {
      const updated = new URLSearchParams(params);
      updated.delete('category');
      updated.delete('page');
      next.forEach((category) => updated.append('category', category));
      return updated;
    });
  };

  const headerExtra = (
    <div className={styles.headerExtra}>
      <Button className={styles.filtersButton} onClick={() => setFiltersOpen(true)} aria-controls="offerFilters">
        <i className="fa-solid fa-filter fa-sm"></i>&nbsp; {t('filters')}
      </Button>
      {categories.length > 0 && (
        <div className={styles.chips}>
          {categories.map((category) => (
            <Badge key={category} pill color={categoryColor(category)}>
              #{category}
              <CloseButton
                tone="light"
                size="sm"
                aria-label={`Remove #${category}`}
                onClick={() => setCategories(categories.filter((value) => value !== category))}
              />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <SidebarLayout
      sidebar={
        <OfferCategoryFilters
          selected={categories}
          onChange={setCategories}
          drawerOpen={filtersOpen}
          onDrawerClose={() => setFiltersOpen(false)}
        />
      }
    >
      <OffersFeed categories={categories} headerExtra={headerExtra} />
    </SidebarLayout>
  );
};

export default Offers;

