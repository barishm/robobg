import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SectionCard from "src/components/SectionCard/SectionCard";
import ThumbList from "src/components/ThumbList/ThumbList";

const ConsumableTab = ({ robot }) => {

  const { t } = useTranslation()
  const navigate = useNavigate();

  if (!robot?.consumables?.length) return <h5>{t("noConsumablesAvailable")}</h5>;

  return (
    <SectionCard title={t("consumables")} icon="fa-solid fa-box-open">
      <ThumbList
        items={robot.consumables.map((consumable) => ({
          id: consumable.id,
          image: consumable.images?.[0],
          label: consumable.title,
          onClick: () => navigate(`/consumables/${consumable.id}`),
        }))}
      />
    </SectionCard>
  );
};

export default ConsumableTab;
