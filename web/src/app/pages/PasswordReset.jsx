import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useResetPasswordMutation } from "src/app/services/authApiSlice";
import { useTranslation } from "react-i18next";
import { validatePassword } from "src/utils/utils";
import { toast } from "react-toastify";
import AuthCard from "src/components/AuthCard";
import Alert from "src/components/ui/Alert/Alert";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import styles from "./AuthPages.module.css";

const PasswordReset = () => {
  const { t } = useTranslation();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState({ text: "", isError: false });
  const navigate = useNavigate();
  const location = useLocation();
  const [errorMessage, setErrorMessage] = useState("");

  const [resetPassword, { isSuccess, isError, error, isLoading }] =
    useResetPasswordMutation();

  const token = new URLSearchParams(location.search).get("token");

  useEffect(() => {
    if (isSuccess) {
      toast.success(t("auth.passwordChangedToast"));
    } else if (isError) {
      toast.error(t("common.error"));
    }
  }, [isSuccess, isError, error]);


const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validatePassword(newPassword)) {
    setMessage({
      text: t("auth.passwordLength"),
      isError: true,
    });
    return;
  }

  if (newPassword !== confirmPassword) {
    setMessage({
      text: t("auth.passwordsDontMatch"),
      isError: true,
    });
    return;
  }

  try {
    const response = await resetPassword({
      token,
      newPassword,
      confirmPassword,
    }).unwrap();

    setMessage({
      text: t("auth.passwordChanged"),
      isError: false,
    });

    setNewPassword("");
    setConfirmPassword("");

    setTimeout(() => navigate("/login"), 5000);
  } catch (err) {
    setMessage({
      text: t("auth.resetFailed"),
      isError: true,
    });
  }
};

  return (
    <AuthCard>
      <form onSubmit={handleSubmit}>
        <h4>{t("auth.enterNewPassword")}</h4>
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

        <Field label={t("auth.newPassword")} labelPosition="after" spacing="roomy">
          <Input
            type="password"
            autoComplete="new-password"
            name="newPassword"
            value={newPassword}
            required
            filled
            onChange={(e) => {
              setNewPassword(e.target.value);
            }}
          />
        </Field>

        <Field label={t("auth.confirmNewPassword")} labelPosition="after">
          <Input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            required
            filled
            onChange={(e) => {
              setConfirmPassword(e.target.value);
            }}
            name="password"
          />
        </Field>

        <Button type="submit" className={styles.submit} disabled={isLoading || isSuccess}>
          {t("auth.changePassword")}
        </Button>
      </form>
    </AuthCard>
  );
};
export default PasswordReset;
