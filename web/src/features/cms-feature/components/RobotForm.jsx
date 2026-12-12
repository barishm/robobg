import { useCreateRobotMutation, useUpdateRobotMutation, useGetRobotByIdQuery } from "src/app/services/robotApiSlice";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { cleanFormValues } from "src/utils/utils";
import { useSelector } from "react-redux";
import { useEffect, useState, useRef } from 'react';
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next"
import FormPage from "src/components/ui/FormPage/FormPage";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import Select from "src/components/ui/Select/Select";
import Loading from "src/components/Loading";
import Error from "src/components/Error";
import styles from "./CmsForms.module.css";

const validationSchema = Yup.object({
    brand: Yup.string()
        .required('Brand is required')
        .min(2, 'Brand must be at least 2 characters'),
    model: Yup.string()
        .required('Model is required')
        .min(2, 'Model must be at least 2 characters'),
});

const YES_NO_OPTIONS = [
    { value: "null", label: "N/A" },
    { value: "Y", label: "YES" },
    { value: "N", label: "NO" },
];

// The form's fields, in order. type "yn" is a N/A / YES / NO select; other
// types are inputs, with an optional unit after them. numberOnCreate: a
// number input when creating, free text when editing.
// Fields kept in the data but not shown: display, battery.batteryLife,
// battery.chargingTime, battery.ratedPower, control.scheduling,
// control.irRfRemoteControl, appFeatures.manualMovementControl,
// sensor.dirtSensor, sensor.fullDustbinSensor, otherSpecifications.inTheBox,
// otherSpecifications.warranty.
const FIELD_SECTIONS = [
    {
        fields: [
            { name: "mapping", label: "Mapping", type: "yn" },
            { name: "mappingSensorType", label: "Mapping Sensor Type" },
            { name: "highPrecisionMap", label: "High Precision Map", type: "yn" },
            { name: "ai", label: "AI", type: "yn" },
            { name: "rechargeResume", label: "Recharge Resume", type: "yn" },
            { name: "autoDockAndRecharge", label: "Auto Dock And Recharge", type: "yn" },
            { name: "noiseLevel", label: "Noise Level", unit: "dB" },
            { name: "sideBrushes", label: "Side Brushes" },
            { name: "voicePrompts", label: "Voice Prompts", type: "yn" },
        ],
    },
    {
        title: "Cleaning features",
        fields: [
            { name: "cleaningFeatures.suctionPower", label: "Suction Power", unit: "Pa", numberOnCreate: true },
            { name: "cleaningFeatures.cleaningArea", label: "Cleaning Area", unit: <>m&sup2;</> },
            { name: "cleaningFeatures.dustbinCapacity", label: "Dustbin Capacity", unit: "ml", numberOnCreate: true },
            { name: "cleaningFeatures.disposableDustBagCapacity", label: "Disposable Dust Bag Capacity", unit: "L" },
            { name: "cleaningFeatures.autoDirtDisposal", label: "Auto Dirt Disposal", type: "yn" },
            { name: "cleaningFeatures.barrierCrossHeight", label: "Barrier Cross Height", unit: "mm" },
            { name: "cleaningFeatures.hepaFilter", label: "Hepa Filter", type: "yn" },
            { name: "cleaningFeatures.washableFilter", label: "Washable Filter", type: "yn" },
        ],
    },
    {
        title: "Mopping features",
        fields: [
            { name: "moppingFeatures.wetMopping", label: "Wet Mopping", type: "yn" },
            { name: "moppingFeatures.electricWaterFlowControl", label: "Electric Water Flow Control", type: "yn" },
            { name: "moppingFeatures.waterTankCapacity", label: "Water Tank Capacity", unit: "ml" },
            { name: "moppingFeatures.vibratingMoppingPad", label: "Vibrating Mopping Pad", type: "yn" },
            { name: "moppingFeatures.autoMopLifting", label: "Auto Mop Lifting", type: "yn" },
            { name: "moppingFeatures.autoWaterTankRefilling", label: "Auto Water Tank Refilling", type: "yn" },
            { name: "moppingFeatures.spinningMops", label: "Spinning mops", type: "yn" },
            { name: "moppingFeatures.washingMopsWithWarmWater", label: "Washing Mops With Warm Water", type: "yn" },
            { name: "moppingFeatures.dryingTheMops", label: "Drying The Mops", type: "yn" },
            { name: "moppingFeatures.automaticDetergentDosing", label: "Automatic Detergent Dosing", type: "yn" },
            { name: "moppingFeatures.rollerMop", label: "Roller Mop", type: "yn" },
            { name: "moppingFeatures.autoMopWashing", label: "Auto Mop Washing", type: "yn" },
        ],
    },
    {
        title: "Battery",
        fields: [{ name: "battery.batteryCapacity", label: "Battery Capacity", unit: "mAh" }],
    },
    {
        title: "Control",
        fields: [
            { name: "control.wifiSmartphoneApp", label: "Wifi Smartphone App", type: "yn" },
            { name: "control.wifiFrequencyBand", label: "Wifi Frequency Band", unit: "GHz" },
            { name: "control.amazonAlexaSupport", label: "Amazon Alexa Support", type: "yn" },
            { name: "control.googleAssistantSupport", label: "Google Assistant Support", type: "yn" },
            { name: "control.magneticVirtualWalls", label: "Virtual Walls", type: "yn" },
        ],
    },
    {
        title: "App features",
        fields: [
            { name: "appFeatures.realTimeTracking", label: "Real Time Tracking", type: "yn" },
            { name: "appFeatures.digitalBlockedAreas", label: "Digital Blocked Areas", type: "yn" },
            { name: "appFeatures.zonedCleaning", label: "Zoned Cleaning", type: "yn" },
            { name: "appFeatures.multiFloorMaps", label: "Multi Floor Maps", type: "yn" },
            { name: "appFeatures.selectedRoomCleaning", label: "Selected Room Cleaning", type: "yn" },
            { name: "appFeatures.noMopZones", label: "No Mop Zones", type: "yn" },
        ],
    },
    {
        title: "Sensor",
        fields: [
            { name: "sensor.carpetBoost", label: "Carpet Boost", type: "yn" },
            { name: "sensor.cliffSensor", label: "Cliff Sensor", type: "yn" },
        ],
    },
    {
        title: "Other specifications",
        fields: [
            { name: "otherSpecifications.weight", label: "Weight", unit: "kg" },
            { name: "otherSpecifications.width", label: "Width", unit: "cm" },
            { name: "otherSpecifications.height", label: "Height", unit: "cm" },
            { name: "otherSpecifications.releaseDate", label: "Release Date", type: "date" },
        ],
    },
    {
        title: "Dock specifications",
        fields: [
            { name: "dockSpecifications.weight", label: "Weight", unit: "kg" },
            { name: "dockSpecifications.width", label: "Width", unit: "cm" },
            { name: "dockSpecifications.height", label: "Height", unit: "cm" },
        ],
    },
];

const getIn = (obj, path) => path.split(".").reduce((value, key) => value?.[key], obj);

const SectionTitle = ({ children }) => (
    <>
        <h5 className={styles.sectionTitle}>{children}</h5>
        <hr />
    </>
);

const RobotForm = ({ action = 'C', id = null, onDone }) => {
    // Latest onDone, so the success effects below don't re-run when the
    // parent passes a new function
    const onDoneRef = useRef(onDone);
    onDoneRef.current = onDone;
    const { t } = useTranslation()
    const { accessToken } = useSelector((state) => state.auth);
    const isUpdate = action === 'U' && id;

    const [createRobot, { isLoading: isCreating, isSuccess: isCreateSuccess, isError: isCreateError, error: createError }] = useCreateRobotMutation();
    const [updateRobot, { isLoading: isUpdating, isSuccess: isUpdateSuccess, isError: isUpdateError, error: updateError }] = useUpdateRobotMutation();
    const [purchaseLinks, setPurchaseLinks] = useState([]);
    const { data, isLoading: isLoadingRobot, isFetching, isError: isRobotError } = useGetRobotByIdQuery({ id }, { skip: !isUpdate });
    const [robotData, setRobotData] = useState();

    const addLinkField = () => {
        setPurchaseLinks(prev => [...prev, { name: "", link: "" }]);
    };

    const removeLinkField = () => {
        setPurchaseLinks(prev => prev.slice(0, -1));
    };

    const handleLinkChange = (index, field, value) => {
        // Copy the edited link instead of changing it in place: links loaded
        // from the API are frozen RTK Query cache objects, so assigning to
        // them fails and the input can't be edited.
        setPurchaseLinks(prev =>
            prev.map((link, i) => (i === index ? { ...link, [field]: value } : link))
        );
    };

    useEffect(() => {
        if (isUpdate) {
            setRobotData(data || undefined);
            setPurchaseLinks(data?.purchaseLinks || []);
        }
    }, [data, isUpdate]);

    useEffect(() => {
        if (isCreateSuccess) {
            toast.success("Robot created successfully!");
            onDoneRef.current?.();
        } else if (isCreateError) {
            toast.error(`Failed to create robot: ${createError?.data?.message || createError?.error || "Unknown error"}`);
        }
    }, [isCreateSuccess, isCreateError, createError]);

    useEffect(() => {
        if (isUpdateSuccess) {
            toast.success("Robot updated successfully!");
            onDoneRef.current?.();
        } else if (isUpdateError) {
            toast.error(`Failed to update robot: ${updateError?.data?.message || updateError?.error || "Unknown error"}`);
        }
    }, [isUpdateSuccess, isUpdateError, updateError]);

    const getInitialValues = () => {
        if (isUpdate && robotData) {
            return {
                id: robotData.id,
                brand: robotData?.brand || "",
                model: robotData?.model || "",
                bests: robotData?.bests ?? "null",
                mapping: robotData?.mapping ?? "null",
                mappingSensorType: robotData?.mappingSensorType || "",
                highPrecisionMap: robotData?.highPrecisionMap ?? "null",
                ai: robotData?.ai ?? "null",
                rechargeResume: robotData?.rechargeResume ?? "null",
                autoDockAndRecharge: robotData?.autoDockAndRecharge ?? "null",
                noiseLevel: robotData?.noiseLevel || "",
                display: robotData?.display ?? "null",
                sideBrushes: robotData?.sideBrushes || "",
                voicePrompts: robotData?.voicePrompts ?? "null",
                cleaningFeatures: {
                    suctionPower: robotData?.cleaningFeatures?.suctionPower || "",
                    cleaningArea: robotData?.cleaningFeatures?.cleaningArea || "",
                    dustbinCapacity: robotData?.cleaningFeatures?.dustbinCapacity || "",
                    disposableDustBagCapacity: robotData?.cleaningFeatures?.disposableDustBagCapacity || "",
                    autoDirtDisposal: robotData?.cleaningFeatures?.autoDirtDisposal ?? "null",
                    barrierCrossHeight: robotData?.cleaningFeatures?.barrierCrossHeight || "",
                    hepaFilter: robotData?.cleaningFeatures?.hepaFilter ?? "null",
                    washableFilter: robotData?.cleaningFeatures?.washableFilter ?? "null"
                },
                moppingFeatures: {
                    wetMopping: robotData?.moppingFeatures?.wetMopping ?? "null",
                    electricWaterFlowControl: robotData?.moppingFeatures?.electricWaterFlowControl ?? "null",
                    waterTankCapacity: robotData?.moppingFeatures?.waterTankCapacity || "",
                    vibratingMoppingPad: robotData?.moppingFeatures?.vibratingMoppingPad ?? "null",
                    autoMopLifting: robotData?.moppingFeatures?.autoMopLifting ?? "null",
                    autoWaterTankRefilling: robotData?.moppingFeatures?.autoWaterTankRefilling ?? "null",
                    autoMopWashing: robotData?.moppingFeatures?.autoMopWashing ?? "null",
                    spinningMops: robotData?.moppingFeatures?.spinningMops ?? "null",
                    washingMopsWithWarmWater: robotData?.moppingFeatures?.washingMopsWithWarmWater ?? "null",
                    dryingTheMops: robotData?.moppingFeatures?.dryingTheMops ?? "null",
                    automaticDetergentDosing: robotData?.moppingFeatures?.automaticDetergentDosing ?? "null",
                    rollerMop: robotData?.moppingFeatures?.rollerMop ?? "null",
                },
                battery: {
                    batteryCapacity: robotData?.battery?.batteryCapacity || "",
                    batteryLife: robotData?.battery?.batteryLife || "",
                    chargingTime: robotData?.battery?.chargingTime || "",
                    ratedPower: robotData?.battery?.ratedPower || ""
                },
                control: {
                    scheduling: robotData?.control?.scheduling ?? "null",
                    wifiSmartphoneApp: robotData?.control?.wifiSmartphoneApp ?? "null",
                    wifiFrequencyBand: robotData?.control?.wifiFrequencyBand || "",
                    amazonAlexaSupport: robotData?.control?.amazonAlexaSupport ?? "null",
                    googleAssistantSupport: robotData?.control?.googleAssistantSupport ?? "null",
                    magneticVirtualWalls: robotData?.control?.magneticVirtualWalls ?? "null",
                    irRfRemoteControl: robotData?.control?.irRfRemoteControl ?? "null"
                },
                appFeatures: {
                    realTimeTracking: robotData?.appFeatures?.realTimeTracking ?? "null",
                    digitalBlockedAreas: robotData?.appFeatures?.digitalBlockedAreas ?? "null",
                    zonedCleaning: robotData?.appFeatures?.zonedCleaning ?? "null",
                    multiFloorMaps: robotData?.appFeatures?.multiFloorMaps ?? "null",
                    manualMovementControl: robotData?.appFeatures?.manualMovementControl ?? "null",
                    selectedRoomCleaning: robotData?.appFeatures?.selectedRoomCleaning ?? "null",
                    noMopZones: robotData?.appFeatures?.noMopZones ?? "null"
                },
                sensor: {
                    carpetBoost: robotData?.sensor?.carpetBoost ?? "null",
                    cliffSensor: robotData?.sensor?.cliffSensor ?? "null",
                    dirtSensor: robotData?.sensor?.dirtSensor ?? "null",
                    fullDustbinSensor: robotData?.sensor?.fullDustbinSensor ?? "null"
                },
                otherSpecifications: {
                    weight: robotData?.otherSpecifications?.weight || "",
                    width: robotData?.otherSpecifications?.width || "",
                    height: robotData?.otherSpecifications?.height || "",
                    inTheBox: robotData?.otherSpecifications?.inTheBox || "",
                    releaseDate: robotData?.otherSpecifications?.releaseDate || "",
                    warranty: robotData?.otherSpecifications?.warranty || ""
                },
                dockSpecifications: {
                    weight: robotData?.dockSpecifications?.weight || "",
                    width: robotData?.dockSpecifications?.width || "",
                    height: robotData?.dockSpecifications?.height || ""
                }
            };
        }
        // Default create values
        return {
            brand: "",
            model: "",
            bests: "null",
            mapping: "null",
            mappingSensorType: "",
            highPrecisionMap: "null",
            ai: "null",
            rechargeResume: "null",
            autoDockAndRecharge: "null",
            noiseLevel: "",
            display: "null",
            sideBrushes: "",
            voicePrompts: "null",
            cleaningFeatures: {
                suctionPower: "",
                cleaningArea: "",
                dustbinCapacity: "",
                disposableDustBagCapacity: "",
                autoDirtDisposal: "null",
                barrierCrossHeight: "",
                hepaFilter: "null",
                washableFilter: "null"
            },
            moppingFeatures: {
                wetMopping: "null",
                electricWaterFlowControl: "null",
                waterTankCapacity: "",
                vibratingMoppingPad: "null",
                autoMopLifting: "null",
                autoWaterTankRefilling: "null",
                autoMopWashing: "null",
                spinningMops: "null",
                washingMopsWithWarmWater: "null",
                dryingTheMops: "null",
                automaticDetergentDosing: "null",
                rollerMop: "null"
            },
            battery: {
                batteryCapacity: "",
                batteryLife: "",
                chargingTime: "",
                ratedPower: ""
            },
            control: {
                scheduling: "null",
                wifiSmartphoneApp: "null",
                wifiFrequencyBand: "",
                amazonAlexaSupport: "null",
                googleAssistantSupport: "null",
                magneticVirtualWalls: "null",
                irRfRemoteControl: "null"
            },
            appFeatures: {
                realTimeTracking: "null",
                digitalBlockedAreas: "null",
                zonedCleaning: "null",
                multiFloorMaps: "null",
                manualMovementControl: "null",
                selectedRoomCleaning: "null",
                noMopZones: "null"
            },
            sensor: {
                carpetBoost: "null",
                cliffSensor: "null",
                dirtSensor: "null",
                fullDustbinSensor: "null"
            },
            otherSpecifications: {
                weight: "",
                width: "",
                height: "",
                inTheBox: "",
                releaseDate: "",
                warranty: ""
            },
            dockSpecifications: {
                weight: "",
                width: "",
                height: ""
            }
        };
    };

    const handleSubmit = async (robotBody) => {
        try {
            if (isUpdate) {
                await updateRobot({ robotBody, accessToken }).unwrap();
            } else {
                await createRobot({ robotBody, accessToken }).unwrap();
            }
        } catch (error) {
            console.error("Form submission error:", error);
        }
    };

    const formik = useFormik({
        enableReinitialize: isUpdate,
        initialValues: getInitialValues(),
        validationSchema: validationSchema,
        onSubmit: values => {
            const robotBody = cleanFormValues(values);
            robotBody.purchaseLinks = purchaseLinks;
            handleSubmit(robotBody);
        },
    });

    const submitButtonText = action === 'U' ? t("Edit") : t("Create");
    const submitButtonVariant = action === 'U' ? "primary" : "success";

    // Show loading state in update mode when data is not yet loaded
    // Only show loading if we have an id and are actually fetching, or if we have an id but no data yet
    const showLoading = action === 'U' && id && (isLoadingRobot || isFetching || !robotData);

    const renderField = (field) => {
        const value = getIn(formik.values, field.name);
        if (field.type === "yn") {
            return (
                <Field key={field.name} label={field.label}>
                    <Select
                        size="sm"
                        name={field.name}
                        onChange={formik.handleChange}
                        value={value ?? "null"}
                        options={YES_NO_OPTIONS}
                    />
                </Field>
            );
        }
        const type = field.type ?? (field.numberOnCreate && !isUpdate ? "number" : "text");
        return (
            <Field key={field.name} label={field.label}>
                <Input
                    size="sm"
                    type={type}
                    name={field.name}
                    onChange={formik.handleChange}
                    value={value || ""}
                    suffix={field.unit}
                />
            </Field>
        );
    };

    const fieldError = (name) => (formik.touched[name] && formik.errors[name]) || undefined;

    if (isRobotError) return <Error />;

    return (
        <form onSubmit={formik.handleSubmit}>
            {showLoading ? (
                <Loading />
            ) : (
                <>
                    <Field label="Brand" error={fieldError("brand")}>
                        <Input
                            size="sm"
                            type="text"
                            id="brand"
                            name="brand"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.brand || ""}
                        />
                    </Field>
                    <Field label="Model" error={fieldError("model")}>
                        <Input
                            size="sm"
                            type="text"
                            id="model"
                            name="model"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.model || ""}
                        />
                    </Field>
                    <Field label="One of bests">
                        <Input size="sm" type="number" name="bests" onChange={formik.handleChange} value={formik.values.bests} />
                    </Field>

                    {FIELD_SECTIONS.map((section, index) => (
                        <div key={section.title ?? index}>
                            {section.title && <SectionTitle>{section.title}</SectionTitle>}
                            {section.fields.map(renderField)}
                        </div>
                    ))}

                    {purchaseLinks.length > 0 && (
                        <>
                            <SectionTitle>Purchase links</SectionTitle>
                            <div className={styles.row}>
                                {purchaseLinks.map((link, index) => (
                                    <div key={index}>
                                        <Field label={`Link name #${index + 1}`}>
                                            <Input
                                                size="sm"
                                                type="text"
                                                value={link.name}
                                                onChange={(e) => handleLinkChange(index, "name", e.target.value)}
                                            />
                                        </Field>
                                        <Field label={`Link url #${index + 1}`}>
                                            <Input
                                                size="sm"
                                                type="text"
                                                value={link.link}
                                                onChange={(e) => handleLinkChange(index, "link", e.target.value)}
                                            />
                                        </Field>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </>
            )}
            <FormPage.Actions>
                <Button variant="danger" onClick={removeLinkField} aria-label="Remove purchase link">
                    <b>-</b>
                </Button>
                <Button variant="success" onClick={addLinkField} aria-label="Add purchase link">
                    <b>+</b>
                </Button>
                <Button type="submit" variant={submitButtonVariant} disabled={showLoading || isCreating || isUpdating}>
                    {submitButtonText}
                </Button>
            </FormPage.Actions>
        </form>
    );
};

export default RobotForm;
