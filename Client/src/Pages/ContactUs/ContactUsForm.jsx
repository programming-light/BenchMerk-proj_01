import React from 'react';
import { useForm } from 'react-hook-form';
import { Player } from '@lottiefiles/react-lottie-player';
const ContactUsForm = () => {


    const { register, handleSubmit, reset } = useForm();

    const onSubmit = (data) => {
        // You can add your form submission logic here
        console.log(data);
        // Reset form fields after submission
        reset();
    };

    return (
    <>
<h1 className='text-center text-3xl text-primary my-5 mt-20 font-semibold'>GET IN TOUCH</h1>

    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col-reverse lg:flex-row gap-3 mb-8 shadow-md rounded-md p-5'>


        <div className='w-full'>

            <div>
                <label htmlFor="name" className='text-lg'>Name:</label>
                <input
                placeholder='Enter Your Name'
                    className='w-full rounded-md border-b border-primary focus:outline-none focus:border-thardary '
                    type="text"
                    id="name"
                    {...register('name', { required: true })}
                />
            </div>


            <div>
                <label htmlFor="email" className='text-lg'>Email:</label>
                <input
                    className='w-full rounded-md border border-primary focus:outline-none focus:border-thardary '
                    type="email"
                    placeholder='Enter Your Email...'
                    id="email"
                    {...register('email', { required: true })}
                />
            </div>
            <div>
                <label htmlFor="phone" className='text-lg'>Phone:</label>
                <input
                    className='w-full rounded-md border border-primary focus:outline-none focus:border-thardary '
                    type="text"
                    id="phone"
                    placeholder='Enter phone number...'
                    {...register('phone', { required: true })} />
                </div>
<div>
    <label htmlFor="message" className='text-lg'>Message:</label>
    <textarea
    placeholder='Leave Your Message'
                    className='w-full rounded-md border border-primary focus:outline-none focus:border-thardary '
                    type="text"
                    id="message"
                    {...register('message', { required: true })}
                />
</div>

            <button type="submit" className='py-2 px-4 w-full bg-primary rounded-md text-fourth'>Submit</button>
        </div>


        <div className='w-full'>
        <Player
            autoplay
            loop={true}
            controls={true}
            src="https://lottie.host/23f68a20-3bb1-4c80-bb5b-73b79acb0196/LFwCXhrwZr.json"
            style={{ height: '300px', width: '300px' }}
        ></Player>
        </div>
    </form>
    </>
    );
};

export default ContactUsForm;