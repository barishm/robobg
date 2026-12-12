import { useTranslation } from 'react-i18next';
import Dropdown from 'src/components/ui/Dropdown/Dropdown';
import Button from 'src/components/ui/Button/Button';
import styles from './PriceLinksDropdown.module.css';

// "Check price" button opening the robot's shop links.
//   size: sm (cards) | md (robot page)
//   compactLabel: shorter label below md (cards on phones)
const PriceLinksDropdown = ({ links, size = 'sm', compactLabel, className }) => {
  const { t } = useTranslation();
  const label = t(size === 'sm' ? 'robots.checkPriceShort' : 'robots.checkPrice');

  return (
    <Dropdown
      className={className}
      renderToggle={(toggleProps) => (
        <Button {...toggleProps} variant="warning" size={size}>
          {compactLabel ? (
            <>
              <span className={styles.wideLabel}>{label}</span>
              <span className={styles.compactLabel}>{compactLabel}</span>
            </>
          ) : (
            label
          )}
          <span className={styles.caret} aria-hidden="true" />
        </Button>
      )}
    >
      {links && links.length > 0 ? (
        links.map((link) => (
          <Dropdown.Item key={link.id} href={link.link} target="_blank" rel="noreferrer">
            {link.name}
          </Dropdown.Item>
        ))
      ) : (
        <Dropdown.Item disabled>{t('noOffersAvailable')}</Dropdown.Item>
      )}
    </Dropdown>
  );
};

export default PriceLinksDropdown;

