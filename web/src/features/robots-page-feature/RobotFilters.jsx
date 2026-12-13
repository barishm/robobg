import { useTranslation } from "react-i18next";
import FilterPanel, { FilterList } from "src/components/FilterPanel/FilterPanel";
import Field from "src/components/Field/Field";
import Input from "src/components/Input/Input";
import Checkbox from "src/components/Checkbox/Checkbox";
import styles from "./RobotFilters.module.css";

// All Robots filters: model name and brand. Shown as a card on large screens
// and in a drawer (opened by the Filters button) on small ones.
const RobotFilters = ({
  Model,
  setPage,
  setModel,
  setBrands,
  Brands,
  availableBrands,
  drawerOpen,
  onDrawerClose,
}) => {
  const { t } = useTranslation();

  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;

    if (checked) {
      setBrands((prev) => [...prev, value]);
    } else {
      setBrands((prev) => prev.filter((brand) => brand !== value));
    }
    setPage(0);
  };

  const renderFilters = (idSuffix) => (
    <form id={`filters${idSuffix}`} onSubmit={(e) => e.preventDefault()}>
      <Field label={t("byModelName")}>
        <Input
          type="text"
          name="title"
          id={`id_title${idSuffix}`}
          value={Model}
          onChange={(e) => {
            setModel(e.target.value);
            setPage(0);
          }}
        />
      </Field>
      <span className={styles.groupLabel}>{t("brand")}</span>
      <FilterList>
        {availableBrands.map((item) => (
          <Checkbox
            key={item.id}
            id={`brand${idSuffix}-${item.id}`}
            name="brand_name"
            checked={Brands.includes(item.brand)}
            value={item.brand}
            onChange={handleCheckboxChange}
            label={
              <>
                {item.brand} <span className={styles.count}>({item.count})</span>
              </>
            }
          />
        ))}
      </FilterList>
    </form>
  );

  return (
    <FilterPanel
      title={t("filters")}
      applyLabel={t("apply")}
      drawerOpen={drawerOpen}
      onDrawerClose={onDrawerClose}
      renderFilters={renderFilters}
    />
  );
};

export default RobotFilters;
