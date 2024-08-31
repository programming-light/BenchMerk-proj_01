import { AiFillEyeInvisible } from "react-icons/ai";
import { AiFillEye } from "react-icons/ai";
import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';
import logo from '../../assets/BMCLlogo.svg'
import PageTitle from '../../component/PageTitle/PageTitle';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'
// import { useLoginUserMutation } from "@/redux/features/auth/authApi";
import { encryptDataAndStore } from "@/utility/encryptAnDycript";
import { setCredentials } from "@/redux/features/auth/authSlice";
import Spiner from "@/component/Loading/Spiner";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { useLoginMutation } from "@/redux/features/auth/authApi";

const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { toast } = useToast()
    const [singInUser, { isLoading, isError, isSuccess, error, data }] = useLoginMutation()
    // const [singInUser , {isLoading, isError, isSuccess, error, data}]= useLoginUserMutation()
    const [hide, setHide] = React.useState(false)

    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data) => {
        const result = await singInUser(data)

        if (result?.data?.success) {
            dispatch(setCredentials(result?.data))
            encryptDataAndStore('acToken', result?.data?.token)
            encryptDataAndStore('user', result?.data?.user)
            navigate('/dashboard/home');
        } else if (result?.error) {
            return toast({
                variant: "destructive",
                title: result?.error?.data?.error,
                description: "Please check your User info"
            })
        }
    };

    return (
        <div className='h-screen lg:overflow-hidden relative'>
            <div className='bg-fourth h-full w-full '>
                <Link to={"/"} className='left-5 top-3 relative z-20'>
                    <LazyImage src={logo} className='h-20  bg-transparent' />
                </Link>
                <Toaster />
                <div className='h-full w-full relative z-20'>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
                        <div className='myContainer w-300px md:w-full min-w-[300px] md:min-w-[600px] lg:min-w-[1000px] -mt-20  border-2 bg-fourth/70 p-5  rounded-md border-muted   shadow-lg'>

                            <PageTitle title={"Welcome to Secret Portal"}  subTitle={"Login with Valid Info"} />

                            <div className='md:flex  justify-between gap-5 items-center'>
                                <div className='w-full'>
                                    <Player
                                        autoplay
                                        loop
                                        src={"https://lottie.host/971841cd-ae3d-4e0d-88f1-2ad54e58f744/9YiFyhg5Cs.json"}
                                        className=' h-52 md:h-96'
                                    />

                                </div>
                                <div className='w-full'>
                                    <form onSubmit={handleSubmit(onSubmit)} className='w-full flex items-center flex-col gap-2'>
                                        {/* <label className='text-primary'>Email</label> */}
                                        <input title="Email Address" type='text' className='input text-base font-semibold border-b-4' placeholder='Email'
                                            {...register('email', { required: true })}
                                        />
                                        {/* <label className='text-primary'>Password</label> */}
                                        <div className='relative w-full' title="Password">
                                            <input type={hide ? 'password' : "text"} className='input text-base font-semibold border-b-4' placeholder='Password'
                                                {...register('password', { required: true })}
                                            />
                                            <span onClick={() => setHide(!hide)} className="text-2xl absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                                        </div>
                                        <button className='text-base border-4 border-primary w-[200px] flex justify-center text-primary hover:bg-primary hover:text-white rounded-md  py-2 mt-4  font-extrabold'>{isLoading ? <div className="h-12"><Spiner hieght={"30px"} /></div> : "Login"}</button>
                                    </form>
                                </div>
                            </div>

                            <p className='text-secondary-foreground text-center'> warning: this site is totally secured!!!</p>
                        </div>
                    </div>
                </div>


            </div>



            <Player
                autoplay
                loop
                src={"https://lottie.host/d45c8f84-ab0b-487b-ba83-7eab9088ebc8/2DPv7ZNAp7.json"}
                className='absolute top-0 opacity-5  w-full z-0'
                speed={0.5}
            />
        </div>
    );
};

export default Login;