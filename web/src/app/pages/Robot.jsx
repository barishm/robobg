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
import styles from "./ProductPage.module.css";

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

              <div className={styles.panel}>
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

                <div className={styles.top}>
                  <div className={styles.imageCol}>
                    <PhotoView src={data.image}>
                      <img className={styles.image} src={data.image || NO_IMAGE} alt={data.model} />
                    </PhotoView>
                  </div>

                  <div className={styles.info}>
                    <h3 className={styles.title}>{data.model}</h3>
                    <h6 className={styles.subtitle}>Brand: {data.brand}</h6>

                    <div className={styles.actions}>
                      <Button
                        aria-expanded={compareOpen}
                        aria-controls="robotCompare"
                        onClick={() => setCompareOpen((open) => !open)}
                      >
                        {t("Compare")}
                      </Button>
                      <PriceLinksDropdown links={data.purchaseLinks} size="md" />
                    </div>

                    <Collapse open={compareOpen} id="robotCompare">
                      <DataListInput
                        className={styles.compareInput}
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
                    </Collapse>
                  </div>
                </div>

                <div className={styles.tabsSection}>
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
            </div>
          </Container>
        </>
      ) : null}
    </div>
  );
};
export default Robot;
