import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Dropdown from 'src/components/Dropdown/Dropdown';
import Avatar from 'src/components/Avatar/Avatar';
import Button from 'src/components/Button/Button';
import toggle from '../Header/HeaderMenuToggle.module.css';
import styles from './UserMenu.module.css';

const UserMenu = ({ username, profilePicture, onChangePicture, onRemovePicture, onSignOut }) => {
  const { t } = useTranslation();
  const fileInputRef = useRef(null);

  const openFilePicker = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    // Reset so picking the same file again still fires onChange.
    e.target.value = '';
    if (file) onChangePicture(file);
  };

  const pictureLabel = profilePicture ? t('changeProfilePicture') : t('addProfilePicture');

  return (
    // Clicks inside (change/remove picture) keep the menu open
    <Dropdown
      align="end"
      closeOnSelect={false}
      menuClassName={styles.userMenu}
      renderToggle={(toggleProps) => (
        <button {...toggleProps} className={toggle.iconButton} aria-label={t('userMenu')}>
          <Avatar src={profilePicture} alt={username} size="sm" tone="inverse" />
          <span className={toggle.caret} aria-hidden="true" />
        </button>
      )}
    >
      <div className={styles.profile}>
        <button
          type="button"
          className={styles.avatarButton}
          onClick={openFilePicker}
          title={pictureLabel}
          aria-label={pictureLabel}
        >
          <Avatar src={profilePicture} alt={username} size="lg" />
          <span className={styles.cameraBadge}>
            <i className="fa-solid fa-camera"></i>
          </span>
        </button>
        <div className={styles.profileText}>
          <span className={styles.username}>@{username}</span>
          <div className={styles.profileActions}>
            <Button variant="link" size="sm" onClick={openFilePicker}>
              {profilePicture ? t('change') : t('addProfilePicture')}
            </Button>
            {profilePicture && (
              <Button variant="link" size="sm" className={styles.removeLink} onClick={onRemovePicture}>
                {t('remove')}
              </Button>
            )}
          </div>
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileChange} />
      </div>
      <Dropdown.Divider />
      <Dropdown.Item icon="fa-right-from-bracket" onClick={onSignOut}>
        {t('signOut')}
      </Dropdown.Item>
    </Dropdown>
  );
};

export default UserMenu;
