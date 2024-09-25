import Loading from '@/component/Loading/Loading';
import { setCredentials, setLoading } from '@/redux/features/auth/authSlice';
import { decryptDataFromStore } from '@/utility/encryptAnDycript';
import useLogout from '@/utility/Hooks/useLogout';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const AdminProtector = ({ children }) => {
    const navigate = useNavigate();
    const { loading, user } = useSelector((state) => state.authSlice);
    const { handleLogout } = useLogout()
    useEffect(() => {
        if (!loading) {
            // Check if user is logged in and if they are an admin
            if (!user || user.role !== 'admin') {
                handleLogout()
                navigate('/login');
            }
        }
    }, [loading, user, navigate]);

    if (loading) {
        return (
            <div className="flex justify-center items-center self-center">
                <Loading />
            </div>
        );
    }

    if (!loading && user && user.role === 'admin') {
        return children;
    }

    return null;
};

export default AdminProtector;
