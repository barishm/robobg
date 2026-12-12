import { lazy, Suspense, useState } from 'react';
import { composeOfferText, splitOfferText } from './offerTextMarkup';
import { OfferPreview } from './OfferCard';
import { readLinkImage } from './offerUtils';
import FormPage from 'src/components/ui/FormPage/FormPage';
import Button from 'src/components/ui/Button/Button';
import Field from 'src/components/ui/Field/Field';
import Input from 'src/components/ui/Input/Input';
import cx from 'src/utils/cx';
import styles from './OfferEditor.module.css';

// The create/edit UI (composer, edit page, toolbar) is English only, whatever the
// site language is.

// The rich text editor (and its library) only loads when an admin opens the
// composer, so visitors don't download it.
const RichTextEditor = lazy(() => import('./RichTextEditor'));

// Offer text field: shows formatting (bold, sizes...) directly instead of
// tags, with a formatting toolbar. value/onChange use the offer markup.
export const OfferTextEditor = ({ value, onChange, rows = 4, placeholder, className = '' }) => (
  <div className={cx(styles.editorFrame, className)}>
    <Suspense
      fallback={
        // Height follows the `rows` prop, so it's computed here
        <div className={styles.editorLoading} style={{ minHeight: `${rows * 1.5 + 3}rem` }}>
          Loading editor…
        </div>
      }
    >
      <RichTextEditor value={value} onChange={onChange} rows={rows} placeholder={placeholder} />
    </Suspense>
  </div>
);

// URL, title and image inputs, shared by the composer and the edit offer page.
// autoFocus puts the cursor in the URL field when the fields appear.
export const LinkFields = ({ draft, setDraft, idPrefix, autoFocus = false }) => {
  const [imageError, setImageError] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);

  const update = (field) => (e) => {
    const { value } = e.target;
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setImageError(false);
      const image = await readLinkImage(file);
      setDraft((current) => ({ ...current, image }));
    } catch {
      setImageError(true);
    }
  };

  const removeImage = () => {
    setDraft((current) => ({ ...current, image: '' }));
    setFileInputKey((key) => key + 1);
  };

  return (
    <>
      <Field label="URL">
        <Input
          id={`${idPrefix}Url`}
          type="text"
          inputMode="url"
          autoFocus={autoFocus}
          placeholder="https://www.example.com/..."
          value={draft.url}
          onChange={update('url')}
        />
      </Field>
      <Field label="Title">
        <Input id={`${idPrefix}Title`} type="text" value={draft.title} onChange={update('title')} />
      </Field>
      <Field label="Image" htmlFor={`${idPrefix}Image`} error={imageError ? 'Could not use this image. Please choose another picture.' : undefined}>
        <div className={styles.imageRow}>
          <Input
            id={`${idPrefix}Image`}
            key={fileInputKey}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {draft.image && (
            <Button variant="outline-danger" onClick={removeImage}>
              Remove
            </Button>
          )}
        </div>
      </Field>
    </>
  );
};

// Edits an existing offer. onSave gets the composed text and the link draft.
export const EditOfferForm = ({ offer, onSave, isSaving, cardProps }) => {
  const initial = splitOfferText(offer.text);
  const [title, setTitle] = useState(initial.title);
  const [text, setText] = useState(initial.body);
  const [linkDraft, setLinkDraft] = useState({
    url: offer.link?.url ?? '',
    title: offer.link?.title ?? '',
    image: offer.link?.image ?? '',
  });

  const composedText = composeOfferText(title, text);
  const canSave = Boolean(composedText || linkDraft.url.trim() || linkDraft.image);

  return (
    <>
      <Input
        className={styles.titleInput}
        type="text"
        placeholder="Title"
        aria-label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <OfferTextEditor className={styles.editorSpaced} rows={6} placeholder="Write an offer..." value={text} onChange={setText} />
      <h6 className={styles.linkHeading}>Link</h6>
      <LinkFields draft={linkDraft} setDraft={setLinkDraft} idPrefix="editOfferLink" />
      <OfferPreview
        offer={{ text: composedText, link: linkDraft, author: offer.author, createdAt: offer.createdAt }}
        {...cardProps}
      />
      <FormPage.Actions>
        <Button disabled={!canSave || isSaving} onClick={() => onSave(composedText, linkDraft)}>
          Save
        </Button>
      </FormPage.Actions>
    </>
  );
};
