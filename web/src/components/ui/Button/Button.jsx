import { forwardRef } from 'react';
import cx from 'src/utils/cx';
import styles from './Button.module.css';

const VARIANTS = {
  primary: styles.primary,
  secondary: styles.secondary,
  success: styles.success,
  danger: styles.danger,
  warning: styles.warning,
  light: styles.light,
  dark: styles.dark,
  link: styles.link,
  text: styles.text,
  ghost: styles.ghost,
  'outline-primary': styles.outlinePrimary,
  'outline-danger': styles.outlineDanger,
  'outline-dark': styles.outlineDark,
};

// Shared button. `as` renders it as another element (e.g. a router Link or
// an <a>) with the same look.
//   variant: primary | secondary | success | danger | warning | light | dark
//            | link | text | ghost | outline-primary | outline-danger | outline-dark
//   size:    sm | md
//   shape:   default | pill | circle (square icon button with round corners)
const Button = forwardRef(function Button(
  { as: Component = 'button', variant = 'primary', size = 'md', shape = 'default', block = false, className, type, ...rest },
  ref
) {
  const buttonType = Component === 'button' ? type ?? 'button' : type;
  return (
    <Component
      ref={ref}
      type={buttonType}
      className={cx(
        styles.button,
        VARIANTS[variant],
        size === 'sm' && styles.sm,
        shape === 'pill' && styles.pill,
        shape === 'circle' && styles.circle,
        block && styles.block,
        className
      )}
      {...rest}
    />
  );
});

export default Button;
