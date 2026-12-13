import { useEffect } from 'react';
import cx from 'src/utils/cx';
import Button from '../Button/Button';
import Container from '../Container/Container';
import styles from './FormPage.module.css';

// A form on its own page: an arrow button to go back, the title, and the form.
// Put the submit button inside FormPage.Actions.
const FormPage = ({ title, onBack, children }) => {
  // The router keeps the previous page's scroll position, so start at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Container className={styles.page}>
      <div className={styles.column}>
        <div className={styles.header}>
          <Button variant="light" shape="circle" aria-label="Back" title="Back" onClick={onBack}>
            <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
          </Button>
          <h1 className={styles.title}>{title}</h1>
        </div>
        {children}
      </div>
    </Container>
  );
};

const Actions = ({ className, ...rest }) => <div className={cx(styles.actions, className)} {...rest} />;

FormPage.Actions = Actions;

export default FormPage;
