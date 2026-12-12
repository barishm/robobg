import { forwardRef, useId } from 'react';
import Input from '../Input/Input';

// Text input with browser suggestions (<datalist>). `options` is a list of
// strings, or of { key, value } objects.
const DataListInput = forwardRef(function DataListInput({ options = [], listId, ...rest }, ref) {
  const generatedId = useId();
  const id = listId ?? `datalist-${generatedId}`;
  return (
    <>
      <Input ref={ref} list={id} autoComplete="off" {...rest} />
      <datalist id={id}>
        {options.map((option) =>
          typeof option === 'string' ? (
            <option key={option} value={option} />
          ) : (
            <option key={option.key ?? option.value} value={option.value} />
          )
        )}
      </datalist>
    </>
  );
});

export default DataListInput;
