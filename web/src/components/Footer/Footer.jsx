import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import BrandLogo, { RobotVacuumIcon } from 'src/components/BrandLogo/BrandLogo';
import Container from 'src/components/Container/Container';
import cx from 'src/utils/cx';
import styles from './Footer.module.css';

// Labels are translation keys. Items without `to` are pages that don't exist yet: shown, but not clickable.
const COLUMNS = [
  {
    key: 'navigation',
    links: [
      { to: '/', end: true, icon: 'fa-solid fa-house', label: 'nav.home' },
      { to: '/offers', icon: 'fa-solid fa-tag', label: 'nav.offers' },
      { to: '/robots', icon: 'robot', label: 'nav.robots' },
      { to: '/consumables', icon: 'fa-solid fa-layer-group', label: 'nav.consumables' },
      { to: '/compare', icon: 'fa-solid fa-scale-balanced', label: 'footer.compareRobots' },
    ],
  },
  {
    key: 'useful',
    links: [
      { icon: 'fa-solid fa-circle-info', label: 'footer.reviews' },
      { icon: 'fa-regular fa-circle-question', label: 'footer.guides' },
      { icon: 'fa-regular fa-lightbulb', label: 'footer.tips' },
      { icon: 'fa-regular fa-file-lines', label: 'footer.news' },
      { icon: 'fa-regular fa-star', label: 'footer.rankings' },
    ],
  },
  {
    key: 'about',
    links: [
      { icon: 'fa-solid fa-users', label: 'footer.aboutUs' },
      { to: '/contact', icon: 'fa-regular fa-envelope', label: 'footer.contact' },
      { icon: 'fa-solid fa-shield-halved', label: 'footer.privacy' },
      { icon: 'fa-regular fa-file-lines', label: 'footer.terms' },
      { icon: 'fa-regular fa-handshake', label: 'footer.affiliate' },
    ],
  },
];

const SOCIALS = [
  { name: 'YouTube', href: 'https://www.youtube.com/@RoboBG', icon: 'fa-brands fa-youtube', className: styles.youtube },
  { name: 'Facebook', href: 'https://www.facebook.com/groups/795791053941687', icon: 'fa-brands fa-facebook-f', className: styles.facebook },
  { name: 'Instagram', href: 'https://www.instagram.com/robobg/', icon: 'fa-brands fa-instagram', className: styles.instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@robobg', icon: 'fa-brands fa-tiktok', className: styles.tiktok },
];

const LinkIcon = ({ icon }) => (
  <span className={styles.linkIcon} aria-hidden="true">
    {icon === 'robot' ? <RobotVacuumIcon size={22} strokeWidth={3} /> : <i className={icon}></i>}
  </span>
);

// The router keeps the scroll position, so without this the new page would open
// at the bottom. Ctrl/Cmd/Shift+click opens a new tab or window: this page stays put.
const scrollToTop = (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  window.scrollTo(0, 0);
};

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.about}>
            <BrandLogo size={56} variant="footer" />
            <p className={styles.tagline}>{t('footer.tagline')}</p>
            <div className={styles.socials}>
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  className={cx(styles.social, s.className)}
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
            <div key={col.key}>
              <h5 className={styles.heading}>{t(`footer.${col.key}`)}</h5>
              <ul className={styles.links}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <NavLink
                        to={link.to}
                        end={link.end}
                        onClick={scrollToTop}
                        className={({ isActive }) => cx(styles.link, isActive && styles.active)}
                      >
                        <LinkIcon icon={link.icon} />
                        {t(link.label)}
                      </NavLink>
                    ) : (
                      <span className={cx(styles.link, styles.disabled)} title={t('footer.soon')}>
                        <LinkIcon icon={link.icon} />
                        {t(link.label)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} RoboBG. {t('footer.rights')}
          </span>
          <span className={styles.disclaimer}>{t('footer.disclaimer')}</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
