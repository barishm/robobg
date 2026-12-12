import { Fragment, useState, useEffect, useRef } from 'react';
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  useCreateConsumableMutation,
  useUpdateConsumableMutation
} from 'src/app/services/consumableApiSlice';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import FormPage from "src/components/ui/FormPage/FormPage";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import Select from "src/components/ui/Select/Select";
import styles from "./CmsForms.module.css";

const ConsumableForm = ({ consumable = null, onDone }) => {
  // Latest onDone, so the success effects below don't re-run when the
  // parent passes a new function
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const isEditMode = !!consumable;
  const { accessToken } = useSelector((state) => state.auth);

  // Mutations
  const [createConsumable, createStatus] = useCreateConsumableMutation();
  const [updateConsumable, updateStatus] = useUpdateConsumableMutation();

  // Status Helpers
  const { isLoading, isSuccess, isError, error } = isEditMode ? updateStatus : createStatus;

  // Query
  const { data: robots = [] } = useGetAllRobotsQuery();

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [promoPrice, setPromoPrice] = useState("");
  const [robotIds, setRobotIds] = useState([]);

  // Sync state when consumable prop changes (for Edit mode)
  useEffect(() => {
    if (isEditMode && consumable) {
      setTitle(consumable.title || "");
      setDescription(consumable.description || "");
      setPrice(consumable.price || "");
      setPromoPrice(consumable.promoPrice || "");
      setRobotIds(consumable.robots?.map((r) => String(r.id)) || []);
    } else {
      resetForm();
    }
  }, [consumable, isEditMode]);

  // Notifications
  useEffect(() => {
    if (isSuccess) {
      toast.success(`Consumable ${isEditMode ? "updated" : "created"} successfully!`);
      onDoneRef.current?.();
    } else if (isError) {
      toast.error(`Error: ${error?.data?.message || "Operation failed"}`);
    }
  }, [isSuccess, isError, error, isEditMode]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPrice("");
    setPromoPrice("");
    setRobotIds([]);
  };

const handleSubmit = async (e) => {
    e.preventDefault();

    // Helper to switch empty string to null, or keep the original value
    const formatValue = (val) => (val === "" ? null : val);

    try {
      const json = {
        title: formatValue(title),
        description: formatValue(description),
        price: formatValue(price),
        promoPrice: formatValue(promoPrice),
        robotIds: formatValue(robotIds),
      };

      if (isEditMode) {
        // Include the ID for updates
        await updateConsumable({ 
          json: { id: consumable.id, ...json }, 
          accessToken 
        }).unwrap();
      } else {
        await createConsumable({ json, accessToken }).unwrap();
        resetForm();
      }
    } catch (err) {
      // Error handled by useEffect notification
    }
  };

  const handleRobotChange = (index, value) => {
    const updated = [...robotIds];
    updated[index] = value;
    setRobotIds(updated);
  };

  const addRobotField = () => setRobotIds([...robotIds, ""]);
  const removeRobotField = () => setRobotIds(robotIds.length > 0 ? robotIds.slice(0, -1) : []);

  const robotOptions = [...robots]
    .sort((a, b) => a.model.localeCompare(b.model))
    .map((robot) => ({ value: String(robot.id), label: robot.model }));

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Title">
        <Input size="sm" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </Field>
      <Field label="Description">
        <Input size="sm" type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <Field label="Price">
        <Input size="sm" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
      </Field>
      <Field label="Promo price">
        <Input size="sm" type="number" value={promoPrice} onChange={(e) => setPromoPrice(e.target.value)} />
      </Field>

      <div className={styles.row}>
        {robotIds.map((currentId, index) => (
          <Fragment key={index}>
            <label className={styles.robotLabel} htmlFor={`consumableRobot${index}`}>
              Robot #{index + 1}
            </label>
            <Select
              id={`consumableRobot${index}`}
              size="sm"
              className={styles.robotSelect}
              value={currentId}
              onChange={(e) => handleRobotChange(index, e.target.value)}
              placeholder="Select a Robot"
              options={robotOptions}
            />
          </Fragment>
        ))}
      </div>

      <FormPage.Actions>
        <Button variant="danger" onClick={removeRobotField} aria-label="Remove robot">
          <b>-</b>
        </Button>
        <Button variant="success" onClick={addRobotField} aria-label="Add robot">
          <b>+</b>
        </Button>
        <Button type="submit" variant="primary" disabled={isLoading}>
          {isEditMode ? "Edit" : "Create"}
        </Button>
      </FormPage.Actions>
    </form>
  );
};

export default ConsumableForm;
