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
import Breadcrumb from "src/components/Breadcrumb/Breadcrumb";
import Button from "src/components/Button/Button";
import Carousel from "src/components/Carousel/Carousel";
import Container from "src/components/Container/Container";
import Dropdown from "src/components/Dropdown/Dropdown";
import SectionCard from "src/components/SectionCard/SectionCard";
import ThumbList from "src/components/ThumbList/ThumbList";
import { CHAT_APPS, chatLinkProps } from "src/utils/chatApps";
import { discountPercent } from "src/utils/utils";
import { useTranslation } from "react-i18next";
import styles from "./ProductPage.module.css";

// Professional and formal Bulgarian message, filled in for the visitor
const orderMessage = (title) =>
  `Здравейте, желая да поръчам следния продукт: [${title}]. Моля за информация относно наличност и доставка.`;

const Consumable = () => {
  const { t } = useTranslation()
  const { role } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const { id } = useParams();
  const { data, isLoading, error } = useGetConsumableByIdQuery({ id });

  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const discount = data?.promoPrice ? discountPercent(data.price, data.promoPrice) : 0;
  const images = data?.images?.length ? data.images : [NO_IMAGE];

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

            <div className={styles.hero}>
              <Carousel
                label={data.title}
                slides={images}
                renderSlide={(imageSrc, index) => (
                  <PhotoView src={imageSrc}>
                    <img className={styles.slideImage} src={imageSrc} alt={`${data.title} ${index + 1}`} />
                  </PhotoView>
                )}
                renderThumb={(imageSrc) => <img className={styles.slideImage} src={imageSrc} alt="" />}
              />

              <div className={styles.info}>
                <div className={styles.titleRow}>
                  <h1 className={styles.title}>{data.title}</h1>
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
                </div>
                <p className={styles.description}>{data.description}</p>

                <div className={styles.buyBox}>
                  <div>
                    {data.promoPrice && (
                      <div className={styles.oldPriceRow}>
                        <s className={styles.oldPrice}>{data.price} EUR</s>
                        {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
                      </div>
                    )}
                    <div className={styles.price}>{data.promoPrice || data.price} EUR</div>
                  </div>

                  <Dropdown
                    align="end"
                    renderToggle={(toggleProps) => (
                      <Button {...toggleProps} variant="warning" className={styles.iconButton}>
                        <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
                        {t("consumable.order")}
                        <span className={styles.caret} aria-hidden="true" />
                      </Button>
                    )}
                  >
                    {CHAT_APPS.map((app) => (
                      <Dropdown.Item key={app.key} {...chatLinkProps(app, orderMessage(data.title))}>
                        <i className={`${app.icon} fa-fw`} aria-hidden="true"></i>
                        {app.name}
                      </Dropdown.Item>
                    ))}
                  </Dropdown>
                </div>
              </div>
            </div>

            {data.robots?.length > 0 && (
              <SectionCard title={t("consumable.compatibility")} icon="fa-solid fa-circle-check">
                <ThumbList
                  items={data.robots.map((robot) => ({
                    id: robot.id,
                    image: robot.image,
                    label: robot.model,
                    onClick: () => navigate(`/robots/${robot.id}`),
                  }))}
                />
              </SectionCard>
            )}
          </div>
        </Container>
      ) : null}
    </div>
  );
};
export default Consumable;
