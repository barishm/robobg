import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import RobotDetails from "src/features/robot-page-feature/RobotDetails";
import QnA from "src/features/robot-page-feature/QnA";
import ConsumableTab from "src/features/consumable-page-feature/ConsumableTab";
import {
  useGetRobotByIdQuery,
  useGetAllRobotsQuery,
  useDeleteRobotMutation
} from "src/app/services/robotApiSlice";
import Loading from "src/components/Loading/Loading";
import { useSelector } from "react-redux";
import { compareMultipleRobots } from "src/utils/utils";
import { PhotoView } from 'react-photo-view';
import { NO_IMAGE } from 'src/constants';
import 'react-photo-view/dist/react-photo-view.css';
import { useTranslation } from "react-i18next";
import DeleteConfirm from "src/features/cms-feature/components/DeleteConfirm";
import ActionsMenu from "src/components/ActionsMenu/ActionsMenu";
import PriceLinksDropdown from "src/components/PriceLinksDropdown/PriceLinksDropdown";
import Breadcrumb from "src/components/Breadcrumb/Breadcrumb";
import Button from "src/components/Button/Button";
import Collapse from "src/components/Collapse/Collapse";
import Container from "src/components/Container/Container";
import DataListInput from "src/components/DataListInput/DataListInput";
import Tabs from "src/components/Tabs/Tabs";
import { getFieldByPath, robotSpecsConfig, specKey } from "src/features/compare-robots-feature/specsConfig";
import styles from "./ProductPage.module.css";

// Specs repeated next to the robot's name
const KEY_FACTS = [
  "cleaningFeatures.suctionPower",
  "cleaningFeatures.cleaningArea",
  "battery.batteryCapacity",
  "mappingSensorType",
].map((field) => robotSpecsConfig.find((spec) => spec.field === field));

const Robot = () => {
  const { t } = useTranslation()
  const [Tab, setTab] = useState("Specs");


  const { id } = useParams();
  const [Model, setModel] = useState("");
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetRobotByIdQuery({ id });
  const { data: allModels, isLoading: allModelsIsLoading } =
    useGetAllRobotsQuery();

  const { role } = useSelector((state) => state.auth);

  const compare = (e) => {
    const newModel = e.target.value;
    setModel(newModel);
    const foundItem = allModels?.find((item) => item.model === newModel);

    if (foundItem && foundItem.id !== data.id) {
      setModel("");
      compareMultipleRobots([data.id, foundItem.id], navigate);
    }
  };
  const [compareOpen, setCompareOpen] = useState(false);
  const keyFacts = KEY_FACTS
    .map(({ field, unit }) => ({ key: specKey(field), value: getFieldByPath(data, field), unit }))
    .filter(({ value }) => value !== null && value !== "");
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <div>
      {error ? (
        <>Oh no, there was an error</>
      ) : isLoading ? (
        <Loading />
      ) : data ? (
        <>
          <Container className={styles.page}>
            <div className={styles.column}>
              <Breadcrumb
                items={[
                  { label: t("vacuumRobots"), to: "/robots" },
                  { label: data.model },
                ]}
              />

              {confirmingDelete && (
                <DeleteConfirm
                  id={data.id}
                  deleteMutationHook={useDeleteRobotMutation}
                  message="Are you sure you want to delete this robot?"
                  onCancel={() => setConfirmingDelete(false)}
                  onDeleted={() => navigate("/robots")}
                />
              )}

              <div className={styles.hero}>
                <div className={styles.media}>
                  <PhotoView src={data.image || NO_IMAGE}>
                    <img className={styles.image} src={data.image || NO_IMAGE} alt={data.model} />
                  </PhotoView>
                </div>

                <div className={styles.info}>
                  <div className={styles.brand}>{data.brand}</div>
                  <div className={styles.titleRow}>
                    <h1 className={styles.title}>{data.model}</h1>
                    {(role === "ADMIN" || role === "MODERATOR") && (
                      <ActionsMenu
                        placement="corner"
                        items={[
                          { label: t("changeImage"), icon: "fa-image", onClick: () => navigate(`/robots/${data.id}/image`) },
                          { label: t("Edit"), icon: "fa-pen", onClick: () => navigate(`/robots/${data.id}/edit`) },
                          { label: t("Delete"), icon: "fa-trash", danger: true, onClick: () => setConfirmingDelete(true) },
                        ]}
                      />
                    )}
                  </div>

                  {keyFacts.length > 0 && (
                    <dl className={styles.facts}>
                      {keyFacts.map(({ key, value, unit }) => (
                        <div key={key} className={styles.fact}>
                          <dt>{t(key)}</dt>
                          <dd>{unit ? `${value} ${unit}` : value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className={styles.actions}>
                    <Button
                      className={styles.iconButton}
                      aria-expanded={compareOpen}
                      aria-controls="robotCompare"
                      onClick={() => setCompareOpen((open) => !open)}
                    >
                      <i className="fa-solid fa-right-left" aria-hidden="true"></i>
                      {t("Compare")}
                    </Button>
                    <PriceLinksDropdown links={data.purchaseLinks} size="md" />
                  </div>
                </div>

                <Collapse open={compareOpen} id="robotCompare" className={styles.compare}>
                  <div className={styles.compareField}>
                    <DataListInput
                      value={Model}
                      name="Model"
                      listId="datalistOptions"
                      aria-label="Choose robot from the list"
                      onChange={compare}
                      placeholder="Choose robot from the list"
                      options={(allModels ?? [])
                        .slice()
                        .sort((a, b) => a.model.localeCompare(b.model))
                        .map((item) => ({ key: item.id, value: item.model }))}
                    />
                    {allModelsIsLoading && <>Loading...</>}
                  </div>
                </Collapse>
              </div>

              <div>
                <Tabs
                  value={Tab}
                  onChange={setTab}
                  items={[
                    { value: "Specs", label: t("robots.specsTab") },
                    { value: "Q&A", label: t("robots.qnaTab") },
                    { value: "Consumables", label: t("consumables") },
                  ]}
                />

                <div className={styles.tabPanel} role="tabpanel">
                  {Tab === "Specs" ? (
                    <RobotDetails robot={data} />
                  ) : Tab === "Q&A" ? (
                    <QnA Id={id} />
                  ) : Tab === "Consumables" ? (
                    <ConsumableTab robot={data} />
                  ) : null}
                </div>
              </div>
            </div>
          </Container>
        </>
      ) : null}
    </div>
  );
};
export default Robot;
