import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetAllRobotsQuery } from 'src/app/services/robotApiSlice';
import { useGetAllConsumablesQuery, useGetConsumableByIdQuery } from 'src/app/services/consumableApiSlice';
import { useGetOfferByIdQuery } from 'src/app/services/offerApiSlice';
import Error from 'src/components/Error/Error';
import Loading from 'src/components/Loading/Loading';
import FormPage from 'src/components/FormPage/FormPage';
import RobotForm from 'src/features/cms-feature/components/RobotForm';
import ConsumableForm from 'src/features/cms-feature/components/ConsumableForm';
import CreateMostCompared from 'src/features/cms-feature/components/CreateMostCompared';
import UploadRobotImage from 'src/features/cms-feature/components/UploadRobotImage';
import UploadConsumableImages from 'src/features/cms-feature/components/UploadConsumableImages';
import { EditOfferForm } from 'src/features/home-page-feature/OfferEditor';
import useUpdateOffer from 'src/features/home-page-feature/useUpdateOffer';
import useGoBack from 'src/hooks/useGoBack';

// The admin forms, each on its own page (routes are in App.jsx). The back arrow
// and a successful save both return to the page the form was opened from.

export const CreateRobotPage = () => {
  const { t } = useTranslation();
  const goBack = useGoBack('/robots');
  return (
    <FormPage title={t('createRobot')} onBack={goBack}>
      <RobotForm action="C" onDone={goBack} />
    </FormPage>
  );
};

export const EditRobotPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const goBack = useGoBack(`/robots/${id}`);
  return (
    <FormPage title={t('editRobot')} onBack={goBack}>
      <RobotForm action="U" id={id} onDone={goBack} />
    </FormPage>
  );
};

export const RobotImagePage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const goBack = useGoBack(`/robots/${id}`);
  return (
    <FormPage title={t('changeImage')} onBack={goBack}>
      <UploadRobotImage id={id} onDone={goBack} />
    </FormPage>
  );
};

export const CreateConsumablePage = () => {
  const { t } = useTranslation();
  const goBack = useGoBack('/consumables');
  return (
    <FormPage title={t('createConsumable')} onBack={goBack}>
      <ConsumableForm onDone={goBack} />
    </FormPage>
  );
};

export const EditConsumablePage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const goBack = useGoBack(`/consumables/${id}`);
  const { data, isLoading } = useGetConsumableByIdQuery({ id });
  return (
    <FormPage title={t('editConsumable')} onBack={goBack}>
      {isLoading ? <Loading /> : data ? <ConsumableForm consumable={data} onDone={goBack} /> : <Error />}
    </FormPage>
  );
};

export const ConsumableImagesPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const goBack = useGoBack(`/consumables/${id}`);
  return (
    <FormPage title={t('changeImages')} onBack={goBack}>
      <UploadConsumableImages id={id} onDone={goBack} />
    </FormPage>
  );
};

export const CreateComparisonPage = () => {
  const { t } = useTranslation();
  const goBack = useGoBack('/');
  return (
    <FormPage title={t('addComparison')} onBack={goBack}>
      <CreateMostCompared onDone={goBack} />
    </FormPage>
  );
};

export const EditOfferPage = () => {
  const { id } = useParams();
  const goBack = useGoBack(`/offers/${id}`);
  const { data: robots } = useGetAllRobotsQuery();
  const { data: consumables } = useGetAllConsumablesQuery();
  const { data: offer, isLoading } = useGetOfferByIdQuery({ id });
  const { updateOffer, isSaving } = useUpdateOffer();

  const save = async (composedText, linkDraft) => {
    if (await updateOffer(id, composedText, linkDraft)) goBack();
  };

  return (
    <FormPage title="Edit offer" onBack={goBack}>
      {isLoading ? (
        <Loading />
      ) : offer ? (
        <EditOfferForm
          key={offer.id}
          offer={offer}
          onSave={save}
          isSaving={isSaving}
          cardProps={{ robots, consumables }}
        />
      ) : (
        <Error />
      )}
    </FormPage>
  );
};
