import React from 'react';

const SectionTItle = ({ title }) => {
    return (
        <div className='pb-3 border-b-2 border-primary text-3xl font-semibold min-w-60 max-w-[450px] mx-auto text-center'>
            {title}
        </div>
    );
};

export default SectionTItle;