import { logOut } from '@/redux/features/auth/authSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFromStore } from '../encryptAnDycript';

const useLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    removeFromStore('acToken');
    removeFromStore('user');
    dispatch(logOut());
    navigate('/');
  };

  return {handleLogout};
};

export default useLogout;
