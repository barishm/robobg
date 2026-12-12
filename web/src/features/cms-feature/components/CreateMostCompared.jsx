import { useSelector } from "react-redux";
import { useGetAllRobotsQuery } from "src/app/services/robotApiSlice";
import { useCreateMostComparesMutation } from "src/app/services/mostComparesApiSlice";
import { useState } from "react";
import { toast } from "react-toastify";
import FormPage from "src/components/ui/FormPage/FormPage";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import DataListInput from "src/components/ui/DataListInput/DataListInput";
import styles from "./CmsForms.module.css";

const initialState = {
  order: "",
  robot1: "",
  robot2: "",
  robot3: "",
};

const ROBOT_FIELDS = [
  { name: "robot1", placeholder: "Select 1st robot from list" },
  { name: "robot2", placeholder: "Select 2nd robot from list" },
  { name: "robot3", placeholder: "Select 3th robot from list" },
];

const CreateMostCompared = ({ onDone }) => {
  const [MostCompared, setMostCompared] = useState(initialState);

  const { accessToken } = useSelector((state) => state.auth);
  const { data: allModels } = useGetAllRobotsQuery();
  const [createMostCompared, { isLoading }] = useCreateMostComparesMutation();

  const handleChange = (e) => {
    setMostCompared({
      ...MostCompared,
      [e.target.name]: e.target.value,
    });
  };

  const create = async () => {
    const findIdByModel = (model) => {
      const robot = allModels?.find((item) => item.model === model);
      return robot ? Number(robot.id) : null;
    };

    const { order, robot1, robot2, robot3 } = MostCompared;

    const jsonBody = {
      order: Number(order),
      robot1: findIdByModel(robot1),
      robot2: findIdByModel(robot2),
      robot3: findIdByModel(robot3),
    };
    try {
      await createMostCompared({ jsonBody, accessToken }).unwrap();
      toast.success("Most compared entry created successfully!");
      onDone();
    } catch (error) {
      toast.error(`Failed to create most compared: ${error?.data?.message || "Unknown error"}`);
    }
  };

  const modelOptions = (allModels ?? []).map((item) => ({ key: item.id, value: item.model }));

  return (
    <>
      <Field label="Order">
        <Input size="sm" type="number" name="order" onChange={handleChange} value={MostCompared.order} />
      </Field>
      {ROBOT_FIELDS.map(({ name, placeholder }) => (
        <div className={styles.row} key={name}>
          <DataListInput
            options={modelOptions}
            placeholder={placeholder}
            aria-label={placeholder}
            name={name}
            onChange={handleChange}
            value={MostCompared[name]}
          />
        </div>
      ))}
      <FormPage.Actions>
        <Button variant="success" disabled={isLoading} onClick={create}>
          Add
        </Button>
      </FormPage.Actions>
    </>
  );
};

export default CreateMostCompared;
