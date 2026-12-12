import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from 'src/components/ui/Button/Button';
import Switch from 'src/components/ui/Switch/Switch';
import Container from 'src/components/ui/Container/Container';
import styles from './CookieConsent.module.css';

const CookieConsent = () => {
  const { t } = useTranslation();
  const [showDialog, setShowDialog] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [googleAnalyticsEnabled, setGoogleAnalyticsEnabled] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const consent = localStorage.getItem('cookieConsent');
    const gaPreference = localStorage.getItem('googleAnalyticsConsent');
    if (!consent) {
      setShowDialog(true);
    }
    if (gaPreference === 'true') {
      setGoogleAnalyticsEnabled(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('googleAnalyticsConsent', 'true');
    setShowDialog(false);
    // Load Google Analytics
    loadGoogleAnalytics();
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    localStorage.setItem('googleAnalyticsConsent', 'false');
    setShowDialog(false);
  };

  const handleManagePreferences = () => {
    setShowPreferences(true);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('googleAnalyticsConsent', googleAnalyticsEnabled ? 'true' : 'false');
    setShowPreferences(false);
    setShowDialog(false);
    
    if (googleAnalyticsEnabled) {
      loadGoogleAnalytics();
    }
  };

  const handleToggleGoogleAnalytics = () => {
    setGoogleAnalyticsEnabled(!googleAnalyticsEnabled);
  };

  const loadGoogleAnalytics = () => {
    // Initialize dataLayer and gtag function first
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-TE3VZ48F5F');

    // Load Google Analytics script
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-TE3VZ48F5F';
    document.head.appendChild(script);
  };

  // Load GA if consent was already given
  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    const gaConsent = localStorage.getItem('googleAnalyticsConsent');
    if (consent === 'accepted' && gaConsent === 'true' && !window.gtag) {
      loadGoogleAnalytics();
    }
  }, []);

  if (!showDialog) {
    return null;
  }

  return (
    <div className={styles.banner}>
      <Container className={styles.bannerLayout}>
        <div className={styles.bannerText}>
          {showPreferences ? (
            <>
              <h5 className={styles.preferencesTitle}>
                {t('cookies.preferences')}
              </h5>
              <div className={styles.option}>
                <label htmlFor="googleAnalyticsSwitch">
                  <strong>Google Analytics</strong>
                  <span className={styles.optionText}>
                    {t('cookies.analytics')}
                  </span>
                </label>
                <Switch
                  id="googleAnalyticsSwitch"
                  checked={googleAnalyticsEnabled}
                  onChange={handleToggleGoogleAnalytics}
                />
              </div>
            </>
          ) : (
            <>
              <p>
                <strong>{t('cookies.hello')}</strong>
              </p>
              <p>{t('cookies.intro')}</p>
              <ul>
                <li>{t('cookies.useFunctioning')}</li>
                <li>{t('cookies.useAnalysis')}</li>
                <li>{t('cookies.useAds')}</li>
              </ul>
              <p className={styles.fineprint}>{t('cookies.fineprint')}</p>
            </>
          )}
        </div>
        <div className={styles.bannerActions}>
          {showPreferences ? (
            <>
              <Button variant="outline-primary" size="sm" onClick={() => setShowPreferences(false)}>
                {t('cookies.cancel')}
              </Button>
              <Button size="sm" onClick={handleSavePreferences}>
                {t('cookies.save')}
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline-primary" size="sm" onClick={handleDecline}>
                {t('cookies.rejectAll')}
              </Button>
              <Button variant="outline-primary" size="sm" onClick={handleManagePreferences}>
                {t('cookies.managePreferences')}
              </Button>
              <Button size="sm" onClick={handleAccept}>
                {t('cookies.acceptAll')}
              </Button>
            </>
          )}
        </div>
      </Container>
    </div>
  );
};

export default CookieConsent;

