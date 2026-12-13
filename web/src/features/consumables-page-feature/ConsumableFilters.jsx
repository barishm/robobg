import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useGetAllConsumablesQuery } from "src/app/services/consumableApiSlice";
import FilterPanel from "src/components/FilterPanel/FilterPanel";
import Field from "src/components/Field/Field";
import DataListInput from "src/components/DataListInput/DataListInput";
import Badge from "src/components/Badge/Badge";
import CloseButton from "src/components/CloseButton/CloseButton";
import styles from "./ConsumableFilters.module.css";

const ConsumableFilters = ({ onFilterChange, selectedModels = [], drawerOpen, onDrawerClose }) => {
  const { t } = useTranslation();
  const [selectedModelInput, setSelectedModelInput] = useState("");
  const { data = [], isLoading, isError } = useGetAllConsumablesQuery();

  const models = data
    .map((consumable) => consumable.robots)
    .flat()
    .map((robot) => robot.model);

  const uniqueModels = [...new Set(models)];

  const handleModelChange = (e) => {
    const model = e.target.value.trim();
    if (!model) return;

    if (!selectedModels.includes(model)) {
      onFilterChange([...selectedModels, model]);
    }

    setSelectedModelInput("");
  };

  const handleInputChange = (e) => {
    setSelectedModelInput(e.target.value);
  };

  const removeModel = (modelToRemove) => {
    const updated = selectedModels.filter((model) => model !== modelToRemove);
    onFilterChange(updated);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading consumables</div>;

  const filterLabel = t("filters");
  const selectLabel = t("consumable.selectModel");
  const placeholder = t("consumable.searchModels");

  const sortedModels = [...uniqueModels].sort((a, b) => a.localeCompare(b));

  const renderInputSection = (idSuffix) => (
    <Field label={selectLabel} htmlFor={`modelSelectInput${idSuffix}`}>
      <div>
        <DataListInput
          id={`modelSelectInput${idSuffix}`}
          options={sortedModels}
          placeholder={placeholder}
          value={selectedModelInput}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedModelInput(value);
            if (
              uniqueModels.includes(value) &&
              !selectedModels.includes(value) &&
              selectedModels.length < 5
            ) {
              onFilterChange([...selectedModels, value]);
              setSelectedModelInput("");
            }
          }}
        />
        {selectedModels.length > 0 && (
          <div className={styles.chips}>
            {selectedModels.map((model) => (
              <Badge key={model} variant="secondary" className={styles.chip}>
                {model}
                <CloseButton tone="light" size="sm" aria-label="Remove" onClick={() => removeModel(model)} />
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Field>
  );

  return (
    <FilterPanel
      title={filterLabel}
      applyLabel={t("apply")}
      drawerOpen={drawerOpen}
      onDrawerClose={onDrawerClose}
      renderFilters={renderInputSection}
    />
  );
};

export default ConsumableFilters;
