import Container from 'src/components/ui/Container/Container';
import cx from 'src/utils/cx';
import styles from './AuthCard.module.css';

// Narrow centered box for the sign-in / sign-up / password forms. From the
// lg breakpoint it's a bordered card; on smaller screens just the content.
//   spacing: "roomy" keeps the big top margin on small screens too
const AuthCard = ({ spacing = 'default', children }) => (
  <Container className={cx(styles.page, spacing === 'roomy' && styles.roomy)}>
    <div className={styles.card}>
      <div className={styles.body}>{children}</div>
    </div>
  </Container>
);

export default AuthCard;
