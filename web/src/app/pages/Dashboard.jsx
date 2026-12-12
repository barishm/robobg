import ManageUsers from "src/features/cms-feature/components/ManageUsers";
import LatestQuestions from "src/features/cms-feature/components/LatestQuestions";
import Container from "src/components/ui/Container/Container";

const Dashboard = ({ dashboardsActiveComponent }) => {

  const renderActiveComponent = () => {
    switch (dashboardsActiveComponent) {
      case "Manage Users":
        return <ManageUsers />;
      case "Latest Questions":
        return <LatestQuestions />;
      default:
        return null;
    }
  };

  return <Container fluid>{renderActiveComponent()}</Container>;
};
export default Dashboard;
