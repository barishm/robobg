import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import BrandLogo, { RobotVacuumIcon } from 'src/components/BrandLogo';

const TEXT = {
  bg: {
    tagline: 'Ревюта, сравнения и оферти за роботи прахосмукачки и смарт почистване на дома.',
    navigation: 'Навигация',
    useful: 'Полезно',
    about: 'За RoboBG',
    rights: 'Всички права запазени.',
    disclaimer: 'RoboBG може да получава комисиона от партньорски линкове (напр. Amazon, AliExpress и др.).',
    soon: 'Очаквайте скоро',
  },
  en: {
    tagline: 'Reviews, comparisons and offers for robot vacuums and smart home cleaning.',
    navigation: 'Navigation',
    useful: 'Useful',
    about: 'About RoboBG',
    rights: 'All rights reserved.',
    disclaimer: 'RoboBG may earn a commission from affiliate links (e.g. Amazon, AliExpress, etc.).',
    soon: 'Coming soon',
  },
};

// Items without `to` are pages that don't exist yet: shown, but not clickable.
const COLUMNS = [
  {
    key: 'navigation',
    links: [
      { to: '/', end: true, icon: 'fa-solid fa-house', bg: 'Начало', en: 'Home' },
      { to: '/offers', icon: 'fa-solid fa-tag', bg: 'Оферти', en: 'Offers' },
      { to: '/robots', icon: 'robot', bg: 'Всички роботи', en: 'All Robots' },
      { to: '/consumables', icon: 'fa-solid fa-layer-group', bg: 'Консумативи', en: 'Consumables' },
      { to: '/compare', icon: 'fa-solid fa-scale-balanced', bg: 'Сравни роботи', en: 'Compare Robots' },
    ],
  },
  {
    key: 'useful',
    links: [
      { icon: 'fa-solid fa-circle-info', bg: 'Ревюта и тестове', en: 'Reviews & Tests' },
      { icon: 'fa-regular fa-circle-question', bg: 'Ръководства', en: 'Guides' },
      { icon: 'fa-regular fa-lightbulb', bg: 'Съвети и хитрини', en: 'Tips & Tricks' },
      { icon: 'fa-regular fa-file-lines', bg: 'Новини', en: 'News' },
      { icon: 'fa-regular fa-star', bg: 'Топ класации', en: 'Top Rankings' },
    ],
  },
  {
    key: 'about',
    links: [
      { icon: 'fa-solid fa-users', bg: 'За нас', en: 'About us' },
      { to: '/contact', icon: 'fa-regular fa-envelope', bg: 'Контакти', en: 'Contact' },
      { icon: 'fa-solid fa-shield-halved', bg: 'Политика за поверителност', en: 'Privacy Policy' },
      { icon: 'fa-regular fa-file-lines', bg: 'Условия за ползване', en: 'Terms of Use' },
      { icon: 'fa-regular fa-handshake', bg: 'Партньорска програма', en: 'Affiliate Program' },
    ],
  },
];

const SOCIALS = [
  { name: 'YouTube', href: 'https://www.youtube.com/@RoboBG', icon: 'fa-brands fa-youtube', className: 'youtube' },
  { name: 'Facebook', href: 'https://www.facebook.com/groups/795791053941687', icon: 'fa-brands fa-facebook-f', className: 'facebook' },
  { name: 'Instagram', href: 'https://www.instagram.com/robobg/', icon: 'fa-brands fa-instagram', className: 'instagram' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@robobg', icon: 'fa-brands fa-tiktok', className: 'tiktok' },
];

const LinkIcon = ({ icon }) => (
  <span className="footer-link-icon" aria-hidden="true">
    {icon === 'robot' ? <RobotVacuumIcon size={22} strokeWidth={3} /> : <i className={icon}></i>}
  </span>
);

const Footer = () => {
  const lang = useSelector((state) => state.language.lang);
  const text = TEXT[lang] ?? TEXT.bg;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4 footer-top">
          <div className="col-12 col-lg-4">
            <BrandLogo size={56} className="footer-brand" />
            <p className="footer-tagline">{text.tagline}</p>
            <div className="footer-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  className={`footer-social ${s.className}`}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg" key={col.key}>
              <h5 className="footer-heading">{text[col.key]}</h5>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link.en}>
                    {link.to ? (
                      <NavLink
                        to={link.to}
                        end={link.end}
                        className={({ isActive }) => `footer-link ${isActive ? 'active' : ''}`}
                      >
                        <LinkIcon icon={link.icon} />
                        {link[lang] ?? link.bg}
                      </NavLink>
                    ) : (
                      <span className="footer-link disabled" title={text.soon}>
                        <LinkIcon icon={link.icon} />
                        {link[lang] ?? link.bg}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} RoboBG. {text.rights}
          </span>
          <span className="footer-disclaimer">{text.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
