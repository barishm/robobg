import { useCallback, useEffect, useState } from 'react';
import cx from 'src/utils/cx';
import styles from './Carousel.module.css';

const AUTOPLAY_MS = 5000;

// Image slider with dots and prev/next arrows. Slides itself every 5s
// unless hovered or focused.
//   slides:      array of anything
//   renderSlide: (slide, index) => node
//   renderThumb: (slide, index) => node, shows a row of thumbnails under the
//                slides instead of the dots
const Carousel = ({ slides, renderSlide, renderThumb, label = 'Images', className }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((next) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [count, paused]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [index, count]);

  return (
    <section
      className={className}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.stage}>
        <div className={styles.viewport}>
          <div className={styles.track} style={{ '--carousel-index': index }}>
            {slides.map((slide, i) => (
              <div
                key={i}
                className={styles.slide}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${count}`}
                aria-hidden={i !== index}
              >
                {renderSlide(slide, i)}
              </div>
            ))}
          </div>
        </div>

        {count > 1 && (
          <>
            {!renderThumb && (
              <div className={styles.indicators}>
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={cx(styles.indicator, i === index && styles.indicatorActive)}
                    aria-label={`Slide ${i + 1}`}
                    aria-current={i === index || undefined}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
            )}
            <button type="button" className={cx(styles.control, styles.prev)} aria-label="Previous" onClick={() => go(index - 1)}>
              <span className={styles.controlIcon} aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M11.35 1.65a.5.5 0 0 1 0 .7L5.71 8l5.64 5.65a.5.5 0 0 1-.7.7l-6-6a.5.5 0 0 1 0-.7l6-6a.5.5 0 0 1 .7 0z" fill="currentColor" />
                </svg>
              </span>
            </button>
            <button type="button" className={cx(styles.control, styles.next)} aria-label="Next" onClick={() => go(index + 1)}>
              <span className={styles.controlIcon} aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M4.65 1.65a.5.5 0 0 1 .7 0l6 6a.5.5 0 0 1 0 .7l-6 6a.5.5 0 0 1-.7-.7L10.29 8 4.65 2.35a.5.5 0 0 1 0-.7z" fill="currentColor" />
                </svg>
              </span>
            </button>
          </>
        )}
      </div>

      {renderThumb && count > 1 && (
        <div className={styles.thumbs}>
          {slides.map((slide, i) => (
            <button
              key={i}
              type="button"
              className={cx(styles.thumb, i === index && styles.thumbActive)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
            >
              {renderThumb(slide, i)}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default Carousel;
