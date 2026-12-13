import { useGetAllConsumablesQuery } from "src/app/services/consumableApiSlice";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import Loading from "src/components/Loading/Loading";
import Error from "src/components/Error/Error";
import Pagination from "src/components/Pagination/Pagination";
import PopularComparisons from "src/components/PopularComparisons/PopularComparisons";
import ConsumableFilters from "src/features/consumables-page-feature/ConsumableFilters";
import ProductCard, { ProductGrid } from "src/components/ProductCard/ProductCard";
import SidebarLayout from "src/components/SidebarLayout/SidebarLayout";
import Button from "src/components/Button/Button";
import Badge from "src/components/Badge/Badge";
import { useNavigate, useSearchParams } from 'react-router-dom';
import usePagination from "src/hooks/usePagination";
import { DEFAULT_ENTITIES_PER_PAGE } from "src/constants";
import { discountPercent } from "src/utils/utils";
import cx from "src/utils/cx";
import styles from "./SidebarWidgets.module.css";
import cardStyles from "./ListCards.module.css";

const Consumables = () => {
  const { t } = useTranslation();
  const [filterByModels, setFilterByModels] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { data = [], isLoading, isError } = useGetAllConsumablesQuery();
  const [filteredConsumables, setFilteredConsumables] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { role } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    const modelsParam = searchParams.get("models");
    if (modelsParam) {
      const modelsFromURL = modelsParam.split(",");
      setFilterByModels(modelsFromURL);
    }
  }, []);

  useEffect(() => {
    if (!isLoading && Array.isArray(data)) {
      if (filterByModels.length === 0) {
        setFilteredConsumables(data);
      } else {
        const filtered = data.filter(consumable =>
          consumable.robots.some(robot => filterByModels.includes(robot.model))
        );
        setFilteredConsumables(filtered);
      }
    }
  }, [data, isLoading, filterByModels]);

  const {
    page,
    setPage,
    paginatedData: paginatedEntities,
    totalPages
  } = usePagination(filteredConsumables, DEFAULT_ENTITIES_PER_PAGE);

  const details = (id) => navigate('/consumables/' + id);
  const handleFilterChange = (selectedModels) => {
    setFilterByModels(selectedModels);

    if (selectedModels.length > 0) {
      searchParams.set("models", selectedModels.join(","));
    } else {
      searchParams.delete("models");
    }
    setSearchParams(searchParams);
  };

  if (isError) return <Error />;

  const sidebar = (
    <>
      <ConsumableFilters
        onFilterChange={handleFilterChange}
        selectedModels={filterByModels}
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
        {t("consumable.all")}
      </h3>
      <div className={styles.titleActions}>
        <Button className={cx(styles.mobileOnly, styles.tight)} onClick={() => setFiltersOpen(true)}>
          <i className="fa-solid fa-filter fa-sm"></i>&nbsp;
          {t("filters")}
        </Button>

        {(role === "ADMIN" || role === "MODERATOR") && (
          <Button variant="success" onClick={() => navigate("/consumables/new")}>
            <i className="fa-solid fa-plus fa-sm"></i>&nbsp;
            {t("Create")}
          </Button>
        )}
      </div>
      {isLoading ? (
        <Loading />
      ) : paginatedEntities ? (
        <ProductGrid>
          {paginatedEntities.map((item) => {
            const discountPercentage = discountPercent(item.price, item.promoPrice);
            return (
              <ProductCard
                key={item.id}
                fullHeight
                image={item.images[0]}
                title={item.title}
                onOpen={() => details(item.id)}
                badge={
                  item.promoPrice && discountPercentage > 0 && (
                    <Badge variant="danger">-{discountPercentage}%</Badge>
                  )
                }
                footer={
                  <div className={cardStyles.prices}>
                    {item.promoPrice ? (
                      <>
                        {/* Scratched original price */}
                        <span className={cardStyles.oldPrice}>
                          {item.price} {"EUR"}
                        </span>
                        <h5 className={cardStyles.promoPrice}>
                          {item.promoPrice} {"EUR"}
                        </h5>
                      </>
                    ) : (
                      <h5 className={cardStyles.price}>
                        {item.price} {"EUR"}
                      </h5>
                    )}
                  </div>
                }
              />
            );
          })}
        </ProductGrid>
      ) : null}
      <Pagination Page={page} setPage={setPage} totalPages={totalPages} />
    </SidebarLayout>
  );
};

export default Consumables;
