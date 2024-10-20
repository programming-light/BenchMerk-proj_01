import { MdAddCard } from "react-icons/md";
import { RiDeleteBack2Fill } from "react-icons/ri";
import { MdPlaylistRemove } from "react-icons/md";
import { AiFillSetting } from "react-icons/ai";
import { BsCheckLg, BsFillPatchCheckFill } from "react-icons/bs";
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useForm, useFieldArray } from 'react-hook-form';
import { BsPencilSquare } from 'react-icons/bs';
import { FaCamera } from 'react-icons/fa'; // Camera icon for upload button
import ToggleSwitch from "@/component/Switch/ToogleSwitch";
import { toast } from "@/components/ui/use-toast";
import Loading from "@/component/Loading/Loading";
import { useUpdateUserMutation } from "@/redux/features/auth/authApi";
import { uploadImagesToImgBB } from "@/utility/ImgBBUploader";
import { encryptDataAndStore } from "@/utility/encryptAnDycript";
import Spiner from "@/component/Loading/Spiner";

const DProfile = () => {
    const [updateUser] = useUpdateUserMutation()
    const { user } = useSelector((state) => state.authSlice);
    const { _id, updatedAt: update, createdAt: add, role: r, status: s, ...updatedUser } = user;
    const { avatar, education, email, name, phone, role, status, job, isShowPhone, isShowEmail, biography, updatedAt, createdAt } = user;
    const [isLoading, setIsLoading] = useState(false)
    const { register, handleSubmit, setValue, control, watch } = useForm({
        defaultValues: {
            name,
            email,
            phone,
            education: education || [{ name: '', passingYear: '' }],
            role,
            isShowEmail,
            isShowPhone,
            biography,
            password: '',
            confirmPassword: ''
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "education"
    });

    const [isEditing, setIsEditing] = useState(false);
    const [showAdvanced, setShowAdvanced] = useState(false);
    const [profileImage, setProfileImage] = useState(avatar);
    const [profileImageFile, setProfileImageFile] = useState(null);

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const onSubmit = async (data) => {
        setIsLoading(true)
        // Compare the form data with the initial data to check if anything has changed
        if (profileImageFile !== null) {
            const result = await uploadImagesToImgBB(profileImageFile)
            data.avatar = result[0]?.url
        }

        const hasChanges = Object.keys(data).some(key => data[key] !== updatedUser[key]);

        if (!hasChanges) {
            setIsLoading(false)
            toast({ variant: 'destructive', title: "No changes detected..." });
            return;
        }


        const { password, confirmPassword } = data;

        if (password || confirmPassword) {
            if (password !== confirmPassword) {
                setIsLoading(false)
                toast({ variant: 'destructive', title: "Password and confirm password do not match." });
                return;
            }
        }
        const result = await updateUser({ id: _id, body: hasChanges })


        if (result?.data?.success) {
            toast({ title: result?.data?.message })
            encryptDataAndStore('user', { _id, role, status, job, ...data })
        } else {
            // console.log(result)
        }
        setIsLoading(false)
    };


    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result);
                setProfileImageFile(e.target.files)
            };
            reader.readAsDataURL(file);
        }
    };

    useEffect(() => {
        if (new Date(createdAt) === new Date(updatedAt)) {
            toast({ variant: "destructive", title: "Please update your Password, and fill up others field..." })
        }
    }, [createdAt])

    // if (isLoading) return <Loading />
    return (
        <div className="max-w-4xl mx-auto p-3 md:p-8 bg-white shadow-lg rounded-lg mt-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl opacity-0 lg:opacity-100 font-bold text-primary">Profile</h2>
                <button
                    className="flex items-center text-primary hover:text-blue-600 font-semibold"
                    onClick={handleEditToggle}
                >
                    <BsPencilSquare className="mr-2" /> {isEditing ? 'Cancel' : 'Edit'}
                </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-wrap  justify-center md:justify-start gap-5 items-center mb-6">
                    <div className="relative w-32 h-32 overflow-hidden rounded-full">
                        <img
                            src={profileImage || 'https://via.placeholder.com/150?text=No+Avatar'}
                            alt="benchmark bconsbd - Profile Avatar"
                            className="w-32 h-32 rounded-full border-2 border-primary mr-6 object-cover"
                        />
                        {isEditing && (
                            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 bg-black flex items-center justify-center h-12">
                                <button
                                    type="button"
                                    className="flex gap-1 items-center text-white font-semibold"
                                    onClick={() => document.getElementById('fileInput').click()}
                                >
                                    <FaCamera size={20} />
                                </button>
                            </div>
                        )}
                        <input
                            id="fileInput"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                    </div>

                    <div>
                        <div className="relative">
                            <div className="h-12 hidden  md:block top-1 w-2 bg-primary rounded-t-full rounded-b-full absolute"></div>
                            {isEditing ? (
                                <input
                                    {...register("name")}
                                    rows={2}
                                    placeholder="Full Name..."
                                    className="shadow-sm input text-xl ml-4 font-bold"
                                />
                            ) : (
                                <h3 className="text-xl ml-4 font-bold">{name}</h3>
                            )}
                            <h3 className="text-base ml-4 tracking-widest mb-2">{job || "Employer"}</h3>
                        </div>
                        <div className="flex gap-2 ml-4 justify-center md:justify-start">
                            <p className="text-sm text-gray-600 bg-muted px-2 rounded-full">{role}</p>
                            <p className="text-sm text-gray-600 flex gap-[2px] items-center capitalize bg-muted px-2 rounded-full">
                                <BsFillPatchCheckFill className="text-primary text-xs" /> {status}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="my-2">
                    <label className="text-gray-700 font-semibold">Biography</label>
                    {isEditing ? (
                        <textarea
                            {...register("biography")}
                            rows={2}
                            placeholder="Please type your biography..."
                            className="shadow-sm textarea bg-muted"
                        />
                    ) : (
                        <p className="mt-1 text-gray-700">{biography}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
                    <div>
                        <label className="text-gray-700 font-semibold">Email</label>
                        {isEditing ? (
                            <>
                                <input
                                    {...register("email")}
                                    type="email"
                                    disabled
                                    className="shadow-sm input"
                                />
                            </>
                        ) : (
                            <p className="mt-1 text-gray-700">{email}</p>
                        )}
                    </div>
                    <div>
                        <label className="text-gray-700 font-semibold">Phone</label>
                        {isEditing ? (
                            <input
                                {...register("phone")}
                                type="tel"
                                className="shadow-sm input"
                            />
                        ) : (
                            <p className="mt-1 text-gray-700">{phone}</p>
                        )}
                    </div>

                </div>


                <div className="w-full">
                    <label className="text-gray-700 font-semibold">Education</label>
                    {isEditing ? (
                        <>
                            {fields.map((item, index) => (
                                <div key={item.id} className="flex w-full gap-2 mb-2">
                                    <input
                                        {...register(`education.${index}.name`)}
                                        placeholder="Institute Name"
                                        className="shadow-sm input flex-auto w-full min-w-[250px]"
                                    />
                                    <input
                                        {...register(`education.${index}.passingYear`)}
                                        placeholder="Year"
                                        className="shadow-sm input flex-1 min-w-16 w-10 "
                                    />
                                    <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <RiDeleteBack2Fill size={20} />
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={() => append({ name: '', passingYear: '' })}
                                className="text-primary block"
                            >
                                <MdAddCard size={20} />
                            </button>
                        </>
                    ) : (
                        <div>
                            {education.map((edu, index) => (
                                <div key={index} className="mt-1 text-gray-700">
                                    {edu.name} - {edu.passingYear}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {/* {isEditing && (
                    <div className="mb-4 mt-9">
                        <button
                            type="button"
                            className="text-primary font-semibold hover:underline"
                            onClick={() => setShowAdvanced(!showAdvanced)}
                        >
                            {showAdvanced ? 'Hide Advanced' : 'Advanced'}
                        </button>
                    </div>
                )} */}

                {/* {isEditing && showAdvanced && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="text-gray-700 font-semibold">Password</label>
                            <input
                                {...register("password")}
                                type="password"
                                className="shadow-sm input"
                            />
                        </div>
                        <div>
                            <label className="text-gray-700 font-semibold">Confirm Password</label>
                            <input
                                {...register("confirmPassword")}
                                type="password"
                                className="shadow-sm input"
                            />
                        </div>
                    </div>
                )} */}

                {isEditing && (
                    <div className="my-4">
                        <p className="text-primary text-lg font-bold flex gap-2 mb-2 items-center">
                            <AiFillSetting /> Settings
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <div className="bg-muted min-w-[200px] w-full max-w-[300px] px-4 py-2 flex justify-between rounded-md font-medium">
                                Email Visibility <ToggleSwitch control={control} name="isShowEmail" />
                            </div>
                            <div className="bg-muted min-w-[200px] w-full max-w-[300px] px-4 py-2 flex justify-between rounded-md font-medium">
                                Phone Visibility <ToggleSwitch control={control} name="isShowPhone" />
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex justify-end items-center mt-6">
                    {isEditing && (
                        <button type="submit" className="bg-primary text-white py-2 px-4 rounded-md flex gap-2" disabled={isLoading}>
                            {isLoading ? <><Spiner height={'30px'} style={'text-white'} /> Uploading...</> : 'Save Changes'}
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default DProfile;
