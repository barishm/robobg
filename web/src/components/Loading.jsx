import Spinner from 'src/components/ui/Spinner/Spinner';
import styles from './Loading.module.css';

const Loading = () => (
  <div className={styles.loading}>
    <Spinner />
  </div>
);

export default Loading;
