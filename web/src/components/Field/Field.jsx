import { Children, cloneElement, isValidElement, useId } from 'react';
import cx from 'src/utils/cx';
import styles from './Field.module.css';

// A form row: label, the control (single child), and an optional error or
// hint under it. Wires the label's htmlFor and aria-describedby to the
// control. labelPosition "after" puts the label under the control.
// spacing: md (default) | roomy (more room below, for the auth forms)
// htmlFor: when the child is a wrapper (e.g. a row with an input and a
// button), the id of the input inside it that the label belongs to.
const Field = ({ label, error, hint, labelPosition = 'before', spacing = 'md', htmlFor, className, labelAction, children }) => {
  const generatedId = useId();
  const child = Children.only(children);
  const wrapsControl = Boolean(htmlFor);
  const controlId = htmlFor || (isValidElement(child) && child.props.id) || `field-${generatedId}`;
  const messageId = error || hint ? `${controlId}-message` : undefined;
  // Our form components take `invalid`; plain DOM elements don't
  const isComponent = isValidElement(child) && typeof child.type !== 'string';

  const control =
    isValidElement(child) && !wrapsControl
      ? cloneElement(child, {
          id: controlId,
          'aria-describedby': messageId,
          ...(isComponent && { invalid: child.props.invalid ?? Boolean(error) }),
        })
      : child;

  const labelNode =
    label !== undefined &&
    (labelAction ? (
      <div className={styles.labelRow}>
        <label htmlFor={controlId} className={styles.labelInline}>
          {label}
        </label>
        {labelAction}
      </div>
    ) : (
      <label htmlFor={controlId} className={labelPosition === 'after' ? styles.labelAfter : styles.label}>
        {label}
      </label>
    ));

  return (
    <div className={cx(styles.field, spacing === 'roomy' && styles.roomy, className)}>
      {labelPosition === 'before' && labelNode}
      {control}
      {error ? (
        <div id={messageId} className={styles.error}>
          {error}
        </div>
      ) : (
        hint && (
          <div id={messageId} className={styles.hint}>
            {hint}
          </div>
        )
      )}
      {labelPosition === 'after' && labelNode}
    </div>
  );
};

export default Field;
