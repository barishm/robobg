import { useSelector } from "react-redux";
import { useUploadConsumableImagesMutation } from "src/app/services/consumableApiSlice";
import { useState } from "react";
import { toast } from "react-toastify";
import FormPage from "src/components/ui/FormPage/FormPage";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";

const UploadConsumableImages = ({ id, onDone }) => {
  const { accessToken } = useSelector((state) => state.auth);
  const [files, setFiles] = useState([]);
  const [uploadImage, { isLoading }] = useUploadConsumableImagesMutation();

  const handleUploadImage = async () => {
    const formData = new FormData();
    files.forEach((file) => formData.append("file", file));

    try {
      await uploadImage({ id, accessToken, formData }).unwrap();
      toast.success("Images uploaded successfully!");
      onDone();
    } catch (error) {
      toast.error(`Failed to upload images: ${error?.data?.error || "Unknown error"}`);
    }
  };

  return (
    <>
      <Field label="Select Images">
        <Input
          size="sm"
          type="file"
          name="file"
          multiple
          accept="image/*"
          onChange={(e) => setFiles(Array.from(e.target.files))}
        />
      </Field>
      <FormPage.Actions>
        <Button variant="success" disabled={!files.length || isLoading} onClick={handleUploadImage}>
          Upload
        </Button>
      </FormPage.Actions>
    </>
  );
};

export default UploadConsumableImages;
