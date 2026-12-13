import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useTranslation } from 'react-i18next';
import Loading from 'src/components/Loading/Loading';
import Error from 'src/components/Error/Error';
import ProductCard, { ProductGrid } from 'src/components/ProductCard/ProductCard';
import PriceLinksDropdown from 'src/components/PriceLinksDropdown/PriceLinksDropdown';
import styles from './Bests.module.css';

const Bests = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetAllRobotsQuery();

  const details = (robotId) => {
    navigate('/robots/' + robotId);
  };

  if (isError) {
    return <Error />;
  }

  return (
    <div>
      <h3 className={styles.heading}>
        {t('robots.best')}
      </h3>
      {isLoading ? (
        <Loading />
      ) : data ? (
        <ProductGrid>
          {data
            .filter((item) => item.bests)
            .sort((a, b) => a.bests - b.bests)
            .map((item) => (
              <ProductCard
                key={item.id}
                image={item.image}
                title={item.model}
                onOpen={() => details(item.id)}
                footer={
                  <>
                    <PriceLinksDropdown
                      links={item.purchaseLinks}
                      compactLabel={t('price')}
                    />
                    <div className={styles.qnaCount}>
                      <i className="fa-regular fa-comments fa-sm" aria-hidden="true"></i>{' '}
                      <span>{item.qnaCount ?? 0}</span>
                    </div>
                  </>
                }
              />
            ))}
        </ProductGrid>
      ) : null}
    </div>
  );
};
export default Bests;
