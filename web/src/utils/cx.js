// Joins class names, skipping falsy values: cx(styles.a, on && styles.b)
const cx = (...names) => names.filter(Boolean).join(' ');

export default cx;
