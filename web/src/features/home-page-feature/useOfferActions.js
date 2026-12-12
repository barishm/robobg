import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useDeleteOfferMutation } from 'src/app/services/offerApiSlice';

// Edit/delete actions of an offer's menu, shared by the offers list and the
// offer page. Edit opens the edit page. Delete first asks for confirmation:
// offerIdToDelete is the offer waiting for it.
const useOfferActions = ({ onDeleted } = {}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { accessToken } = useSelector((state) => state.auth);
  const [deleteOffer, { isLoading: isDeleting }] = useDeleteOfferMutation();
  const [offerIdToDelete, setOfferIdToDelete] = useState(null);

  const handleDelete = async () => {
    if (offerIdToDelete == null) return;
    try {
      await deleteOffer({ id: offerIdToDelete, accessToken }).unwrap();
      setOfferIdToDelete(null);
      onDeleted?.(offerIdToDelete);
    } catch {
      toast.error(t('somethingWentWrong'));
    }
  };

  return {
    requestEdit: (offer) => navigate(`/offers/${offer.id}/edit`),
    offerIdToDelete,
    requestDelete: setOfferIdToDelete,
    cancelDelete: () => setOfferIdToDelete(null),
    handleDelete,
    isDeleting,
  };
};

export default useOfferActions;
