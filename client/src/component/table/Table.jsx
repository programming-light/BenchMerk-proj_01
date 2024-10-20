import React from 'react';

const Table = ({ heads = [], dataContent = <></>, increaseGrid }) => {
    return (
        <div className='w-full'>
            <div className={`grid grid-cols-${heads?.length - 1 + increaseGrid} w-full font-medium  justify-between text-base items-center p-3 bg-primary mt-2 rounded-lg text-white`}>
                {heads?.map((text, idx) => <p className={`${text.style}`} key={idx} >{text.label || text}</p>)}
            </div>
            {dataContent}
        </div>
    );
};

export default Table;