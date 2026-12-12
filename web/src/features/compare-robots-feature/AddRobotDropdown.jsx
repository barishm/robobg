import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetAllRobotsQuery, useLazyGetRobotByIdQuery } from 'src/app/services/robotApiSlice';
import Button from 'src/components/ui/Button/Button';
import DataListInput from 'src/components/ui/DataListInput/DataListInput';
import styles from './AddRobotDropdown.module.css';

const AddRobotDropdown = ({ robots, onAddRobot }) => {
  const [model, setModel] = useState('');
  const { t } = useTranslation();
  const { data: allModels = [] } = useGetAllRobotsQuery();
  const [triggerAdd] = useLazyGetRobotByIdQuery();

  const handleAdd = async () => {
    const foundItem = allModels.find((item) => item.model === model);

    if (!foundItem) {
      console.warn('Robot model not found');
      return;
    }

    // Prevent duplicate additions
    if (robots.some((r) => r.id === foundItem.id)) {
      console.warn('Robot already added');
      setModel('');
      return;
    }

    try {
      const response = await triggerAdd({ id: foundItem.id }).unwrap();
      if (response) {
        onAddRobot(response);
      }
    } catch (error) {
      console.error('Error adding robot:', error);
    }

    setModel('');
  };

  const placeholder = t('compare.chooseRobot');

  return (
    <div className={styles.row}>
      <DataListInput
        chevron
        className={styles.input}
        value={model}
        name="Model"
        listId="datalistOptions"
        id="Model"
        aria-label={placeholder}
        placeholder={placeholder}
        options={allModels
          .slice()
          .sort((a, b) => a.model.localeCompare(b.model))
          .map((item) => ({ key: item.id, value: item.model }))}
        onChange={(e) => setModel(e.target.value)}
      />
      <Button className={styles.addButton} onClick={handleAdd}>
        <i className="fa-solid fa-plus" aria-hidden="true"></i>
        {t('compare.add')}
      </Button>
    </div>
  );
};

export default AddRobotDropdown;
