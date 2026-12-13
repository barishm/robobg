import { useNavigate } from 'react-router-dom';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useSelector } from 'react-redux';
import { useState, useMemo } from 'react';

import PopularComparisons from 'src/components/PopularComparisons/PopularComparisons';
import Loading from 'src/components/Loading/Loading';
import Error from 'src/components/Error/Error';
import RobotFilters from 'src/features/robots-page-feature/RobotFilters';
import Pagination from 'src/components/Pagination/Pagination';
import ProductCard, { ProductGrid } from 'src/components/ProductCard/ProductCard';
import PriceLinksDropdown from 'src/components/PriceLinksDropdown/PriceLinksDropdown';
import SidebarLayout from 'src/components/SidebarLayout/SidebarLayout';
import Button from 'src/components/Button/Button';

import { DEFAULT_ENTITIES_PER_PAGE } from 'src/constants';
import usePagination from 'src/hooks/usePagination';
import useRobotFilters from 'src/hooks/useRobotFilters';
import { useTranslation } from "react-i18next";
import styles from './SidebarWidgets.module.css';
import cardStyles from './ListCards.module.css';

const Robots = () => {
  const [Model, setModel] = useState('');
  const [Brands, setBrands] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { role } = useSelector((state) => state.auth);

  const { t } = useTranslation()
  const navigate = useNavigate();

  const { data = [], isLoading, isError } = useGetAllRobotsQuery();

  const filterOptions = useMemo(() => ({ Model, Brands }), [Model, Brands]);

  const availableBrands = useMemo(() => {
    const brandMap = new Map();

    data.forEach((robot) => {
      const brand = robot.brand?.trim();
      if (!brand) return;
      brandMap.set(brand, (brandMap.get(brand) || 0) + 1);
    });

    return Array.from(brandMap.entries()).map(([brand, count], index) => ({
      id: index + 1,
      brand,
      count,
    }));
  }, [data]);

  const filteredRobots = useRobotFilters(data, filterOptions, isLoading);
  const { page, setPage, paginatedData: paginatedRobots, totalPages } = usePagination(filteredRobots, DEFAULT_ENTITIES_PER_PAGE);

  const details = (id) => navigate('/robots/' + id);

  if (isError) return <Error />;

  const sidebar = (
    <>
      <RobotFilters
        Model={Model}
        setPage={setPage}
        setModel={setModel}
        setBrands={setBrands}
        Brands={Brands}
        availableBrands={availableBrands}
        drawerOpen={filtersOpen}
        onDrawerClose={() => setFiltersOpen(false)}
      />
      <div className={styles.desktopOnly}>
        <PopularComparisons />
      </div>
    </>
  );

  return (
    <SidebarLayout sidebar={sidebar}>
      <h3 className={styles.pageTitle}>
        {t('robots.all')}
      </h3>
      <div className={styles.titleActions}>
        <Button className={styles.mobileOnly} onClick={() => setFiltersOpen(true)}>
          <i className="fa-solid fa-filter fa-sm"></i>&nbsp; {t('filters')}
        </Button>
        {(role === "ADMIN" || role === "MODERATOR") && (
          <Button variant="success" onClick={() => navigate("/robots/new")}>
            <i className="fa-solid fa-plus fa-sm"></i>&nbsp;
            {t('Create')}
          </Button>
        )}
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <ProductGrid>
          {paginatedRobots.map((item) => (
            <ProductCard
              key={item.id}
              image={item.image}
              imageAlt="robot"
              title={item.model}
              onOpen={() => details(item.id)}
              footer={
                <>
                  <PriceLinksDropdown links={item.purchaseLinks} compactLabel={t("price")} />
                  <div className={cardStyles.qnaCount}>
                    <i className="fa-regular fa-comments fa-sm"></i>{' '}
                    <span>{item.qnaCount ?? 0}</span>
                  </div>
                </>
              }
            />
          ))}
        </ProductGrid>
      )}
      <Pagination Page={page} setPage={setPage} totalPages={totalPages} />
    </SidebarLayout>
  );
};

export default Robots;
