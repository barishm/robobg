// import Bests from 'src/features/home-page-feature/Bests';
import PopularComparisons from 'src/components/PopularComparisons/PopularComparisons';
// import YoutubeVideos from 'src/features/home-page-feature/YoutubeVideos';
import HomePageCompareForm from 'src/features/home-page-feature/HomePageCompareForm';
import Offers from 'src/features/home-page-feature/Offers';
// import Ozone from 'src/features/ads-feature/components/Ozone';
import SidebarLayout from 'src/components/SidebarLayout/SidebarLayout';
import Card from 'src/components/Card/Card';
import styles from './SidebarWidgets.module.css';

const Home = () => {
  const sidebar = (
    <div className={styles.desktopOnly}>
      <Card className={styles.compareCard}>
        <Card.Body className={styles.compareBody}>
          <HomePageCompareForm />
        </Card.Body>
      </Card>
      {/* <Ozone /> */}
      <PopularComparisons />
    </div>
  );

  return (
    <SidebarLayout sidebar={sidebar}>
      {/* <Bests />
      <YoutubeVideos /> */}
      <Offers />
    </SidebarLayout>
  );
};
export default Home;
