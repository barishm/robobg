import React from 'react';
import { useTranslation } from "react-i18next";
import styles from "./ReleaseDateDisplay.module.css";

const ReleaseDateDisplay = ({ releaseDate }) => {
  const { i18n } = useTranslation();

  if (!releaseDate) {
    return <span className={styles.missing}>N/A</span>; // If releaseDate is null, display "N/A"
  }

  const date = new Date(releaseDate);
  let  formattedDate = date.toLocaleDateString(i18n.language, {
    month: 'long',
    year: 'numeric'
  });

  formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return <>{formattedDate}</>;
};

export default ReleaseDateDisplay;