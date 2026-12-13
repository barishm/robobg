import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useGetAllConsumablesQuery } from 'src/app/services/consumableApiSlice';
import { useGetOffersQuery, useCreateOfferMutation } from 'src/app/services/offerApiSlice';
import { useGetCurrentUserQuery } from 'src/app/services/userApiSlice';
import Pagination from 'src/components/Pagination/Pagination';
import Loading from 'src/components/Loading/Loading';
import Button from 'src/components/Button/Button';
import ConfirmBar from 'src/components/ConfirmBar/ConfirmBar';
import Input from 'src/components/Input/Input';
import cx from 'src/utils/cx';
import styles from './Offers.module.css';
import { composeOfferText } from './offerTextMarkup';
import { OfferCard, OfferPreview } from './OfferCard';
import { LinkFields, OfferTextEditor } from './OfferEditor';
import useOfferActions from './useOfferActions';
import { EMPTY_LINK, OFFERS_PER_PAGE, dataUrlToBlob, normalizeUrl, useRelativeTimeTick } from './offerUtils';

// The offers feed with the admin composer and pagination. Used on the Home
// page and, with categories and headerExtra (the Filters button), on the
// Offers page.
const Offers = ({ categories = [], headerExtra = null }) => {
  const { t } = useTranslation();
  const { username, role, accessToken } = useSelector((state) => state.auth);
  const isAdmin = role === 'ADMIN' || role === 'MODERATOR';

  // The page lives in the URL (?page=2), so coming back from an offer's own
  // page lands on the same page of the list.
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(0, (parseInt(searchParams.get('page'), 10) || 1) - 1);
  const setPage = (nextPage) => {
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params);
        if (nextPage > 0) next.set('page', String(nextPage + 1));
        else next.delete('page');
        return next;
      },
      { replace: false }
    );
  };

  const { data: robots } = useGetAllRobotsQuery();
  const { data: consumables } = useGetAllConsumablesQuery();
  const { data: offersPage, isLoading, isFetching } = useGetOffersQuery({
    page,
    size: OFFERS_PER_PAGE,
    categories,
  });
  const offers = offersPage?.content ?? [];
  const { data: currentUser } = useGetCurrentUserQuery(accessToken, { skip: !accessToken || !isAdmin });
  const [createOffer, { isLoading: isPosting }] = useCreateOfferMutation();
  const { requestEdit, offerIdToDelete, requestDelete, cancelDelete, handleDelete, isDeleting } = useOfferActions();

  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [linkDraft, setLinkDraft] = useState(EMPTY_LINK);
  const [linkOpen, setLinkOpen] = useState(false);

  useRelativeTimeTick();

  // A page that no longer exists (e.g. its last offer was deleted, or an old
  // ?page= link) goes to the last page that does.
  useEffect(() => {
    if (!offersPage || isFetching) return;
    if (offersPage.content.length === 0 && page > 0) {
      setPage(Math.max(0, offersPage.totalPages - 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offersPage, isFetching, page]);

  const composedText = composeOfferText(title, text);
  // The link counts once it has a URL or an image (a title alone isn't a link)
  const link =
    linkDraft.url.trim() || linkDraft.image
      ? {
          title: linkDraft.title.trim(),
          url: normalizeUrl(linkDraft.url),
          image: linkDraft.image || null,
        }
      : null;
  const canPost = Boolean(composedText || link);

  const removeLink = () => {
    setLinkDraft(EMPTY_LINK);
    setLinkOpen(false);
  };

  const resetForm = () => {
    setTitle('');
    setText('');
    removeLink();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canPost || isPosting) return;

    const formData = new FormData();
    if (composedText) formData.append('text', composedText);
    if (link) {
      formData.append('linkUrl', link.url);
      if (link.title) formData.append('linkTitle', link.title);
      if (link.image) formData.append('linkImage', await dataUrlToBlob(link.image), 'link.jpg');
    }

    try {
      await createOffer({ accessToken, formData }).unwrap();
      resetForm();
      // The new offer is the newest, so it's on the first page
      setPage(0);
    } catch {
      toast.error(t('somethingWentWrong'));
    }
  };

  const previewOffer = {
    text: composedText,
    link,
    author: { username, image: currentUser?.profilePicture ?? null },
    createdAt: new Date().toISOString(),
  };
  const cardProps = { robots, consumables };

  return (
    <div className={styles.feed}>
      <h3 className={styles.heading}>{t('offers')}</h3>
      {headerExtra}

      {isAdmin && (
        <form onSubmit={handleSubmit} className={styles.composer}>
          <div className={styles.composerBox}>
            <Input
              type="text"
              className={styles.titleInput}
              placeholder="Title"
              aria-label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <OfferTextEditor
              className={styles.editor}
              rows={4}
              placeholder="Write an offer..."
              value={text}
              onChange={setText}
            />

            <div className={styles.linkRow}>
              <Button
                variant="light"
                size="sm"
                className={styles.addLink}
                aria-expanded={linkOpen}
                aria-controls="offerLinkSection"
                onClick={() => setLinkOpen((open) => !open)}
              >
                <i className="fa-solid fa-link" aria-hidden="true"></i>
                {link ? 'Edit link' : 'Add link'}
              </Button>

              {link && (
                <span className={styles.linkChip}>
                  <span className={styles.linkLabel}>{link.title || link.url || 'Image'}</span>
                  <Button
                    variant="light"
                    size="sm"
                    shape="circle"
                    className={styles.removeLink}
                    aria-label="Remove"
                    onClick={removeLink}
                  >
                    <i className="fa-solid fa-xmark fa-2xs" aria-hidden="true"></i>
                  </Button>
                </span>
              )}
            </div>

            {linkOpen && (
              // Enter in these fields must not post the offer half-finished
              <div
                id="offerLinkSection"
                className={styles.linkSection}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault();
                }}
              >
                <LinkFields draft={linkDraft} setDraft={setLinkDraft} idPrefix="offerLink" autoFocus />
              </div>
            )}
          </div>

          {canPost && (
            <div className={styles.preview}>
              <OfferPreview offer={previewOffer} label={t('preview')} {...cardProps} />
            </div>
          )}

          <Button type="submit" disabled={!canPost || isPosting}>
            Post
          </Button>
        </form>
      )}

      {isLoading ? (
        <Loading />
      ) : offers.length === 0 ? (
        <div className={styles.empty}>{t('noOffersYet')}</div>
      ) : (
        <div className={cx(styles.list, isFetching && styles.fetching)}>
          {offers.map((offer) => (
            <Fragment key={offer.id}>
              {offerIdToDelete === offer.id && (
                <ConfirmBar
                  message="Are you sure you want to delete this offer?"
                  busy={isDeleting}
                  onConfirm={handleDelete}
                  onCancel={cancelDelete}
                />
              )}
              <OfferCard
                offer={offer}
                isAdmin={isAdmin}
                onRequestEdit={requestEdit}
                onRequestDelete={requestDelete}
                {...cardProps}
              />
            </Fragment>
          ))}
        </div>
      )}

      <Pagination Page={page} setPage={setPage} totalPages={offersPage?.totalPages ?? 0} />
    </div>
  );
};

export default Offers;
