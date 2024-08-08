import { AiFillEyeInvisible } from "react-icons/ai";
import { AiFillEye } from "react-icons/ai";
import { Player } from '@lottiefiles/react-lottie-player';
import React from 'react';
import logo from '../../assets/BMCLlogo.svg'
import PageTitle from '../../component/PageTitle/PageTitle';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

import { useDispatch } from "react-redux";
import { useRegisterUserMutation } from "@/redux/features/auth/authApi";
import { useToast } from "@/components/ui/use-toast";
import Spiner from "@/component/Loading/Spiner";
const SignUp = () => {
  const { toast } = useToast()
  const [postUser, { isLoading, isError, error, isSuccess, }] = useRegisterUserMutation()
  const [hide, setHide] = React.useState(false)

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    const result = await postUser(data)
    console.log("🚀 ~ onSubmit ~ result:", result)
    if (result?.data?.success) {
      toast({
        title: result?.data?.message,
        description: "I have send a mail with the auth, kindly ask to check the address you provided."
      })
      reset()
    }else if(typeof (result?.error) === String){
      console.log("false",result?.error)
      toast({
        variant: "destructive",
        title: result?.error,
        description: "Something went wrong",
      })
    }else{
      toast({
        variant: "destructive",
        title: result?.error?.data?.error || result?.error?.message ,
        description: "Please try with another email or forget password",
      })
    }
    // if (isError) {
    //   console.log("🚀 ~ onSubmit ~ isError:", error)
    // }
  };

  return (
    <div className='h-full lg:overflow-hidden relative'>
      <div className='md:p-10 p-4 bg-fourth h-full w-full '>


        <div className='h-full flex justify-center items-center relative z-20'>
          <div className='w-[80%]   border-2 bg-fourth/70 p-5  rounded-md border-muted   shadow-lg'>
            <PageTitle title={"Welcome to Secret Portal"} subTitle={"Login with Valid Info"} />

            <div className='flex justify-between gap-5 items-center'>
              <div className='w-full'>
                <Player
                  autoplay
                  loop
                  src={"https://lottie.host/2e4084c8-a9bc-4906-a61d-080c15ddb533/xWQbz5beYA.json"}
                  className='h-[500px]'
                />

              </div>
              <div className='w-full'>
                <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-2 items-center'>
                  {/* <label className='text-primary'>Full Name */}
                  <input type='text' className='w-full input text-base font-semibold border-b-4' placeholder='Enter Your Full Name'
                    {...register('name', { required: true })}
                  />
                  {/* </label> */}
                  {/* <label className='text-primary'>Email */}
                  <input type='email' className='w-full input text-base font-semibold border-b-4' placeholder='Enter Your Email'
                    {...register('email', { required: true })}
                  />
                  {/* </label> */}
                  {/* <label className='text-primary'>Password */}
                  <div className='relative w-full'>
                    <input type={hide ? 'password' : "text"} className='w-full input text-base font-semibold border-b-4' placeholder='Enter Password'
                      {...register('password', { required: true })}
                    />
                    <span onClick={() => setHide(!hide)} className="text-2xl cursor-pointer absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                  </div>
                  {/* </label> */}
                  {/* <label className='text-primary'>Confirm Password */}
                  <div className='relative w-full'>
                    <input type={hide ? 'password' : "text"} className='w-full input text-base font-semibold border-b-4' placeholder='Enter Confirm Password'
                      {...register('confirm_password', { required: true })}
                    /> 
                    <span onClick={() => setHide(!hide)} className="text-2xl cursor-pointer absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                  </div>
                  {/* </label> */}
                  <button className='text-base border-4 h-12 border-primary w-[200px] text-primary hover:bg-primary hover:text-white rounded-md  py-2 mt-4  font-extrabold' disabled={isLoading}> {isLoading ? <div className="h-12"><Spiner hieght={"30px"}/></div> : "Register"} </button>
                </form>
              </div>
            </div>

            <p className='text-secondary-foreground text-center'> warning: Don't Try with Invalid info more then 3 times!!!</p>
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

export default SignUp;