import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { useContactUsFormMutation } from 'src/app/services/contactUsApiSlice';
import { toast } from "react-toastify";
import { useSearchParams } from 'react-router-dom';
import Container from 'src/components/ui/Container/Container';
import Button from 'src/components/ui/Button/Button';
import Field from 'src/components/ui/Field/Field';
import Input from 'src/components/ui/Input/Input';
import TextArea from 'src/components/ui/TextArea/TextArea';
import { CHAT_APPS, chatLinkProps } from 'src/utils/chatApps';
import cx from 'src/utils/cx';
import styles from './Contact.module.css';

const Contact = () => {
  const { t } = useTranslation();
  const [isCooldown, setIsCooldown] = useState(false);

  const [searchParams] = useSearchParams();
  const urlMessage = searchParams.get('message');

  const [contactUs, { isSuccess, isError, error, isLoading }] = useContactUsFormMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success(t('contact.sent'));
      setIsCooldown(true);
      const timer = setTimeout(() => setIsCooldown(false), 6000); // 6 seconds
      return () => clearTimeout(timer);
    } else if (isError) {
      toast.error(t('common.error'));
    }
  }, [isSuccess, isError, error]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    if (urlMessage) {
      setFormData((prev) => ({
        ...prev,
        message: urlMessage // searchParams.get() automatically decodes the URI text for you!
      }));
    }
  }, [urlMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value.trim(),
      email: e.target.email.value.trim(),
      message: e.target.message.value.trim(),
    };

    if (formData.name.length < 2) {
      return toast.error(t('contact.invalidName'));
    }
    const isValidEmail = (email) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail(formData.email)) {
      return toast.error(t('contact.invalidEmail'));
    }
    if (formData.message.length < 5) {
      return toast.error(t('contact.messageTooShort'));
    }

    try {
      await contactUs(formData).unwrap();
    } catch (error) {
      console.error('Contact form submission failed:', error);
    }
  };

  return (
    <Container className={styles.page}>
      <div className={styles.card}>
        <section className={styles.chat}>
          <h1 className={styles.title}>{t('contact.title')}</h1>
          <p className={styles.intro}>{t('contact.intro')}</p>
          <ul className={styles.apps}>
            {CHAT_APPS.map((app) => (
              <li key={app.key}>
                <a className={styles.app} {...chatLinkProps(app)}>
                  <span className={cx(styles.appIcon, styles[app.key])} aria-hidden="true">
                    <i className={app.icon}></i>
                  </span>
                  <span className={styles.appName}>{app.name}</span>
                  <span className={styles.appArrow} aria-hidden="true">
                    <i className="fa-solid fa-chevron-right"></i>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.formTitle}>{t('contact.formTitle')}</h2>
          <div className={styles.row}>
            <Field label={t('contact.name')}>
              <Input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </Field>
            <Field label={t('common.email')}>
              <Input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </Field>
          </div>
          <Field label={t('contact.message')}>
            <TextArea tall name="message" required value={formData.message} onChange={handleChange} />
          </Field>
          <Button type="submit" className={styles.submit} disabled={isLoading || isCooldown}>
            {isLoading ? t('contact.sending') : t('contact.submit')}
          </Button>
        </form>
      </div>
    </Container>
  );
};
export default Contact;
