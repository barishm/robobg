import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useGetAllConsumablesQuery } from 'src/app/services/consumableApiSlice';
import { useGetOfferByIdQuery } from 'src/app/services/offerApiSlice';
import Loading from 'src/components/Loading';
import Breadcrumb from 'src/components/ui/Breadcrumb/Breadcrumb';
import ConfirmBar from 'src/components/ui/ConfirmBar/ConfirmBar';
import Container from 'src/components/ui/Container/Container';
import { OfferCard } from 'src/features/home-page-feature/OfferCard';
import { offerDisplayTitle } from 'src/features/home-page-feature/offerTextMarkup';
import useOfferActions from 'src/features/home-page-feature/useOfferActions';
import { useRelativeTimeTick } from 'src/features/home-page-feature/offerUtils';
import styles from './Offer.module.css';

// A single offer on its own page: only the offer, no sidebar.
const Offer = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.auth);
  const isAdmin = role === 'ADMIN' || role === 'MODERATOR';

  const { data: robots } = useGetAllRobotsQuery();
  const { data: consumables } = useGetAllConsumablesQuery();
  const { data: offer, isLoading, isError } = useGetOfferByIdQuery({ id });
  const { requestEdit, offerIdToDelete, requestDelete, cancelDelete, handleDelete, isDeleting } = useOfferActions({
    onDeleted: () => navigate('/offers'),
  });

  useRelativeTimeTick();

  const cardProps = { robots, consumables };
  const breadcrumbTitle = offerDisplayTitle(offer) || `#${id}`;

  const breadcrumbItems = [{ label: t('offers'), to: '/offers' }];
  if (offer) breadcrumbItems.push({ label: breadcrumbTitle });

  return (
    <Container className={styles.page}>
      <div className={styles.column}>
        <Breadcrumb items={breadcrumbItems} truncate />

        {offerIdToDelete != null && (
          <ConfirmBar
            message="Are you sure you want to delete this offer?"
            busy={isDeleting}
            onConfirm={handleDelete}
            onCancel={cancelDelete}
          />
        )}

        {isLoading ? (
          <Loading />
        ) : isError || !offer ? (
          <div className={styles.notFound}>{t('offerNotFound')}</div>
        ) : (
          <OfferCard
            offer={offer}
            isAdmin={isAdmin}
            onRequestEdit={requestEdit}
            onRequestDelete={requestDelete}
            collapsible={false}
            clickable={false}
            {...cardProps}
          />
        )}
      </div>
    </Container>
  );
};

export default Offer;
