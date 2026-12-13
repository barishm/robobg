import {Outlet,Navigate} from "react-router"
import { useSelector } from 'react-redux';
import Loading from 'src/components/Loading/Loading';


const ProtectedRoutes = () => {
  const {role, checked} = useSelector((state) => state.auth);

  if (role && role === 'ADMIN' || role && role === 'MODERATOR') {
    return <Outlet />;
  }
  
  // On a refresh, wait for the saved login before deciding
  if (!checked) return <Loading />;

    return <Navigate to="/login" />;
  };

export default ProtectedRoutes;