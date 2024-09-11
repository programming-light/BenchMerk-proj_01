import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../../component/PageTitle/PageTitle';
import LazyImage from '@/component/LazyLoader/LazyImage';
const ContactUsForm = () => {

    const { register, handleSubmit, reset } = useForm();

    const onSubmit = ({ message, phone, email, name }) => {
        // You can add your form submission logic here

        const url = `https://api.whatsapp.com/send/?phone=+8801913737730&text=*Message%20From%20Benchmark%20Website*%0A*Name*%3A+${name}%0A*Email*%3A+${email}%0A*Phone*%3A+${phone}%0A*Message*%3A+${message}&type=phone_number&app_absent=0`


        window.open(url, '_blank');
        // Reset form fields after submission
        // reset();
    };

    return (
        <>

            <form onSubmit={handleSubmit(onSubmit)} className='aos flex flex-col-reverse bg-gradient-to-tr from-fourth  to-muted/50 lg:flex-row justify-center relative gap-3 my-20  rounded-md md:p-5'>

                <div data-aos="zoom-out-down" data-aos-duration="500" className='w-full shadow-lg max-w-3xl z-10  md:p-10 mx-auto bg-fourth/[97%] rounded-lg'>
                    <PageTitle subTitle={"LET'S WORK TOGETHER "} title={<h1 className='text-2xl md:text-3xl'>GET IN TOUCH WITH US !</h1>} />

                    <div className='space-y-3 p-2'>


                        <input
                            placeholder='Enter Your Name'
                            className='w-full input shadow-md  rounded-md outline-none border-none focus:ring-0 focus:outline-none bg-muted'
                            type="text"
                            id="name"
                            {...register('name', { required: true })}
                        />



                        <div>

                            <input
                                className='w-full  input shadow-md  rounded-md outline-none border-none focus:ring-0 focus:outline-none bg-muted'
                                type="email"
                                placeholder='Enter Your Email...'
                                id="email"
                                {...register('email', { required: true })}
                            />
                        </div>
                        <div>

                            <input
                                className='w-full  input shadow-md  rounded-md outline-none border-none focus:ring-0 focus:outline-none bg-muted'
                                type="number"
                                id="phone"
                                placeholder='Enter phone number...'
                                {...register('phone', { required: true })} />
                        </div>
                        <div>

                            <textarea
                                placeholder='Leave Your Message'
                                className='w-full  textarea shadow-md  p-3 h-28 rounded-md outline-none border-none focus:ring-0 focus:outline-none bg-muted '
                                type="text"
                                id="message"
                                {...register('message', { required: true })}
                            />
                        </div>

                        <button type="submit" className='py-2 px-4 w-full bg-primary rounded-md text-fourth'>Submit</button>
                    </div>



                </div>
                <img loading='lazy' src='https://i.ibb.co/1stWX4f/scatch.png' className='h-full w-full z-0 absolute top-0 left-0' height={100} width={100} />

            </form>
        </>
    );
};

export default ContactUsForm;