import { useLocation, useNavigate } from 'react-router-dom';

// Returns to the previous page. When this page was opened directly (a typed or
// shared link), there is nothing to go back to, so it goes to `fallback`.
const useGoBack = (fallback) => {
  const navigate = useNavigate();
  const { key } = useLocation();
  return () => {
    if (key === 'default') navigate(fallback, { replace: true });
    else navigate(-1);
  };
};

export default useGoBack;
