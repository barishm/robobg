import Dropdown from 'src/components/Dropdown/Dropdown';
import toggle from '../Header/HeaderMenuToggle.module.css';
import styles from './LanguageMenu.module.css';

// Flag and profile picture share one size so they line up.
export const HEADER_AVATAR_SIZE = 30;

const FLAGS = {
  bg: { src: '/images/bulgaria.png', alt: 'Български' },
  en: { src: '/images/united-kingdom.png', alt: 'English' },
};

const LanguageMenu = ({ lang, onChange }) => {
  const flag = FLAGS[lang] ?? FLAGS.bg;
  return (
    <Dropdown
      align="end"
      renderToggle={(toggleProps) => (
        <button {...toggleProps} className={toggle.iconButton} aria-label={flag.alt}>
          <img className={styles.flag} src={flag.src} alt={flag.alt} width={HEADER_AVATAR_SIZE} height={HEADER_AVATAR_SIZE} />
          <span className={toggle.caret} aria-hidden="true" />
        </button>
      )}
    >
      {Object.entries(FLAGS).map(([code, f]) => (
        <Dropdown.Item key={code} active={lang === code} onClick={() => onChange(code)}>
          <img src={f.src} alt="" width="18" height="18" />
          {f.alt}
        </Dropdown.Item>
      ))}
    </Dropdown>
  );
};

export default LanguageMenu;
