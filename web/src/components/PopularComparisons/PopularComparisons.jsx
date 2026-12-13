import { useGetAllMostComparesQuery, useDeleteMostComparesMutation } from "src/app/services/mostComparesApiSlice";
import Loading from "src/components/Loading/Loading";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { compareMultipleRobots } from "src/utils/utils";
import { useTranslation } from "react-i18next";
import Button from "src/components/Button/Button";
import styles from "./PopularComparisons.module.css";

const PopularComparisons = () => {
  const navigate = useNavigate();
  const { role, accessToken } = useSelector((state) => state.auth);
  const { t } = useTranslation()

  const { data, isLoading, isError } = useGetAllMostComparesQuery();
  const [deleteMC] = useDeleteMostComparesMutation();

  const handleComparisonClick = (id1, id2, id3) => {
    const ids = [id1, id2, id3].filter(Boolean);
    compareMultipleRobots(ids, navigate);
  };

  const handleDelete = async (e, id) => {
    if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
    e.preventDefault();
    e.stopPropagation();

    console.log("Delete button clicked for ID:", id);

    try {
      await deleteMC({ id, accessToken });
      console.log("Delete successful");
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const isAdminOrMod = role === "ADMIN" || role === "MODERATOR";

  return (
    <div className={styles.section}>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <></>
      ) : (
        <>
          {data?.length > 0 && (
            <h4 className={styles.title}>
              {t("compare.popular")}
            </h4>
          )}
          {isAdminOrMod && (
            <Button size="sm" className={styles.addButton} onClick={() => navigate("/comparisons/new")}>
              {t("addComparison")}
            </Button>
          )}
          <div>
            {data.map((item) => (
              <div
                key={item.id}
                className={styles.tile}
                role="link"
                tabIndex={0}
                onClick={() => handleComparisonClick(item.robot1?.id, item.robot2?.id, item.robot3?.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleComparisonClick(item.robot1?.id, item.robot2?.id, item.robot3?.id);
                }}
              >
                {isAdminOrMod && (
                  <button
                    type="button"
                    className={styles.deleteButton}
                    aria-label="Delete"
                    onClick={(e) => handleDelete(e, item.id)}
                  >
                    &times;
                  </button>
                )}

                <h6 className={styles.tileTitle}>
                  {item.robot1?.model} <span className={styles.vs}>vs.</span> {item.robot2?.model}
                  {item.robot3 && (
                    <>
                      {" "}
                      <span className={styles.vs}>vs.</span> {item.robot3?.model}
                    </>
                  )}
                </h6>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PopularComparisons;
