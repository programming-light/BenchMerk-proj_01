import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';

const Uploading = ({ internalStyle = {}, bgStyle, isText }) => {
    return (
        <div className="inset-0 h-full w-full bg-slate-100 text-center relative z-40">
            <Player
                autoplay
                loop
                src="https://lottie.host/0b46e168-2f98-49d5-b5c7-031ad3217e96/xFTQnMsIhC.json"
                style={{ height: '150px', ...internalStyle }}
            />
            {isText && <h2>Uploading...</h2>}
        </div>
    );
};

export default Uploading;