import { useTranslation } from "react-i18next";
import cx from "src/utils/cx";
import styles from "./Pagination.module.css";

// How many numbered pages to show around the current one, between the first
// and the last page buttons.
const WINDOW_SIZE = 3;

// [Previous] [1] … [4] [5] [6] … [10] [Next]
// The numbered window follows the current page, and "…" marks skipped
// pages. Page is 0-based.
const Pagination = ({ Page, setPage, totalPages }) => {
  const { t } = useTranslation();

  if (!totalPages || totalPages <= 1) return null;

  const lastIndex = totalPages - 1;
  const isFirst = Page <= 0;
  const isLast = Page >= lastIndex;

  // Window of page indexes between the first (0) and the last page
  let windowStart = Math.max(1, Page - Math.floor(WINDOW_SIZE / 2));
  let windowEnd = Math.min(lastIndex - 1, windowStart + WINDOW_SIZE - 1);
  windowStart = Math.max(1, Math.min(windowStart, windowEnd - WINDOW_SIZE + 1));
  const windowPages = [];
  for (let i = windowStart; i <= windowEnd; i++) windowPages.push(i);

  const goTo = (index) => {
    if (index === Page || index < 0 || index > lastIndex) return;
    setPage(index);
    window.scrollTo({ top: 0 });
  };

  const pageItem = (index) => {
    const active = index === Page;
    return (
      <li key={index}>
        <button
          type="button"
          className={cx(styles.link, active && styles.active)}
          aria-current={active ? "page" : undefined}
          onClick={() => goTo(index)}
        >
          {index + 1}
        </button>
      </li>
    );
  };

  const stepItem = (key, label, target, disabled) => (
    <li key={key}>
      <button type="button" className={styles.link} disabled={disabled} onClick={() => goTo(target)}>
        {label}
      </button>
    </li>
  );

  const ellipsis = (key) => (
    <li key={key}>
      <span className={cx(styles.link, styles.gap)}>…</span>
    </li>
  );

  return (
    <nav aria-label="Pagination" className={styles.nav}>
      <ul className={styles.list}>
        {stepItem("prev", t("previous"), Page - 1, isFirst)}
        {pageItem(0)}
        {windowStart > 1 && ellipsis("start-gap")}
        {windowPages.map(pageItem)}
        {windowEnd < lastIndex - 1 && ellipsis("end-gap")}
        {pageItem(lastIndex)}
        {stepItem("next", t("next"), Page + 1, isLast)}
      </ul>
    </nav>
  );
};
export default Pagination;
