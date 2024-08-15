import React from 'react';

const DeviderText = ({ text, textStyle, outSideBorder }) => {
    return (
        <div className={`w-full border-t-2  text-center ${outSideBorder}`}>
            <button className={`text-xs font-semibold   relative -top-4 border-2 rounded-full  px-5 py-1 bg-white  w-52 ${textStyle}`}>{text}</button>
        </div>
    );
};

export default DeviderText;