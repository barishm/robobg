import { useState } from "react";
import { useGetAllRobotsQuery } from "src/app/services/robotApiSlice";
import { compareMultipleRobots } from "src/utils/utils";
import { useTranslation } from "react-i18next";
import Loading from "src/components/Loading/Loading";
import { useNavigate } from "react-router-dom";
import Button from "src/components/Button/Button";
import DataListInput from "src/components/DataListInput/DataListInput";
import styles from "./CompareForm.module.css";

const CompareForm = () => {

  const { t } = useTranslation();
  const { data: allModels, isLoading: allModelsLoading, isError } =
  useGetAllRobotsQuery();
  const [Model1, setModel1] = useState("");
  const [Model2, setModel2] = useState("");
  const navigate = useNavigate();

  function handleCompare() {
    const foundItem1 = allModels.find((item) => item.model === Model1);
    const foundItem2 = allModels.find((item) => item.model === Model2);

    if (!foundItem1 || !foundItem2) {
        console.error("Invalid selection. Please select valid robot models.");
        return;
    }

    if (foundItem1.id === foundItem2.id) {
        console.error("Please select two different robots for comparison.");
        return;
    }

    // Just navigate with IDs - let Compare.jsx handle fetching
    compareMultipleRobots([foundItem1.id, foundItem2.id], navigate);

    setModel1("");
    setModel2("");
  }

  const placeholder = t("compare.chooseRobot");
  const modelOptions = (allModels ?? [])
    .slice()
    .sort((a, b) => a.model.localeCompare(b.model))
    .map((item) => ({ key: item.id, value: item.model }));

  return (
    <div>
      {allModelsLoading ? (
        <>
          <Loading />
        </>
      ) : isError ? (
        <></>
      ) : allModels ? (
          <div className={styles.form}>
            <h4 className={styles.heading}>{t("compare.robotsToCompare")}</h4>
            <div className={styles.inputs}>
              <DataListInput
                className={styles.input}
                value={Model1}
                name="Model1"
                listId="datalistOptions1"
                id="Model1"
                aria-label={t("compare.firstRobot")}
                placeholder={placeholder}
                options={modelOptions}
                onChange={(e) => setModel1(e.target.value)}
              />
              <span className={styles.vs}>VS.</span>
              <DataListInput
                className={styles.input}
                value={Model2}
                name="Model2"
                listId="datalistOptions2"
                id="Model2"
                aria-label={t("compare.secondRobot")}
                placeholder={placeholder}
                options={modelOptions}
                onChange={(e) => setModel2(e.target.value)}
              />
            </div>
            <div>
              <Button type="submit" onClick={handleCompare}>
                {t("Compare")}
              </Button>
            </div>
          </div>
      ) : <></>}
    </div>
  );
};
export default CompareForm;
