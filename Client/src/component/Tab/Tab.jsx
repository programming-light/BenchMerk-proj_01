import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTabValue } from '../../redux/features/tabsAndModal/tabSlice';
import { useNavigate } from 'react-router-dom';

const Tab = ({ data }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const location = window.location.pathname?.split('/')
    const lastPath = location[location.length - 1]
    const { tabValue } = useSelector(state => state.tabSlice)
    const arr = data.tabs || []

    const handleTabAction = (tab) => {
        dispatch(setTabValue(tab?.value ? tab?.value : tab?.name))
        navigate(tab?.path)
    }


    React.useEffect(() => {
        const { name, value } = arr.find(value => value.default)
        if (!lastPath?.includes('tab')) {
            if (value) {
                dispatch(setTabValue(value))
                navigate(value)
            } else if (name) {
                dispatch(setTabValue(name))
            }
        }
        // if (lastPath?.includes('tab') && tabValue) dispatch(setTabValue(lastPath))
        if (lastPath?.includes('tab')) dispatch(setTabValue(lastPath))

    }, [])

    return (
        <div className={`flex gap-1 md:gap-2 lg:gap-5 items-center border-b-2 transition-colors duration-300 border-muted pb-3  flex-wrap ${data?.rowStyle}`}>
            {arr?.map((tab, idx) => <button key={idx} onClick={() => handleTabAction(tab)} className={`flex justify-between items-center  rounded-full shadow-md md:rounded-md text-center text-xs md:text-base px-2 md:px-5 py-1 md:py-2 lg:py-3 gap-5 bg-muted ${tabValue === (tab?.value ? tab?.value : tab?.name) ? 'bg-slate-200/80 border-2 border-primary' : ''} ${data?.tabStyle}`}>
                <span className='flex gap-3 items-center'>  <span className='text-thardary  text-sm'>{tab?.icon && tab?.icon}</span> <span className=' font-medium md:font-semibold'>{tab?.name}</span></span>
                {tab?.name2 && <span className='bg-slate-300 px-4 rounded-xl font-bold'>{tab?.name2}</span>}</button>)}

        </div>
    );
};

export default Tab;