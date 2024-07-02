import { AiFillCloseSquare } from "react-icons/ai";
import { AiFillSave } from "react-icons/ai";
import { RiUploadCloud2Fill } from "react-icons/ri";
import { AiFillSetting } from "react-icons/ai";
import React, { useEffect, useRef, useState } from "react";
import { RxCross2, RxUpdate } from "react-icons/rx";
import { RiImageAddFill } from "react-icons/ri";
import { RiContactsBookUploadFill } from "react-icons/ri";
import { ImCloudUpload } from "react-icons/im";
import CSwitch from "@/component/Switch/CSwitch";
import { useDispatch, useSelector } from "react-redux";
import { unstable_usePrompt, useBlocker, useNavigate } from "react-router-dom";
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";
import CustomModal from "@/component/modal/CustomModal";
import { closeModal, openModal, resetModal } from "@/redux/features/tabsAndModal/modalSlice";
import { FaYoutube } from "react-icons/fa";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useForm } from "react-hook-form";
import {
    setUniqueID,
    setThumbnailPrev,
    setProjectVideoURL,
    setIsProjectVideo,
    setImagePreview,
    setIsDragging,
    setShortDesLength,
    setIsFeatured,
    setIs3dModel,
    setP3dModel,
    setStatus,
    setProjectStatus,
    setIsYtUploading
} from "@/redux/features/addProject/addProjectSlice";

const AddProject = ({ handleOauth }) => {
    const dispatch = useDispatch()
    const navigate = useNavigate();

    // const prompt = unstable_usePrompt();

    const {
        uniqueID,
        thumbnailPrev,
        projectVideoURL,
        isProjectVideo,
        isYtUploading,
        imagePreview,
        isDragging,
        shortDesLength,
        isFeatured,
        is3dModel,
        p3dModel,
        status,
        projectStatus
    } = useSelector((state) => state.addProjectSlice);
    // const [isModalOpen, setIsModalOpen] = useState(false);
    const [isBlocking, setIsBlocking] = useState(true);
    const [thumbnail, setThumbnail] = useState(null);
    const [uploadedPVideo, setUploadedPVideo] = useState(null);
    const [imageFile, setImageFile] = useState([]);

    // refs
    const thumbnailRef = useRef(null);
    const videoUploadRef = useRef(null);
    const sliderImageRef = useRef(null);

    // dropdowns data
    const allStatus = ['publish', 'pending', 'private']
    const allProjectStatus = ['Completed', 'On Going']

    // thumbnail
    const handleThumbnail = (e) => {
        if (thumbnailRef.current) thumbnailRef.current.click()
    }
    const handleThumbnailChange = (e) => {
        const thumbFile = e.target.files[0]
        if (thumbFile) {
            const url = URL.createObjectURL(thumbFile)
            dispatch(setThumbnailPrev(url))
            setThumbnail(thumbFile)
        }
    }
    // video Upload
    const handleUploadVideo = (e) => {
        if (videoUploadRef.current) videoUploadRef.current.click()
    }
    const handleVideoChange = (e) => {
        const videoFile = e.target.files[0]
        if (videoFile) {
            const url = URL.createObjectURL(videoFile)
            dispatch(setProjectVideoURL(url))
            setUploadedPVideo(videoFile)
            dispatch(openModal('projectVideoModal'));
        }
    }
    const handleTriggerUploadVideo = async () => {
        dispatch(setIsYtUploading(true))
        const ytToken = decryptDataFromStore('YtToken');

        if (uploadedPVideo && ytToken) {
            const formData = new FormData();
            formData.append('video', uploadedPVideo);
            formData.append('name', 'Project 120 Portfolio Video');
            formData.append('description', 'this project 120 description');
            formData.append('tags', JSON.stringify(['project 120', 'construction']));

            try {
                const response = await fetch(import.meta.env.VITE_SERVER_BASE_URL + '/project/youtube/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error('Failed to upload video');
                }

                const res = await response.json();
                const videoId = res.videoId
                if (videoId) encryptDataAndStore('videoId', videoId)

                if (res?.refAuth) {
                    handleOauth()
                }
                dispatch(setIsYtUploading(false))
                // Handle further actions based on the response if  
            } catch (error) {
                console.error('Error uploading video:', error);
                dispatch(setIsYtUploading(false))
                // Handle error scenarios, e.g., show error message to user
            }
        }
    };




    // slider Images
    const handleSliderImage = () => {
        if (sliderImageRef.current) {
            sliderImageRef.current.click();
        }
    };

    const handleFileChange = (event) => {
        // const file = event.target.files[0];
        const fileArray = event.target.files;

        // const fileArray = [...files];

        if (fileArray.length > 0) {
            const newImageFiles = [...imageFile];
            const newImagePreviews = [...imagePreview];

            for (let i = 0; i < fileArray.length; i++) {
                const element = fileArray[i];
                const newID = `image${uniqueID + i}`;
                newImageFiles.push({ file: element, id: newID });
                const url = URL.createObjectURL(element);
                newImagePreviews.push({ url, id: newID });
            }

            if (imageFile.length + fileArray.length === newImageFiles.length) {
                setImageFile(newImageFiles)
                dispatch(setImagePreview(newImagePreviews))
                dispatch(setUniqueID(uniqueID + fileArray.length))
            }

        }
    };

    // DELETE THE IMAGE
    const handleDelete = (id) => {
        const recordedImageUrl = [...imagePreview]
        const recordedImageFile = [...imageFile]
        const checkExist = recordedImageFile.find(imgID => imgID.id === id)
        const checkUrlExist = recordedImageUrl.find(urlID => urlID.id === id)

        if (checkExist && checkUrlExist) {
            const updatedImagePreview = recordedImageUrl.filter(UrlData => UrlData.id !== id)
            const updatedImageFile = recordedImageFile.filter(fileData => fileData.id !== id)
            setImageFile(updatedImageFile)
            dispatch(setImagePreview(updatedImagePreview))
        }
    }

    // DRAG IMAGES TO UPLOAD
    const onDragOver = (e) => {
        e.preventDefault()
        dispatch(setIsDragging(true))
        e.dataTransfer.dropEffect = 'copy'
    }
    const DragLeave = (e) => {
        e.preventDefault()
        dispatch(setIsDragging(false))
    }
    const onDrop = (e) => {
        e.preventDefault()
        dispatch(setIsDragging(false))
        const fileArray = e.dataTransfer.files

        if (fileArray.length > 0) {
            const newImageFiles = [...imageFile];
            const newImagePreviews = [...imagePreview];

            for (let i = 0; i < fileArray.length; i++) {
                const element = fileArray[i];
                const newID = `image${uniqueID + i}`;
                console.log(element);

                newImageFiles.push({ file: element, id: newID });

                const url = URL.createObjectURL(element);
                newImagePreviews.push({ url, id: newID });
            }
            if (imageFile.length + fileArray.length === newImageFiles.length) {
                dispatch(setImageFile(newImageFiles))
                dispatch(setImagePreview(newImagePreviews))
                dispatch(setUniqueID(uniqueID + fileArray.length))
            }



        }
    }


    const { register, handleSubmit, reset, watch, formState } = useForm();
    const { isDirty } = formState
    const onSubmit = (data) => {
        console.log(data)

        // const result = dispatch(singInUser(data))
        console.log(result)
        // reset();
    };





    const handleModalClose = () => {

        dispatch(closeModal('promptModal')); // Dispatch action to close modal
        dispatch(resetModal()); // Dispatch action to close modal
    };

    const handleSaveAndLeave = () => {
        dispatch(closeModal('promptModal')); // Dispatch action to close modal

    }
    useBlocker((tx) => {
        if (isDirty) {

            dispatch(openModal('promptModal'));
        } else {
            tx.retry();
        }
    }, isBlocking);

    useEffect(() => {
        const handleBeforeUnload = (event) => {
            if (isDirty) {
                event.preventDefault();
                event.returnValue = ''; // Required for some browsers
                dispatch(openModal('promptModal'));
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [isDirty, dispatch]);

    return (<>
        <form onSubmit={handleSubmit(onSubmit)} >

            <div className="xl:flex gap-1 p-2 ">
                <div className="w-full xl:w-[60%]  mt-5">
                    {/* thumbnail */}
                    <div onClick={handleThumbnail} className="bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold  h-52 shadow-sm rounded-md flex items-center flex-col justify-center ">
                        {thumbnailPrev && <img src={thumbnailPrev} className={' w-full h-full absolute z-50 top-0 left-0'} />}
                        <ImCloudUpload className="text-primary" size={35} />
                        <h2>Thumbnail</h2>
                        <input
                            ref={thumbnailRef}
                            type="file"
                            style={{ display: 'none' }}
                            accept="image/*"
                            onChange={handleThumbnailChange}
                        />
                    </div>

                    {/*Project Slider Images*/}
                    <h2 className="flex gap-2  items-center text-center text-lg font-semibold"> <RiContactsBookUploadFill className="text-primary" size={25} /> Upload Slider Images</h2>
                    <div onDragOver={onDragOver} onDragLeave={DragLeave} onDrop={onDrop} className={`grid grid-cols-3 shadow-sm gap-3 bg-muted justify-start p-3 items-center   min-h-52 rounded-md ${isDragging && 'border-2 border-dashed'}`}>

                        <div onClick={handleSliderImage} className="h-28 w-40 bg-white border-2 cursor-pointer border-dashed flex flex-col items-center justify-center shadow-sm rounded">
                            <RiImageAddFill className="text-primary" size={25} />
                            {isDragging ? <p>Drop Files Here</p> : <p>Drag Here or Click</p>}
                        </div>

                        <input
                            ref={sliderImageRef}
                            type="file"
                            style={{ display: 'none' }}
                            accept="image/*"
                            onChange={handleFileChange}
                            multiple
                        />
                        {imagePreview?.map(({ url, id }) => <div key={id} className="h-28 w-40 rounded-md relative bg-white  flex items-center justify-center shadow-sm ">
                            <RxCross2 onClick={() => handleDelete(id)} className="text-thardary absolute font-black cursor-pointer -top-1 -right-1 bg-white rounded-full p-1 border-thardary border" size={25} />
                            <img src={url} className="h-full w-full rounded-md" />
                        </div>)}
                    </div>

                    <hr className="w-full border border-muted rounded my-5" />

                    {/* Settings */}
                    <h2 className="flex gap-2  items-center text-center text-lg font-semibold"> <AiFillSetting className="text-primary" size={25} /> Settings</h2>

                    {/* status */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-2 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Status</label>
                            <select onChange={e => setStatus(e.target.value)} className="border-none outline-none pl-4">
                                {allStatus?.map(stat => <option key={stat} className="pr-4" defaultChecked={status} defaultValue={status}>{stat}</option>)}
                            </select>
                        </div>
                    </div>
                    {/* project status */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Project Status</label>
                            <select onChange={e => setStatus(e.target.value)} className="border-none outline-none pr-2 pl-4">
                                {allProjectStatus?.map(stat => <option key={stat} className="" defaultChecked={projectStatus} defaultValue={projectStatus}>{stat}</option>)}
                            </select>
                        </div>
                    </div>
                    {/* is Featured */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Featured Project</label>
                            <CSwitch
                                id="isFeatured"
                                defaultCheck={isFeatured}
                                functionName={setIsFeatured}
                            />
                        </div>
                    </div>
                    {/* Project Video available */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Project Video</label>
                            <CSwitch
                                id="isProjectVideo"
                                defaultCheck={isProjectVideo}
                                functionName={setIsProjectVideo}
                            />
                        </div>
                    </div>
                    {/* is3dMode available */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">3D Model</label>
                            {is3dModel && <DropBoxUploadFileChooser btnText={'3dModel'} files={p3dModel} setFiles={setP3dModel} />}

                            <CSwitch
                                id="is3dMode"
                                defaultCheck={is3dModel}
                                functionName={setIs3dModel}
                            />
                        </div>
                    </div>

                </div>
                <div className=" mx-auto p-4  w-full">

                    {/* form input fields */}
                    <div className="w-full space-y-8 text-base font-medium">

                        <fieldset className="space-y-4 border-2  p-4 rounded text-primary">
                            <legend className=" text-center px-4  border-2 rounded-full">Basic Info</legend>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <input title="Project Name" className="input"    {...register('projectName', { required: true })} type="text" placeholder="Project Name" />
                                <input title="Service Name" className="input"    {...register('serviceName', { required: true })} type="text" placeholder="Service Name" />
                            </div>

                            <div className="w-full">
                                <input title="Subtitle" className="input"    {...register('subtitle', { required: true })} type="text" placeholder="Subtitle" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <input title="Sector" className="input"    {...register('sector', { required: true })} type="text" placeholder="Sector" />
                                <input title="Service Name" className="input"    {...register('serviceName', { required: true })} type="text" placeholder="Service Name" />
                            </div>


                            {isProjectVideo && <div className="relative"><input className="input"    {...register('videoURL', { required: true })} title="Project Video URL" type="url" placeholder="If project video URL Available (if not  click upload)" /> <RiUploadCloud2Fill onClick={() => projectVideoURL ? dispatch(openModal('projectVideoModal')) : handleUploadVideo()} className="text-thardary absolute cursor-pointer right-0 top-1/2 -translate-y-1/2" size={25} /></div>}
                            <input
                                ref={videoUploadRef}
                                type="file"
                                style={{ display: 'none' }}
                                accept="video/*"
                                onChange={handleVideoChange}
                            />
                            <CustomModal
                                id="projectVideoModal"
                                title="Upload Video "
                                description="The task has been successfully completed."
                                content={<div className="relative ">
                                    {projectVideoURL && <RxUpdate onClick={handleUploadVideo} size={30} className="text-thardary cursor-pointer top-2 z-40 left-2 rounded-full bg-muted border-thardary border p-2 absolute" />}
                                    {projectVideoURL && <video src={projectVideoURL} controls className={' w-full h-full  z-50 top-0 left-0'} />}
                                </div>}

                                footer={
                                    <div className="flex gap-2 items-center justify-center w-full">     <button onClick={handleTriggerUploadVideo} className=" iconButton bg-thardary text-white"><FaYoutube /> Youtube</button>
                                    </div>
                                }
                            />

                            <div className="w-full relative">
                                <span className="absolute left-2 bottom-2 text-secondary-foreground">{shortDesLength}</span>
                                <textarea    {...register('shortDes', { required: true })} onChange={e => setShortDesLength(180 - e.target.value.length)} maxLength="180" title="Short Description" className="textarea" rows="3" placeholder="Type a short Description Here..." ></textarea>
                            </div>
                        </fieldset>

                        {!isProjectVideo && <h1 className="text-base font-semibold tracking-widest text-center hidden md:block">. . .</h1>}
                        <fieldset className="space-y-4 border-2 p-4 rounded text-primary">
                            <legend className=" text-center px-4  border-2 rounded-full">Client Info</legend>
                            <input title='Client Name' className="input"    {...register('clientName', { required: true })} type="text" placeholder="Client Name" />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='Client Designation' className="input"    {...register('clientDesignation', { required: true })} type="text" placeholder="Client Designation" />
                                <input title='region' className="input"    {...register('region', { required: true })} type="text" placeholder="region" />
                                <input title='city' className="input"    {...register('city', { required: true })} type="text" placeholder="city" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='budget' className="input"    {...register('budget', { required: true })} type="text" placeholder="budget" />
                                <input title='year completed' className="input"    {...register('yearCompleted', { required: true })} type="text" placeholder="year completed" />
                                <input title='size' className="input"    {...register('size', { required: true })} type="text" placeholder="size" />
                            </div>
                            <textarea    {...register('customerFeedback', { required: true })} title="Customer Feedback" className="textarea" placeholder="Customer Feedback" rows="4" ></textarea>
                        </fieldset>
                    </div>
                </div>
            </div>

            <fieldset className="space-y-4 border-t-2 p-4  mt-5 text-primary">
                <legend className=" text-center px-4 text-base font-semibold  border-2 rounded-full">Descriptions & Others</legend>
                <textarea    {...register('aboutProject', { required: true })} title="About Project" className="textarea" placeholder="Type About this Project..." rows="4" ></textarea>
                <textarea    {...register('clientChallengeDes', { required: true })} title="Client Challenge Description" className="textarea" placeholder="Type Client Challenge Description..." rows="4" ></textarea>
                <textarea    {...register('amenities', { required: true })} title="amenities" className="textarea" placeholder="Type amenities" rows="4" ></textarea>
                <textarea    {...register('ApproachSolutionDes', { required: true })} title="Approach and Solution Description" className="textarea" placeholder="Type Approach and Solution Description" rows="4" ></textarea>
            </fieldset>

            <div className="text-center">
                <button className="px-4 py-2 bg-primary text-lg font-bold min-w-[250px] text-white rounded-lg mb-10" type="submit">Submit</button>
            </div>
        </form>

        {/* prompt modal */}
        <CustomModal id="promptModal" title="Unsaved Changes !!!" content={<p>You have unsaved changes. Do you really want to leave?</p>} footer={<><button className="iconButton" onClick={handleSaveAndLeave

        }><AiFillSave /> Save</button>
            <button className="iconButton" onClick={handleModalClose}><AiFillCloseSquare /> Close</button></>} />

    </>
    );
};
export default AddProject;
