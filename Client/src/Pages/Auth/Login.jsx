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
import { useForgetPassUserMutation, useLoginMutation } from "@/redux/features/auth/authApi";

const Login = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { toast } = useToast()
    const [singInUser, { isLoading, isError, isSuccess, error, data }] = useLoginMutation()
    const [forgetPassRequest, { isLoading: reqLoading }] = useForgetPassUserMutation()

    // const [singInUser , {isLoading, isError, isSuccess, error, data}]= useLoginUserMutation()
    const [hide, setHide] = React.useState(false)
    const [isReset, setIsReset] = React.useState(false)

    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data) => {
        let result;
        if (isReset) {
            result = await forgetPassRequest(data)
        } else {
            result = await singInUser(data)
        }

        if (result?.data?.success) {
            if (result?.data?.user?.status === 'active') {
                if (isReset) {
                    toast({
                        title: "Request Successful",
                        description: result?.data?.message
                    })
                } else {
                    dispatch(setCredentials(result?.data))
                    encryptDataAndStore('acToken', result?.data?.token)
                    encryptDataAndStore('user', result?.data?.user)
                    navigate('/dashboard/home');
                }
            } else {
                toast({ title: 'You are not currently staff of Benchmark', variant: "destructive" })
            }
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

                            <PageTitle title={"Welcome to Secret Portal"} subTitle={isReset ? 'Reset Your Password' : "Login with Valid Info"} />

                            <div className='md:flex  justify-between gap-5 items-center'>
                                <div className='w-full'>
                                    {/* <Player
                                        autoplay
                                        loop
                                        src={isReset ? 'https://lottie.host/c317f55c-75cb-4b21-b6c7-443a03cb7232/TrOlWEamqX.json' : "https://lottie.host/971841cd-ae3d-4e0d-88f1-2ad54e58f744/9YiFyhg5Cs.json"}
                                        className=' h-52 md:h-96'
                                    /> */}
                                    {isReset ?
                                        <Player
                                            autoplay
                                            loop
                                            src='https://lottie.host/c317f55c-75cb-4b21-b6c7-443a03cb7232/TrOlWEamqX.json'
                                            className=' h-52 md:h-96'
                                        /> : <Player
                                            autoplay
                                            loop
                                            src="https://lottie.host/971841cd-ae3d-4e0d-88f1-2ad54e58f744/9YiFyhg5Cs.json"
                                            className=' h-52 md:h-96'
                                        />
                                    }

                                </div>
                                <div className='w-full'>
                                    <form onSubmit={handleSubmit(onSubmit)} className='w-full flex items-center flex-col gap-2'>
                                        {/* <label className='text-primary'>Email</label> */}
                                        <input title="Email Address" type='text' className='input text-base font-semibold border-b-4' placeholder='Email'
                                            {...register('email', { required: true })}
                                        />
                                        {/* <label className='text-primary'>Password</label> */}
                                        {!isReset && <div className='relative w-full' title="Password">
                                            <input type={hide ? 'password' : "text"} className='input text-base font-semibold border-b-4' placeholder='Password'
                                                {...register('password', { required: true })}
                                            />
                                            <span onClick={() => setHide(!hide)} className="text-2xl absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                                        </div>}
                                        <button disabled={isLoading || reqLoading} className='text-base border-4 border-primary w-[200px] flex justify-center text-primary hover:bg-primary iconButton bg-primary text-white  items-center max-h-10 hover:text-white rounded-md  py-2 mt-4  font-extrabold'>{(isLoading || reqLoading) ? <Spiner height={"80px"} /> : isReset ? 'Reset' : "Login"}</button>
                                    </form>

                                </div>
                            </div>

                            {/* <p className='text-secondary-foreground text-center'> warning: this site is totally secured!!!</p> */}
                            <p className='text-secondary-foreground text-center'>{isReset ? <>If you’d rather not reset, head back to the  <span onClick={() => setIsReset(false)} className="text-primary border-b cursor-pointer">login page!</span></> : <>Password forgotten? <span onClick={() => setIsReset(true)} className="text-primary border-b cursor-pointer">Recover it now!</span></>}</p>
                        </div>
                    </div>
                </div>


            </div>



            <Player
                autoplay
                loop
                src={"https://lottie.host/d45c8f84-ab0b-487b-ba83-7eab9088ebc8/2DPv7ZNAp7.json"}
                className='absolute top-0 opacity-5 w-full z-0'
                speed={0.5}
            />
        </div >
    );
};

export default Login;