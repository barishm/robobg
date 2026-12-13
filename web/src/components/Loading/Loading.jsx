import Spinner from 'src/components/Spinner/Spinner';
import styles from './Loading.module.css';

const Loading = () => (
  <div className={styles.loading}>
    <Spinner />
  </div>
);

export default Loading;
