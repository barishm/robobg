import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useGetAllRobotsQuery } from "src/app/services/robotApiSlice";
import Loading from "src/components/Loading/Loading";
import Button from "src/components/Button/Button";
import DataListInput from "src/components/DataListInput/DataListInput";
import styles from "./HomePageCompareForm.module.css";

const HomePageCompareForm = () => {
  const { t } = useTranslation();
  const {
    data: allModels,
    isLoading: allModelsLoading,
    isError,
  } = useGetAllRobotsQuery();
  const [Model1, setModel1] = useState("");
  const [Model2, setModel2] = useState("");
  const navigate = useNavigate();

  function handleCompare() {
    const foundItem1 = allModels.find((item) => item.model === Model1);
    const foundItem2 = allModels.find((item) => item.model === Model2);

    if (foundItem1 && foundItem2 && foundItem1.id !== foundItem2.id) {
      navigate(`/compare?id=${foundItem1.id},${foundItem2.id}`);
    } else {
      console.error(
        "Invalid selection for comparison. Please select two different robots."
      );
    }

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
          <h5 className={styles.heading}>
            {t("compare.title")}
          </h5>
          <hr></hr>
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
      ) : (
        <></>
      )}
    </div>
  );
};
export default HomePageCompareForm;
