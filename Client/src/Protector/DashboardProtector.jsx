
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardProtector = ({ children }) => {
    const navigate = useNavigate()
    const user = false

    if (user) {
        return children;
    } 
    
    useEffect(()=>{
        if(!user){
           navigate('/admin')
        }
    },[])
};

export default DashboardProtector;