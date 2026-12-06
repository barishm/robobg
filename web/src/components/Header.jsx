import { NavLink, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logOut } from 'src/app/redux/authSlice';
import { setLanguage } from 'src/app/redux/languageSlice';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import UserMenu from 'src/components/UserMenu';
import HeaderSearch from 'src/components/HeaderSearch';
import BrandLogo from 'src/components/BrandLogo';
import {
  useGetCurrentUserQuery,
  useUploadProfilePictureMutation,
  useDeleteProfilePictureMutation,
} from 'src/app/services/userApiSlice';

const NAV_ITEMS = [
  { to: '/', end: true, en: 'Home', bg: 'Начало' },
  { to: '/offers', en: 'Offers', bg: 'Оферти' },
  { to: '/robots', en: 'All Robots', bg: 'Всички роботи' },
  { to: '/consumables', en: 'Consumables', bg: 'Консумативи' },
  { to: '/compare', en: 'Compare', bg: 'Сравни' },
];

// Flag and profile picture share one size so they line up.
const HEADER_AVATAR_SIZE = 30;

const FLAGS = {
  bg: { src: '/images/bulgaria.png', alt: 'Български' },
  en: { src: '/images/united-kingdom.png', alt: 'English' },
};

const LanguageMenu = ({ className = '', lang, onChange }) => {
  const flag = FLAGS[lang] ?? FLAGS.bg;
  return (
    <div className={`dropdown ${className}`}>
      <button
        className="header-icon-btn dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        aria-label={flag.alt}
      >
        <img className="header-flag" src={flag.src} alt={flag.alt} width={HEADER_AVATAR_SIZE} height={HEADER_AVATAR_SIZE} />
      </button>
      <ul className="dropdown-menu dropdown-menu-end">
        {Object.entries(FLAGS).map(([code, f]) => (
          <li key={code}>
            <button className={`dropdown-item d-flex align-items-center gap-2 ${lang === code ? 'active' : ''}`} onClick={() => onChange(code)}>
              <img src={f.src} alt="" width="18" height="18" />
              {f.alt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Header = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { username, accessToken } = useSelector((state) => state.auth);
  const lang = useSelector((state) => state.language.lang);

  const handleChangeLanguage = (language) => {
    i18next.changeLanguage(language);
    dispatch(setLanguage(language));
  };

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
    toggleAvatarSize: HEADER_AVATAR_SIZE,
    onChangePicture: changeProfilePicture,
    onRemovePicture: removeProfilePicture,
    onSignOut: () => dispatch(logOut()),
  };

  const closeCollapse = () => {
    const navbar = document.getElementById('navbarSupportedContent');
    if (navbar?.classList.contains('show')) {
      navbar.classList.remove('show');
      // Keep the menu button in sync (shows the bars icon again)
      const toggler = document.querySelector('[data-bs-target="#navbarSupportedContent"]');
      toggler?.classList.add('collapsed');
      toggler?.setAttribute('aria-expanded', 'false');
    }
  };

  // Logged-out visitors get no sign-in button; /login is reached by URL only.
  const account = () => (username ? <UserMenu {...userMenuProps} /> : null);

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <Link className="navbar-brand header-brand" to="/" onClick={closeCollapse}>
            <BrandLogo size={40} />
          </Link>
          <span className="header-divider d-none d-lg-block" aria-hidden="true" />

          {/* Mobile: account, language and menu toggle stay visible */}
          <div className="d-flex d-lg-none align-items-center gap-2 ms-auto">
            {account()}
            <LanguageMenu lang={lang} onChange={handleChangeLanguage} />
            <button
              className="navbar-toggler header-menu-toggler collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav header-nav">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => `nav-link header-nav-link ${isActive ? 'active' : ''}`}
                    onClick={closeCollapse}
                  >
                    {item[lang] ?? item.bg}
                  </NavLink>
                </li>
              ))}
            </ul>

            <HeaderSearch className="ms-lg-auto" onNavigate={closeCollapse} />

            <span className="header-divider d-none d-lg-block" aria-hidden="true" />
            <div className="d-none d-lg-flex align-items-center gap-2">
              {account()}
              <LanguageMenu lang={lang} onChange={handleChangeLanguage} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
