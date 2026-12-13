import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ActionsMenu from 'src/components/ActionsMenu/ActionsMenu';
import Avatar from 'src/components/Avatar/Avatar';
import Card from 'src/components/Card/Card';
import cx from 'src/utils/cx';
import styles from './OfferCard.module.css';
import { renderOfferText } from './offerTextMarkup';
import { formatRelativeTime, hostnameOf, normalizeUrl } from './offerUtils';

const COLLAPSED_LINES = 7;

// Link preview card: image on top, then a grey footer with the URL's domain
// (e.g. "AMAZON.DE") and the title, the whole card opening the URL. An offer
// can also have just an image (no URL): then it's shown without the footer
// and isn't clickable.
const LinkPreview = ({ link }) => {
  if (!link?.url && !link?.title && !link?.image) return null;
  const domain = link.url ? hostnameOf(link.url) : '';
  const Wrapper = link.url ? 'a' : 'div';
  const linkProps = link.url ? { href: normalizeUrl(link.url), target: '_blank', rel: 'noreferrer' } : {};
  return (
    <Wrapper {...linkProps} className={styles.preview}>
      {link.image && <img src={link.image} alt="" className={styles.previewImage} />}
      {(domain || link.title) && (
        <div className={styles.previewFooter}>
          {domain && <div className={styles.previewDomain}>{domain}</div>}
          {link.title && <div className={styles.previewTitle}>{link.title}</div>}
        </div>
      )}
    </Wrapper>
  );
};

// Shows the first 7 lines of the offer; when there is more, an arrow button
// expands it to the full text (and collapses it again).
const CollapsibleText = ({ text, children }) => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || expanded) return undefined;
    const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, expanded]);

  return (
    <>
      <div
        ref={ref}
        className={cx(styles.text, !expanded && styles.clamped)}
        style={{ '--offer-lines': COLLAPSED_LINES }}
      >
        {children}
      </div>
      {(overflowing || expanded) && (
        <button
          type="button"
          className={styles.toggleMore}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? t('showLess') : t('showMore')}
          <i className={`fa-solid ${expanded ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true"></i>
        </button>
      )}
    </>
  );
};

export const OfferCard = ({
  offer,
  robots,
  consumables,
  isAdmin,
  onRequestEdit,
  onRequestDelete,
  collapsible = true,
  clickable = true,
}) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const time = offer.createdAt ? formatRelativeTime(offer.createdAt, i18n) : '';
  const renderedText = renderOfferText(offer.text, robots, consumables);
  const offerUrl = offer.id ? `/offers/${offer.id}` : null;
  const isClickable = clickable && Boolean(offerUrl);

  // Clicking anywhere on the card opens the offer's page, except on things
  // that do something themselves (links, hashtags, buttons, Show more, the
  // link preview) or when the click ends a text selection. Ctrl/Cmd/middle
  // click opens it in a new tab, like a normal link.
  const handleCardClick = (e) => {
    if (!isClickable) return;
    if (e.target.closest('a, button, input, textarea, select, label, [role="button"], [role="menu"]')) return;
    if (window.getSelection()?.toString()) return;
    if (e.ctrlKey || e.metaKey || e.button === 1) {
      window.open(offerUrl, '_blank', 'noopener');
    } else {
      navigate(offerUrl);
    }
  };

  return (
    <Card
      interactive={isClickable}
      className={styles.card}
      onClick={handleCardClick}
      onAuxClick={(e) => e.button === 1 && handleCardClick(e)}
    >
      {isAdmin && onRequestDelete && (
        <ActionsMenu
          className={styles.actions}
          items={[
            { label: t('Edit'), icon: 'fa-pen', onClick: () => onRequestEdit(offer) },
            { label: t('Delete'), icon: 'fa-trash', danger: true, onClick: () => onRequestDelete(offer.id) },
          ]}
        />
      )}
      <Card.Body className={styles.body}>
        <div className={styles.authorRow}>
          {offer.author && <Avatar className={styles.avatar} src={offer.author.image} alt={offer.author.username} />}
          <div className={styles.authorMeta}>
            {offer.author && <span className={styles.authorName}>{offer.author.username}</span>}
            {offer.id ? (
              <Link to={`/offers/${offer.id}`} className={styles.time}>
                {time}
              </Link>
            ) : (
              <span className={styles.timeStatic}>{time}</span>
            )}
          </div>
        </div>
        {offer.text &&
          (collapsible ? (
            <CollapsibleText text={offer.text}>{renderedText}</CollapsibleText>
          ) : (
            <div className={styles.text}>{renderedText}</div>
          ))}
      </Card.Body>
      <LinkPreview link={offer.link} />
    </Card>
  );
};

// The whole offer as it will look once posted: author, title, text and link.
// The label defaults to English, like the rest of the create/edit UI.
export const OfferPreview = ({ offer, robots, consumables, label = 'Preview' }) => (
  <>
    <div className={styles.previewLabel}>{label}</div>
    <OfferCard
      offer={offer}
      robots={robots}
      consumables={consumables}
      isAdmin={false}
      clickable={false}
    />
  </>
);
