import { useTranslation } from "react-i18next";

// How many numbered pages to show around the current one, between the first
// and the last page buttons.
const WINDOW_SIZE = 3;

// Every state is a shade of grey: light grey buttons, a darker grey selected
// page and pale grey disabled buttons (Bootstrap's pagination CSS variables).
const GREY_THEME = {
  "--bs-pagination-color": "#212529",
  "--bs-pagination-bg": "#f8f9fa",
  "--bs-pagination-border-color": "#dee2e6",
  "--bs-pagination-hover-color": "#212529",
  "--bs-pagination-hover-bg": "#e9ecef",
  "--bs-pagination-hover-border-color": "#dee2e6",
  "--bs-pagination-focus-color": "#212529",
  "--bs-pagination-focus-bg": "#e9ecef",
  "--bs-pagination-focus-box-shadow": "0 0 0 0.25rem rgba(108, 117, 125, 0.25)",
  "--bs-pagination-active-color": "#fff",
  "--bs-pagination-active-bg": "#6c757d",
  "--bs-pagination-active-border-color": "#6c757d",
  "--bs-pagination-disabled-color": "#adb5bd",
  "--bs-pagination-disabled-bg": "#f1f3f5",
  "--bs-pagination-disabled-border-color": "#dee2e6",
  gap: "8px",
};

// Separate rounded buttons instead of Bootstrap's joined group.
const LINK_STYLE = {
  borderRadius: "var(--site-radius)",
  marginLeft: 0,
  minWidth: "36px",
  textAlign: "center",
  fontSize: "0.875rem",
  fontWeight: 600,
};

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

  // preventDefault keeps href="#" from adding a "#" history entry; scrolling
  // to the top is what following "#" used to do.
  const goTo = (e, index) => {
    e.preventDefault();
    if (index === Page || index < 0 || index > lastIndex) return;
    setPage(index);
    window.scrollTo({ top: 0 });
  };

  const pageItem = (index) => {
    const active = index === Page;
    return (
      <li key={index} className={active ? "page-item active" : "page-item"} aria-current={active ? "page" : undefined}>
        <a className="page-link" style={LINK_STYLE} href="#" onClick={(e) => goTo(e, index)}>
          {index + 1}
        </a>
      </li>
    );
  };

  const stepItem = (key, label, target, disabled) => (
    <li key={key} className={disabled ? "page-item disabled" : "page-item"}>
      <a
        className="page-link"
        style={LINK_STYLE}
        href="#"
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        onClick={(e) => goTo(e, target)}
      >
        {label}
      </a>
    </li>
  );

  const ellipsis = (key) => (
    <li key={key} className="page-item disabled">
      <span className="page-link" style={LINK_STYLE}>…</span>
    </li>
  );

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <nav aria-label="Pagination">
        <ul className="pagination flex-wrap justify-content-center" style={GREY_THEME}>
          {stepItem("prev", t("previous"), Page - 1, isFirst)}
          {pageItem(0)}
          {windowStart > 1 && ellipsis("start-gap")}
          {windowPages.map(pageItem)}
          {windowEnd < lastIndex - 1 && ellipsis("end-gap")}
          {pageItem(lastIndex)}
          {stepItem("next", t("next"), Page + 1, isLast)}
        </ul>
      </nav>
    </div>
  );
};
export default Pagination;
