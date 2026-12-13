import { useGetLatestVideosQuery } from "src/app/services/youtubeApiSlice";
import { useTranslation } from "react-i18next";
import Error from "src/components/Error/Error";
import styles from "./YoutubeVideos.module.css";

const YoutubeVideos = () => {
  const { data, isLoading, isError } = useGetLatestVideosQuery();
  const { t } = useTranslation();

  return (
    <div className={styles.section}>
      <h3 className={styles.heading}>
        {t("videos.latest")}
      </h3>
      {isLoading ? (
        <>Loading...</>
      ) :isError ? (
        <Error/>
      ) : data ? (
        <div className={styles.grid}>
          {data.map((item) => (
            <div className={styles.item} key={item.videoId}>
              <iframe
                className={styles.video}
                width="400"
                height="225"
                title={item.title || "YouTube video"}
                src={`https://www.youtube.com/embed/${item.videoId}`}
              ></iframe>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
export default YoutubeVideos;
