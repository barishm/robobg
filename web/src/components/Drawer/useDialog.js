import { useEffect, useRef } from 'react';

// Opens/closes a native <dialog> to match the `open` prop. The dialog stays
// in the DOM while closed, so form state inside it survives closing, and
// Escape or a click on the backdrop call onClose.
const useDialog = (open, onClose) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const dialogProps = {
    ref,
    onCancel: (e) => {
      // Escape: let React state decide, so `open` stays the source of truth
      e.preventDefault();
      onClose?.();
    },
    // A click on the dialog element itself (not its content) is the backdrop
    onMouseDown: (e) => {
      if (e.target === e.currentTarget) onClose?.();
    },
  };
  return dialogProps;
};

export default useDialog;
