
import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';

const Loading = () => {
    return (
        <div>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                <div className="h-[400px] w-full">
                <Player
                    autoplay
                    loop
                    src="https://lottie.host/19de42c5-95e2-456a-9bc9-a2fb7f7692d6/T7vQpxXKCW.json"
                    style={{ height: '500px' }}
                >
                </Player>
                </div>
            </div>
        </div>
    );
};

export default Loading;