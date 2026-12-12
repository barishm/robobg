import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForgotPasswordMutation } from "src/app/services/authApiSlice";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import AuthCard from "src/components/AuthCard";
import Alert from "src/components/ui/Alert/Alert";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import styles from "./AuthPages.module.css";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [forgotPassword , { isSuccess, isError, error, isLoading }] = useForgotPasswordMutation();
  const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
    if (isSuccess) {
      toast.success(t("auth.recoveryEmailSent"));
    } else if (isError) {
      toast.error(t("common.error"));
    }
  }, [isSuccess, isError, error]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setErrorMessage("Failed to send reset email");
      return;
    }

    try {
      await forgotPassword({ email }).unwrap();
      setEmail("");
    } catch (error) {
      console.error("Contact form submission failed:", error);
    }

    setTimeout(() => {
      navigate("/");
      setSuccessMessage("");
      setErrorMessage("");
    }, 5000);
  };

  return (
    <AuthCard>
      <form onSubmit={handleSubmit}>
        <h5>
          {t("auth.enterEmail")}
        </h5>
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

        <Field label={t("common.email")} labelPosition="after">
          <Input
            type="email"
            name="email"
            value={email}
            required
            filled
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </Field>

        <Button type="submit" className={styles.submit} disabled={isLoading || isSuccess}>
          {t("auth.recoverPassword")}
        </Button>
      </form>
    </AuthCard>
  );
};
export default ForgotPassword;
