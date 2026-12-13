import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logOut } from 'src/app/redux/authSlice';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import UserMenu from 'src/components/UserMenu/UserMenu';
import LanguageMenu from 'src/components/LanguageMenu/LanguageMenu';
import HeaderSearch from 'src/components/HeaderSearch/HeaderSearch';
import BrandLogo from 'src/components/BrandLogo/BrandLogo';
import Container from 'src/components/Container/Container';
import {
  useGetCurrentUserQuery,
  useUploadProfilePictureMutation,
  useDeleteProfilePictureMutation,
} from 'src/app/services/userApiSlice';
import cx from 'src/utils/cx';
import styles from './Header.module.css';

// Labels are translation keys
const NAV_ITEMS = [
  { to: '/', end: true, label: 'nav.home' },
  { to: '/offers', label: 'nav.offers' },
  { to: '/robots', label: 'nav.robots' },
  { to: '/consumables', label: 'nav.consumables' },
  { to: '/compare', label: 'nav.compare' },
];

const MENU_ID = 'header-menu';

const Header = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { username, accessToken } = useSelector((state) => state.auth);
  // Mobile menu (below lg the links fold behind the menu button)
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: currentUser } = useGetCurrentUserQuery(accessToken, { skip: !accessToken });
  const profilePicture = currentUser?.profilePicture ?? null;
  const [uploadProfilePicture] = useUploadProfilePictureMutation();
  const [deleteProfilePicture] = useDeleteProfilePictureMutation();

  const changeProfilePicture = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      await uploadProfilePicture({ accessToken, formData }).unwrap();
    } catch {
      toast.error(t('profilePictureError'));
    }
  };

  const removeProfilePicture = async () => {
    try {
      await deleteProfilePicture(accessToken).unwrap();
    } catch {
      toast.error(t('somethingWentWrong'));
    }
  };

  const userMenuProps = {
    username,
    profilePicture,
    onChangePicture: changeProfilePicture,
    onRemovePicture: removeProfilePicture,
    onSignOut: () => dispatch(logOut()),
  };

  const closeMenu = () => setMenuOpen(false);

  // Logged-out visitors get no sign-in button; /login is reached by URL only.
  const accountControls = (
    <>
      {username && <UserMenu {...userMenuProps} />}
      <LanguageMenu lang={i18n.language} onChange={(language) => i18n.changeLanguage(language)} />
    </>
  );

  return (
    <header className={styles.header}>
      <nav>
        <Container className={styles.bar}>
          <Link className={styles.brand} to="/" onClick={closeMenu}>
            <BrandLogo height={38} />
          </Link>
          <span className={cx(styles.divider, styles.desktopOnly)} aria-hidden="true" />

          {/* Mobile: account, language and menu toggle stay visible */}
          <div className={styles.mobileActions}>
            {accountControls}
            <button
              className={styles.menuToggle}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-controls={MENU_ID}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className={cx(styles.menu, menuOpen && styles.menuOpen)} id={MENU_ID}>
            <ul className={styles.nav}>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => cx(styles.navLink, isActive && styles.active)}
                    onClick={closeMenu}
                  >
                    {t(item.label)}
                  </NavLink>
                </li>
              ))}
            </ul>

            <HeaderSearch className={styles.search} onNavigate={closeMenu} />

            <span className={cx(styles.divider, styles.desktopOnly)} aria-hidden="true" />
            <div className={styles.desktopActions}>{accountControls}</div>
          </div>
        </Container>
      </nav>
    </header>
  );
};

export default Header;
