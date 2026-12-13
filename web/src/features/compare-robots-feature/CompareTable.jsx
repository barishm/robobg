import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Loading from 'src/components/Loading/Loading';
import ReleaseDateDisplay from 'src/components/ReleaseDateDisplay/ReleaseDateDisplay';
import { NO_IMAGE } from 'src/constants';
import styles from './CompareTable.module.css';
import { specsConfig } from './specsConfig';

const specKey = (field) => field.split('.').pop();

const getFieldByPath = (obj, path) =>
  path.split('.').reduce((value, key) => (value && typeof value === 'object' ? value[key] : null), obj) ?? null;

// Zero-width sticky header cell: its label is drawn over the top-left of the
// first robot's cell and stays pinned there when the table scrolls sideways.
const SpecLabel = ({ field, icon }) => {
  const { t } = useTranslation();
  const key = specKey(field);
  const description = t(`${key}Desc`, { defaultValue: '' });
  return (
    <th scope="row" className={styles.labelCell}>
      <span className={styles.specLabel} title={description || undefined}>
        {icon && <i className={`${icon} ${styles.specIcon}`} aria-hidden="true"></i>}
        <span className={styles.specLabelText}>{t(key)}</span>
      </span>
    </th>
  );
};

const SectionHeader = ({ title, icon, colSpan, first }) => (
  <>
    {!first && (
      <tr className={styles.spacerRow} aria-hidden="true">
        <td colSpan={colSpan + 1}></td>
      </tr>
    )}
    <tr className={`${styles.sectionRow} ${first ? styles.firstSection : ''}`}>
      <th className={styles.labelCell}></th>
      <th colSpan={colSpan} scope="colgroup">
        <span className={styles.sectionTitle}>
          {icon && <i className={icon} aria-hidden="true"></i>}
          {title}
        </span>
      </th>
    </tr>
  </>
);

const CompareTable = ({ robots, onDeleteRobot }) => {
  const { t } = useTranslation();

  const renderValue = (value, unit) => {
    if (value === null || value === undefined || value === '') {
      return <span className={styles.empty}>–</span>;
    }
    if (value === 'Y') return <span className={`${styles.badge} ${styles.yes}`}>{t('yes')}</span>;
    if (value === 'N') return <span className={`${styles.badge} ${styles.no}`}>{t('no')}</span>;
    return unit ? `${value} ${unit}` : value;
  };

  if (!robots) return <Loading />;

  let rowIndex = 0;
  let seenSection = false;

  return (
    <div className={styles.container}>
      <div className={styles.scroller}>
        <table className={styles.table} style={{ '--cmp-count': robots.length }}>
          <thead>
            <tr className={styles.headRow}>
              <th className={styles.labelCell}></th>
              {robots.map((robot) => (
                <th key={robot.id} scope="col">
                  <Link to={`/robots/${robot.id}`} className={styles.modelLink}>
                    {robot.model}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className={styles.imageRow}>
              <th className={styles.labelCell}></th>
              {robots.map((robot) => (
                <td key={robot.id}>
                  <img src={robot.image || NO_IMAGE} alt={robot.model} />
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => onDeleteRobot(robot.id)}
                    aria-label={`${t('remove')} ${robot.model}`}
                    title={t('remove')}
                  >
                    <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                  </button>
                </td>
              ))}
            </tr>

            {specsConfig.map((spec, index) => {
              if (spec.section) {
                const first = !seenSection;
                seenSection = true;
                rowIndex = 0;
                return (
                  <SectionHeader
                    key={`section-${index}`}
                    title={t(spec.section)}
                    icon={spec.icon}
                    colSpan={robots.length}
                    first={first}
                  />
                );
              }

              const striped = rowIndex++ % 2 === 1;
              // Last row of a group closes the card (bottom border + rounded corners).
              const last = !specsConfig[index + 1] || specsConfig[index + 1].section;
              return (
                  <tr
                    key={`spec-${index}`}
                    className={[styles.specRow, striped && styles.striped, last && styles.lastRow].filter(Boolean).join(' ')}
                  >
                    <SpecLabel field={spec.field} icon={spec.icon} />
                    {robots.map((robot) => (
                      <td key={robot.id}>
                        {spec.custom === 'releaseDate' ? (
                          <ReleaseDateDisplay releaseDate={robot.otherSpecifications?.releaseDate} />
                        ) : (
                          renderValue(getFieldByPath(robot, spec.field), spec.unit)
                        )}
                      </td>
                    ))}
                  </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompareTable;
