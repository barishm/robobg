import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import ConfirmBar from "src/components/ui/ConfirmBar/ConfirmBar";

// Confirmation bar that deletes an item. deleteMutationHook is the RTK Query
// hook of that item type; onDeleted runs after the delete succeeds.
const DeleteConfirm = ({ id, deleteMutationHook, message, onCancel, onDeleted }) => {
  const [deleteItem, { isLoading }] = deleteMutationHook();
  const { accessToken } = useSelector((state) => state.auth);

  const handleDelete = async () => {
    try {
      await deleteItem({ id, accessToken }).unwrap();
      toast.success("Item deleted successfully!");
      onDeleted();
    } catch (error) {
      toast.error(`Failed to delete item: ${error?.data?.message || "Unknown error"}`);
    }
  };

  return <ConfirmBar message={message} busy={isLoading} onConfirm={handleDelete} onCancel={onCancel} />;
};

export default DeleteConfirm;
