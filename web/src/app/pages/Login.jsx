import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "src/app/redux/authSlice";
import { jwtDecode } from "jwt-decode";
import { useLoginMutation } from "src/app/services/authApiSlice";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import AuthCard from "src/components/AuthCard";
import Alert from "src/components/ui/Alert/Alert";
import Button from "src/components/ui/Button/Button";
import Field from "src/components/ui/Field/Field";
import Input from "src/components/ui/Input/Input";
import cx from "src/utils/cx";
import styles from "./AuthPages.module.css";

const Login = () => {
  const {t} = useTranslation()
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [login] = useLoginMutation();
  const dispatch = useDispatch();
  const [errorMessage, setErrorMessage] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userData = await login({ username, password }).unwrap();
      const decoded = jwtDecode(userData.access_token);
      const user = decoded.sub;
      const role = decoded.role;
      const accessToken = userData.access_token;

      dispatch(setCredentials({ user, role, accessToken }));
      localStorage.setItem(
        "refreshToken",
        JSON.stringify(userData.refresh_token)
      );
      setUsername("");
      setPassword("");
      toast.success("Logged in successfully!");
      navigate("/");
    } catch (err) {
      const errorMsg = "Incorrect username or password";
      setErrorMessage(errorMsg);
      toast.error(errorMsg);
      setTimeout(() => {
        setErrorMessage("");
      }, 2000);
    }
  };

  return (
    <AuthCard>
      <form onSubmit={handleSubmit}>
        <h2>{t("auth.signIn")}</h2>
        <p>
          {t("auth.enterCredentials")}
        </p>
        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

        <Field label={t("auth.username")} labelPosition="after" spacing="roomy">
          <Input
            type="text"
            name="username"
            autoComplete="username"
            value={username}
            required
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
        </Field>

        <Field label={t("auth.password")} labelPosition="after">
          <Input
            type="password"
            autoComplete="new-password"
            value={password}
            required
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            name="password"
          />
        </Field>

        <Button type="submit" className={cx(styles.submit, styles.loginButton)}>
          {t("Login")}
        </Button>
      </form>

      <div className={styles.links}>
        <p>
          <a
            href="/register"
            onClick={(e) => {
              e.preventDefault();
              navigate("/register");
            }}
          >
            {t("auth.signUpLink")}
          </a>
        </p>
        <p>
          <a
            href="/forgot-password"
            onClick={(e) => {
              e.preventDefault();
              navigate("/forgot-password");
            }}
          >
            {t("auth.forgotPassword")}
          </a>
        </p>
      </div>
    </AuthCard>
  );
};
export default Login;
