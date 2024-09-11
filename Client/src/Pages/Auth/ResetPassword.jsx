import { BiArrowFromRight } from "react-icons/bi";
import { FaSadTear } from "react-icons/fa";
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import { toast } from '@/components/ui/use-toast';
import { useResetPasswordMutation } from '@/redux/features/auth/authApi';

import logo from '@/assets/BMCLlogo.svg'
import LazyImage from '@/component/LazyLoader/LazyImage';
import { Player } from "@lottiefiles/react-lottie-player";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { Toaster } from "@/components/ui/toaster";
const ResetPasswordPage = () => {
    const { token } = useParams(); // Get token from URL params
    const location = useLocation();
    const navigate = useNavigate();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isExpired, setIsExpired] = useState(false);
    const [hide, setHide] = useState(true)
    const [resetPassword, { isLoading, data }] = useResetPasswordMutation();

    // Get the expiration time from the query string
    const queryParams = new URLSearchParams(location.search);
    const expirationTime = queryParams.get('expires');

    useEffect(() => {
        const currentTime = Date.now();
        if (expirationTime && currentTime > parseInt(expirationTime, 10)) {
            setIsExpired(true);
            toast({
                variant: 'destructive',
                title: "Token has Expired !!!"
            })
        }
    }, [expirationTime]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast({
                variant: 'destructive',
                title: "Password doesn't match!"
            })
            setError('Passwords do not match!');
            return;
        }

        if (!isExpired) {
            try {
                const result = await resetPassword({ token, newPassword });
                console.log("🚀 ~ handleSubmit ~ result:", result)
                if (result?.data?.success) {
                    toast({ title: 'Password reset successfully!' });
                    setTimeout(() => navigate('/login'), 3000);
                } else {
                    toast({
                        variant: 'destructive',
                        title: result?.data?.message
                    })
                }
            } catch (err) {
                setError('Failed to reset password. Please try again.');
            }
        } else {
            setError('This password reset link has expired.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 relative">
            <Toaster />
            <Link to={"/"} className='left-5 top-3 absolute z-20'>
                <LazyImage src={logo} className='h-20  bg-transparent' />
            </Link>
            <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
                <div className="text-center">
                    {data?.success ? <Player
                        autoplay
                        src={"https://lottie.host/55891cba-8663-4946-bc2b-d68c1a2b4e8f/6zVMVolzg6.json"}
                        className=' h-28'
                        keepLastFrame
                    /> : isExpired ? <div className='w-full'>
                        <Player
                            autoplay
                            loop
                            src={"https://lottie.host/c1f1b1ed-cc46-40f5-8ca9-b5a0d1c00459/RRpriSQT2Q.json"}
                            className=' h-20'

                        />

                    </div> : <Player
                        autoplay
                        src={"https://lottie.host/2cc7fc62-7455-45be-91c4-ec9af2ada805/9BZOxGyayQ.json"}
                        className=' h-20'
                        speed={0.5}
                        keepLastFrame
                    />}
                    {/* <FaSadTear className="text-gray-400 text-4xl mx-auto mb-4" /> */}
                    {/* <FiLock className="text-primary text-4xl mx-auto mb-4" /> */}
                    {data?.success ? <> <h1 className="text-2xl font-semibold text-primary mb-2">Password Changed successfully</h1> <Link to='/login' className="btn-primary   max-w-[100px] mx-auto justify-between text-center  iconButton"> Login  <BiArrowFromRight className="text-lg -rotate-180 antialiased animate-pulse" /></Link></> : <><h2 className="text-2xl font-semibold text-primary mb-2">Reset Your Password</h2>
                        <p className="text-gray-500 mb-4">Enter your new password below</p></>}
                </div>

                {data?.success ? '' : isExpired ? (
                    <div className="text-red-500 text-center">
                        <p>This password reset link has expired. Please request a new one.</p>
                        <Link to='/login' className="btn-primary mt-2  max-w-[100px] ml-auto justify-between text-center  iconButton"> Login  <BiArrowFromRight className="text-lg -rotate-180 antialiased animate-pulse" /></Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-sm text-primary mb-1" htmlFor="newPassword">
                                New Password
                            </label>
                            <div className='relative w-full' title="Password">
                                <input
                                    type={hide ? 'password' : "text"}
                                    id="newPassword"
                                    className="w-full  p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                />
                                <span onClick={() => setHide(!hide)} className="text-2xl absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                            </div>
                        </div>


                        <div className="mb-4">
                            <label className="block text-sm text-primary mb-1" htmlFor="confirmPassword">
                                Confirm New Password
                            </label>
                            <div className='relative w-full' title="Password">
                                <input
                                    type={hide ? 'password' : "text"}
                                    id="confirmPassword"
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                                <span onClick={() => setHide(!hide)} className="text-2xl absolute top-1/2 -translate-y-1/2 right-2 text-primary">{hide ? <AiFillEye /> : <AiFillEyeInvisible />}</span>
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                        {isLoading ? (
                            <p className="text-primary">Resetting password...</p>
                        ) : (
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition"
                            >
                                Reset Password
                            </button>
                        )}
                    </form>
                )}
            </div>
        </div >
    );
};

export default ResetPasswordPage;
