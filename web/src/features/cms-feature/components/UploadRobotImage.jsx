import { useSelector } from "react-redux";
import { useUploadRobotImageMutation } from "src/app/services/robotApiSlice";
import { useState } from "react";
import { toast } from "react-toastify";
import FormPage from "src/components/ui/FormPage/FormPage";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";

const UploadRobotImage = ({ id, onDone }) => {
  const { accessToken } = useSelector((state) => state.auth);
  const [file, setFile] = useState(null);
  const [uploadImage, { isLoading }] = useUploadRobotImageMutation();

  const handleUploadImage = async () => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      await uploadImage({ id, accessToken, formData }).unwrap();
      toast.success("Image uploaded successfully!");
      onDone();
    } catch (error) {
      toast.error(`Failed to upload image: ${error?.data?.error || "Unknown error"}`);
    }
  };

  return (
    <>
      <Field label="Image">
        <Input
          size="sm"
          type="file"
          name="file"
          onChange={(e) => {
            setFile(e.target.files[0]);
          }}
        />
      </Field>
      <FormPage.Actions>
        <Button variant="success" disabled={!file || isLoading} onClick={handleUploadImage}>
          Upload
        </Button>
      </FormPage.Actions>
    </>
  );
};

export default UploadRobotImage;
