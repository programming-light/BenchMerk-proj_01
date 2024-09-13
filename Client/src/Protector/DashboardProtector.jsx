import Loading from '@/component/Loading/Loading';
import { toast } from '@/components/ui/use-toast';
import { setCredentials, setLoading } from '@/redux/features/auth/authSlice';
import { decryptDataFromStore } from '@/utility/encryptAnDycript';
import useLogout from '@/utility/Hooks/useLogout';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const DashboardProtector = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((state) => state.authSlice);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { handleLogout } = useLogout()
  useEffect(() => {
    const storedUser = decryptDataFromStore('user');
    const storedToken = decryptDataFromStore('acToken');

    if (storedUser && storedToken) {
      dispatch(setCredentials({ token: storedToken, user: storedUser }));
    }

    dispatch(setLoading(false));

    // Set a timeout to ensure the loading screen is shown for at least 1 second
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialLoad && !user) {
      navigate('/login');

    }
  }, [isInitialLoad, user, navigate]);



  if (loading || isInitialLoad) {
    return (
      <div className="flex justify-center items-center self-center">
        <Loading />
      </div>
    );
  }

  if (user?.status !== 'active') {
    handleLogout()
  }

  if (user) {
    return children;
  }

  return null;
};

export default DashboardProtector;
