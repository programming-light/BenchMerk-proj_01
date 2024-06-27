import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTabValue } from '../../redux/features/tabsAndModal/tabSlice';

const Tab = ({ data }) => {
    const dispatch = useDispatch()
    const { tabValue } = useSelector(state => state.tabSlice)
    const arr = data.tabs || []

    React.useEffect(() => {
        const { name, value } = arr.find(value => value.default);
        if (value) {
            dispatch(setTabValue(value))
        } else if (name) {
            dispatch(setTabValue(name))
        }
    }, [])

    return (
        <div className={`flex gap-5 items-center border-b-2 transition-colors duration-300 border-muted pb-3  flex-wrap ${data?.rowStyle}`}>
            {arr?.map((tab, idx) => <button key={idx} onClick={() => dispatch(setTabValue(tab?.value ? tab?.value : tab?.name))} className={`flex justify-between items-center rounded-md text-center px-10 py-3 gap-5 bg-muted ${tabValue===(tab?.value ? tab?.value : tab?.name) ? 'bg-slate-200/80 border-2 border-primary' : ''} ${data?.tabStyle}`}>
                <span className='flex gap-3 items-center'>  <span className='text-thardary'>{tab?.icon && tab?.icon}</span> <span className='text-lg font-semibold'>{tab?.name}</span></span>
                {tab?.name2 && <span className='bg-slate-300 px-4 rounded-xl font-bold'>{tab?.name2}</span>}</button>)}

        </div>
    );
};

export default Tab;