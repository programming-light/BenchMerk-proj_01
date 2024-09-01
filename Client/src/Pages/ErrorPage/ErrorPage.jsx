import React from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { Player } from '@lottiefiles/react-lottie-player';
const ErrorPage = () => {
    const error = useRouteError()
    console.error(error)
    return (
        <div className='text-center '>
            <div className='h-[500px] mx-auto md:mt-16'>
                {error?.status !== 404 ?
                    <h1 className='font-bold text-4xl text-secondary-foreground'>{error?.status || 'Unknown Status'} </h1>
                    : <Player
                        autoplay
                        loop
                        src="https://lottie.host/4328f0fc-a7f9-44f0-a266-51904002dea7/OzeLnWuL1I.json"
                        style={{ height: '500px' }}
                    >
                    </Player>

                }
            </div>
            <h1 className='text-5xl font-medium  text-secondary-foreground'>OOPS!!</h1>
            <p className='font-bold text-secondary-foreground'>{error?.data || 'Unknown Error'} </p>
            <p className='font-medium text-secondary-foreground py-6'>Sorry for this unexpected incident.</p>
            <Link to={'/'} className='bg-primary px-9 text-xl  font-semibold py-2 rounded-md text-fourth' >Back to Home</Link>
        </div>
    );
};

export default ErrorPage;