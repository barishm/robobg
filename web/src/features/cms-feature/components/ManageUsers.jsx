import {
  useGetAllUsersQuery,
  useUpdateUserMutation,
  useGetAllModeratorsQuery,
} from "src/app/services/userApiSlice";
import Loading from "src/components/Loading";
import { useSelector } from "react-redux";
import { useState, useEffect, useRef } from "react";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import Card from "src/components/ui/Card/Card";
import Button from "src/components/ui/Button/Button";
import Radio from "src/components/ui/Radio/Radio";
import Table from "src/components/ui/Table/Table";
import DataListInput from "src/components/ui/DataListInput/DataListInput";
import styles from "./ManageUsers.module.css";

const ManageUsers = () => {
  const { accessToken } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = useGetAllUsersQuery(accessToken);
  const {
    data: moderators,
    isLoading: moderatorsIsLoading,
    isError: moderatorsIsError,
  } = useGetAllModeratorsQuery(accessToken);
  const [selectedUser, setSelectedUser] = useState(null);
  const userInputRef = useRef(null);
  const [updateRole, { isSuccess, isError: isUpdateError, error }] = useUpdateUserMutation();

  // Toast notifications for update user role
  useEffect(() => {
    if (isSuccess) {
      toast.success("User role updated successfully!");
    } else if (isUpdateError) {
      toast.error(`Failed to update user role: ${error?.data?.message || "Unknown error"}`);
    }
  }, [isSuccess, isUpdateError, error]);

  let initialValues = {
    id: selectedUser?.id,
    username: selectedUser?.username,
    role: selectedUser?.role,
  };
  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    onSubmit: (values) => {
      const Userbody = values;
      let str = Userbody.role.slice(5);
      Userbody.role = str;
      updateRole({ Userbody, accessToken });
      if (userInputRef.current) userInputRef.current.value = "";
      setSelectedUser(null);
      formik.resetForm();
    },
  });

  const handleInputChange = (e) => {
    const user = data.find((item) => item.username === e.target.value);
    setSelectedUser(user);
  };

  if (isError) return <div>An error has occurred!</div>;

  if (isLoading) return <Loading />;

  return (
    <Card className={styles.panel}>
      <DataListInput
        ref={userInputRef}
        className={styles.userInput}
        options={(data ?? []).map((item) => ({ key: item.id, value: item.username }))}
        placeholder="Select user from list"
        aria-label="Select user from list"
        onChange={handleInputChange}
      />
      {selectedUser && (
        <>
          <h3 className={styles.username}>{selectedUser.username}</h3>
          <form className={styles.roleForm} onSubmit={formik.handleSubmit}>
            <div className={styles.roles}>
              <Radio
                appearance="button"
                name="options-base"
                label="Moderator"
                onChange={() => formik.setFieldValue("role", "ROLE_MODERATOR")}
                checked={formik.values.role === "ROLE_MODERATOR"}
              />
              <Radio
                appearance="button"
                name="options-base"
                label="User"
                onChange={() => formik.setFieldValue("role", "ROLE_USER")}
                checked={formik.values.role === "ROLE_USER"}
              />
            </div>
            <Button type="submit" variant="dark" className={styles.submit}>
              Set new role
            </Button>
          </form>
        </>
      )}
      <hr />
      <h4 className={styles.moderatorsTitle}>All Moderators</h4>
      <Table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Username</th>
            <th scope="col">Email</th>
          </tr>
        </thead>
        <tbody>
          {moderators && moderators.map((moderator) => (
              <tr key={moderator.id}>
                <th scope="row">{moderator.id}</th>
                <td>{moderator.username}</td>
                <td>{moderator.email}</td>
              </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
};

export default ManageUsers;
