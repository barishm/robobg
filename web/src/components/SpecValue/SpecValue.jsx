import { useTranslation } from 'react-i18next';
import styles from './SpecValue.module.css';

// A spec's value: "Y"/"N" as a green/red badge, a dash when it's missing,
// otherwise the value with its unit.
const SpecValue = ({ value, unit }) => {
  const { t } = useTranslation();
  if (value === null || value === undefined || value === '') {
    return <span className={styles.empty}>–</span>;
  }
  if (value === 'Y') return <span className={`${styles.badge} ${styles.yes}`}>{t('yes')}</span>;
  if (value === 'N') return <span className={`${styles.badge} ${styles.no}`}>{t('no')}</span>;
  return <>{unit ? `${value} ${unit}` : value}</>;
};

export default SpecValue;
