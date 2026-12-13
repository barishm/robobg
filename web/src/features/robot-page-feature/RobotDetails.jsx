import { useTranslation } from "react-i18next";
import ReleaseDateDisplay from "src/components/ReleaseDateDisplay/ReleaseDateDisplay";
import SectionCard from "src/components/SectionCard/SectionCard";
import SpecValue from "src/components/SpecValue/SpecValue";
import { getFieldByPath, robotSpecsConfig, specKey } from "src/features/compare-robots-feature/specsConfig";
import styles from "./RobotDetails.module.css";

// The flat config as [{ section, icon, specs }]
const SECTIONS = robotSpecsConfig.reduce((sections, item) => {
  if (item.section) sections.push({ ...item, specs: [] });
  else sections[sections.length - 1].specs.push(item);
  return sections;
}, []);

// All specs of one robot, in the same groups, order and look as the compare table.
const RobotDetails = ({ robot }) => {
  const { t } = useTranslation();

  if (!robot) return null;

  return (
    <div className={styles.details}>
      {SECTIONS.filter(({ section }) => section !== "dockSpecifications" || robot.dockSpecifications).map(
        ({ section, icon, specs }) => (
          <SectionCard key={section} title={t(section)} icon={icon}>
            <dl className={styles.list}>
              {specs.map((spec) => {
                const key = specKey(spec.field);
                return (
                  <div key={spec.field} className={styles.row}>
                    <dt className={styles.label} title={t(`${key}Desc`, { defaultValue: "" }) || undefined}>
                      <i className={`${spec.icon} ${styles.icon}`} aria-hidden="true"></i>
                      {t(key)}
                    </dt>
                    <dd className={styles.value}>
                      {spec.custom === "releaseDate" ? (
                        <ReleaseDateDisplay releaseDate={getFieldByPath(robot, spec.field)} />
                      ) : (
                        <SpecValue value={getFieldByPath(robot, spec.field)} unit={spec.unit} />
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </SectionCard>
        )
      )}
    </div>
  );
};

export default RobotDetails;
