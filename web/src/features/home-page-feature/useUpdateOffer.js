import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useUpdateOfferMutation } from 'src/app/services/offerApiSlice';
import { dataUrlToBlob, normalizeUrl } from './offerUtils';

// Saves an edited offer. updateOffer resolves to whether it was saved.
const useUpdateOffer = () => {
  const { t } = useTranslation();
  const { accessToken } = useSelector((state) => state.auth);
  const [sendUpdate, { isLoading: isSaving }] = useUpdateOfferMutation();

  const updateOffer = async (id, composedText, linkDraft) => {
    const url = linkDraft.url.trim();
    const formData = new FormData();
    if (composedText) formData.append('text', composedText);
    if (url) formData.append('linkUrl', normalizeUrl(url));
    if (linkDraft.title.trim()) formData.append('linkTitle', linkDraft.title.trim());
    // A data URL is a newly picked image; an empty one means the old image was removed
    if (linkDraft.image.startsWith('data:')) {
      formData.append('linkImage', await dataUrlToBlob(linkDraft.image), 'link.jpg');
    } else if (!linkDraft.image) {
      formData.append('removeLinkImage', 'true');
    }

    try {
      await sendUpdate({ id, accessToken, formData }).unwrap();
      return true;
    } catch {
      toast.error(t('somethingWentWrong'));
      return false;
    }
  };

  return { updateOffer, isSaving };
};

export default useUpdateOffer;
