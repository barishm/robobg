import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useRegisterMutation } from "src/app/services/authApiSlice";
import { validatePassword, validateUsername, isEmailInvalid } from "src/utils/utils";
import { toast } from "react-toastify";
import AuthCard from "src/components/AuthCard";
import Alert from "src/components/ui/Alert/Alert";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import styles from "./AuthPages.module.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [register] = useRegisterMutation();
  const [invalidUsername,setInvalidUsername] = useState(false);
  const [invalidEmail,setInvalidEmail] = useState(false);
  const [invalidPassword,setInvalidPassword] = useState(false);





const sendRequest = async (e) => {
  let dontContinue = false;

  if (!validateUsername(username)) {
    setInvalidUsername(true);
    dontContinue = true;
  }

  if (isEmailInvalid(email)) {
    setInvalidEmail(true);
    dontContinue = true;
  }

  if (!validatePassword(password)) {
    setInvalidPassword(true);
    dontContinue = true;
  }

  if (dontContinue) return;

  try {
    await register({ username, email, password, confirmPassword }).unwrap();
    const successMsg = "Account is created successfully!";
    setSuccessMessage(successMsg);
    setErrorMessage("");
    toast.success(successMsg);
    setUsername("");
    setPassword("");
    setTimeout(() => {
      navigate("/");
    }, 2000);
  } catch (err) {
    const errorMsg = err.data ? err.data.message : "An error occurred during registration.";
    setErrorMessage(errorMsg);
    setSuccessMessage("");
    toast.error(errorMsg);
    setTimeout(() => {
      setErrorMessage("");
    }, 2000);
  }
};

  const inputHandler = () => {
    sendRequest();
    setUsername("");
    setPassword("");
    setEmail("");
    setConfirmPassword("");
  };
  return (
    <AuthCard spacing="roomy">
      <form>
        <h2 className={styles.titleRoomy}>{t("auth.signUp")}</h2>
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
        {successMessage && <Alert variant="success">{successMessage}</Alert>}
        <Field
          label={t("auth.username")}
          labelPosition="after"
          spacing="roomy"
          error={invalidUsername ? "Username must contain 5-20 Characters." : undefined}
        >
          <Input type="text" autoComplete="username" filled value={username} onChange={(e) => setUsername(e.target.value)} />
        </Field>
        <Field
          label={t("auth.registerEmail")}
          labelPosition="after"
          spacing="roomy"
          error={invalidEmail ? "Email is not valid." : undefined}
        >
          <Input type="email" filled value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field
          label={t("auth.password")}
          labelPosition="after"
          error={invalidPassword ? "Password must contain 6-20 Characters." : undefined}
        >
          <Input
            type="password"
            autoComplete="new-password"
            filled
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Field
          label={t("auth.confirmPassword")}
          labelPosition="after"
          spacing="roomy"
          error={invalidPassword ? "Password must contain 6-20 Characters." : undefined}
        >
          <Input
            type="password"
            autoComplete="new-password"
            filled
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Field>

        <Button className={styles.wideButton} onClick={() => inputHandler()}>
          {t("auth.register")}
        </Button>
      </form>
    </AuthCard>
  );
};

export default Register;
