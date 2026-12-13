import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Loading from "src/components/Loading/Loading";
import { useSelector } from "react-redux";
import { useGetConsumableByIdQuery } from "src/app/services/consumableApiSlice";
import { PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { NO_IMAGE } from 'src/constants';
import {
  useDeleteConsumableMutation,
} from 'src/app/services/consumableApiSlice';
import DeleteConfirm from "src/features/cms-feature/components/DeleteConfirm";
import ActionsMenu from "src/components/ActionsMenu/ActionsMenu";
import Badge from "src/components/Badge/Badge";
import Breadcrumb from "src/components/Breadcrumb/Breadcrumb";
import Button from "src/components/Button/Button";
import Carousel from "src/components/Carousel/Carousel";
import Container from "src/components/Container/Container";
import Tabs from "src/components/Tabs/Tabs";
import ThumbList from "src/components/ThumbList/ThumbList";
import { discountPercent } from "src/utils/utils";
import { useTranslation } from "react-i18next";
import styles from "./ProductPage.module.css";

const Consumable = () => {
  const { t } = useTranslation()
  const [Tab, setTab] = useState("Specs");
  const { role } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const { id } = useParams();
  const { data, isLoading, error } = useGetConsumableByIdQuery({ id });

  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const discount = data?.promoPrice ? discountPercent(data.price, data.promoPrice) : 0;

  return (
    <div>
      {error ? (
        <>Oh no, there was an error</>
      ) : isLoading ? (
        <Loading />
      ) : data ? (
        <Container className={styles.page}>
          <div className={styles.column}>
            <Breadcrumb
              items={[
                { label: t("consumables"), to: "/consumables" },
                { label: data.title },
              ]}
            />

            {confirmingDelete && (
              <DeleteConfirm
                id={String(data.id)}
                deleteMutationHook={useDeleteConsumableMutation}
                message="Are you sure you want to delete this consumable?"
                onCancel={() => setConfirmingDelete(false)}
                onDeleted={() => navigate("/consumables")}
              />
            )}

            <div className={styles.panel}>
              {(role === "ADMIN" || role === "MODERATOR") && (
                <ActionsMenu
                  placement="corner"
                  items={[
                    {
                      label: t("changeImages"),
                      icon: "fa-images",
                      onClick: () => navigate(`/consumables/${data.id}/images`),
                    },
                    {
                      label: t("Edit"),
                      icon: "fa-pen",
                      onClick: () => navigate(`/consumables/${data.id}/edit`),
                    },
                    {
                      label: t("Delete"),
                      icon: "fa-trash",
                      danger: true,
                      onClick: () => setConfirmingDelete(true),
                    },
                  ]}
                />
              )}

              <div className={styles.top}>
                <div className={styles.imageCol}>
                  {data.images && data.images.length > 0 ? (
                    <Carousel
                      className={styles.carousel}
                      label={data.title}
                      slides={data.images}
                      renderSlide={(imageSrc, index) => (
                        <PhotoView src={imageSrc}>
                          <img
                            className={styles.slideImage}
                            src={imageSrc || NO_IMAGE}
                            alt={`Slide ${index + 1}`}
                          />
                        </PhotoView>
                      )}
                    />
                  ) : (
                    <Carousel
                      className={styles.carousel}
                      label={data.title}
                      slides={[NO_IMAGE]}
                      renderSlide={(imageSrc) => (
                        <img className={styles.slideImage} src={imageSrc} alt="No image available" />
                      )}
                    />
                  )}
                </div>

                <div className={styles.info}>
                  <div className={styles.titleRow}>
                    <h3>{data.title}</h3>
                    {data.promoPrice && data.price && discount > 0 && (
                      <Badge variant="danger">-{discount}% OFF</Badge>
                    )}
                  </div>

                  <h5 className={styles.description}>{data.description}</h5>

                  {data.promoPrice ? (
                    <div className={styles.priceBlock}>
                      <span className={styles.oldPrice}>{data.price} EUR</span>
                      <h4 className={styles.promoPrice}>{data.promoPrice} EUR</h4>
                    </div>
                  ) : (
                    <h5 className={styles.price}>{data.price} EUR</h5>
                  )}

                  <Button
                    variant="warning"
                    className={styles.orderButton}
                    onClick={() => {
                      // Professional and formal Bulgarian message
                      const message = `Здравейте, желая да поръчам следния продукт: [${data.title}]. Моля за информация относно наличност и доставка.`;

                      // Safely encode the string for the URL
                      navigate(`/contact?message=${encodeURIComponent(message)}`);
                    }}
                  >
                    {t("consumable.order")}
                  </Button>
                </div>
              </div>

              <div className={styles.tabsSection}>
                <Tabs
                  value={Tab}
                  onChange={setTab}
                  items={[{ value: "Specs", label: t("consumable.compatibility") }]}
                />
              </div>

              <ThumbList
                className={styles.compatList}
                items={data.robots.map((robot) => ({
                  id: robot.id,
                  image: robot.image,
                  label: robot.model,
                  onClick: () => navigate(`/robots/${robot.id}`),
                }))}
              />
            </div>
          </div>
        </Container>
      ) : null}
    </div>
  );
};
export default Consumable;
