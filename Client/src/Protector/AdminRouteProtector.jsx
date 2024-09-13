import Loading from '@/component/Loading/Loading';
import { toast } from '@/components/ui/use-toast';
import { setCredentials, setLoading } from '@/redux/features/auth/authSlice';
import { decryptDataFromStore } from '@/utility/encryptAnDycript';
import useLogout from '@/utility/Hooks/useLogout';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const AdminRouteProtector = ({ children }) => {
    const { loading, user } = useSelector((state) => state.authSlice);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { handleLogout } = useLogout()


    if (loading) {
        return <Loading />
    }

    if (user?.job && user?.status === 'active') {// user?.role === 'admin'
        return children;
    } else {
        toast({ title: !user?.job ? "Please contact with CEO to enter you Designation" : user?.status !== 'active' ? "You are not currently a staff member of Benchmark." : user?.role !== 'admin' && "As a moderator you have some limitation" })
        handleLogout()
    }

    return null
};

export default AdminRouteProtector;
