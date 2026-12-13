import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ThumbList from "src/components/ThumbList/ThumbList";
import styles from "./ConsumableTab.module.css";

const ConsumableTab = ({ robot }) => {

  const { t } = useTranslation()
  const navigate = useNavigate();

  return (
    <div className={styles.tab}>
      {robot?.consumables && robot.consumables.length > 0 ? (
        <ThumbList
          items={robot.consumables.map((consumable) => ({
            id: consumable.id,
            image: consumable.images[0],
            label: consumable.title,
            onClick: () => navigate(`/consumables/${consumable.id}`),
          }))}
        />
      ) : (
        <h5>{t("noConsumablesAvailable")}</h5>
      )}
    </div>
  );
};

export default ConsumableTab;
