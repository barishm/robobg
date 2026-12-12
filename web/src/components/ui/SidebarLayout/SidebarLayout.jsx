import Container from '../Container/Container';
import styles from './SidebarLayout.module.css';

// Page with main content and a right sidebar (filters, popular comparisons)
// from the lg breakpoint up; below it the sidebar follows the content.
const SidebarLayout = ({ sidebar, children }) => (
  <section className={styles.section}>
    <Container className={styles.layout}>
      <div className={styles.main}>{children}</div>
      <aside className={styles.sidebar}>{sidebar}</aside>
    </Container>
  </section>
);

export default SidebarLayout;
