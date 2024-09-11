import { ImSpinner9 } from "react-icons/im";
import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';

const Spiner = ({ height, style }) => {
    return (
        <span className="flex self-center justify-center items-center">
            {/* <Player
            autoplay
            loop
            src="https://lottie.host/19de42c5-95e2-456a-9bc9-a2fb7f7692d6/T7vQpxXKCW.json"
           
        /> */}
            <ImSpinner9 className={`text-base text-thardary animate-spin text-[${height}] ${style}`} />
        </span>

    );
};

export default Spiner;