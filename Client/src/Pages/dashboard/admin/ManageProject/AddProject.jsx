import { ImSpinner9 } from "react-icons/im";
import { BiArrowBack } from "react-icons/bi";
import { AiFillPlusCircle } from "react-icons/ai";
import { FaUserPlus } from "react-icons/fa";
import { RiUploadCloud2Fill } from "react-icons/ri";
import { AiFillSetting } from "react-icons/ai";
import React, { useEffect, useRef, useState } from "react";
import { RxCross2, RxUpdate } from "react-icons/rx";
import { RiImageAddFill } from "react-icons/ri";
import { RiContactsBookUploadFill } from "react-icons/ri";
import { ImCloudUpload } from "react-icons/im";
import CSwitch from "@/component/Switch/CSwitch";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";
import CustomModal from "@/component/modal/CustomModal";
import { closeModal, openModal, resetModal } from "@/redux/features/tabsAndModal/modalSlice";
import { FaYoutube } from "react-icons/fa";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useForm } from "react-hook-form";
import {
    setThumbnailPrev,
    setProjectVideoURL,
    setIsProjectVideo,
    setImagePreview,
    setShortDesLength,
    setIsFeatured,
    setIs3dModel,
    setP3dModel,
    setStatus,
    setIsYtUploading,
    setYtUploadedId,
    setContributors,
    setContributorsAll,
    setIsDragging
} from "@/redux/features/addProject/addProjectSlice";
import Spiner from "@/component/Loading/Spiner";
import { useGetSingleProjectQuery, usePostProjectMutation, useUpdateProjectMutation } from "@/redux/features/addProject/addProjectApi";
import { useToast } from "@/components/ui/use-toast";
import { useGetAllServicesQuery } from "@/redux/features/service/serviceApi";
import Loading from "@/component/Loading/Loading"
import { useGetAllUsersQuery } from "@/redux/features/auth/authApi";
import LazyImage from "@/component/LazyLoader/LazyImage";
// import useYoutubeOauth from "@/utility/YoutubeOuth";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import { Player } from "@lottiefiles/react-lottie-player";
import { uploadImagesToImgBB } from "@/utility/ImgBBUploader";
import Uploading from "@/component/Uploading/Uploading";
import ToggleSwitch from "@/component/Switch/ToogleSwitch";
import { uploadVideoToYouTube } from "@/utility/YoutubeVideoUploader";
import { MdDelete } from "react-icons/md";

const AddProject = ({ }) => {
    const { id } = useParams()
    const { data: service = [], isLoading: serLoading } = useGetAllServicesQuery('?_id=1')
    const { data: user = [] } = useGetAllUsersQuery()
    // const [setIdToGetExistProject, { data: exist, isLoading:ePLoading }] = useGetSingleProjectMutation(id)
    const { data: exist, isLoading: ePLoading } = useGetSingleProjectQuery(id, { skip: !id })
    const [updateProject, { updateLoading }] = useUpdateProjectMutation()
    // const { handleOauth } = useYoutubeOauth()
    const [uData, setUData] = useState(exist?.data || {})
    const services = service?.data || []
    const { toast } = useToast()
    const dispatch = useDispatch()
    const { token } = useSelector((state) => state.authSlice)
    const [postProject, { isLoading }] = usePostProjectMutation()
    const [thumbLoading, setThumbLoading] = useState(false)
    const [sliderImgLoading, setSliderImgLoading] = useState(false)

    const {
        thumbnailPrev,
        projectVideoURL,
        isProjectVideo,
        isYtUploading,
        ytUploadedVideoId,
        imagePreview,
        isDragging,
        shortDesLength,
        isFeatured,
        is3dModel,
        p3dModel,
        status,
        projectStatus,
        contributors,
        allStatus,
        allProjectStatus,
        ytVisibility,
    } = useSelector((state) => state.addProjectSlice);


    const [defaultService, setDefaultService] = useState("");
    const [uploadedPVideo, setUploadedPVideo] = useState(null);
    const members = user?.data?.map((u) => ({ _id: u?._id, name: u?.name, profilePicture: u?.avatar ? u?.avatar : 'https://i.ibb.co/GR2MfXf/vecteezy-hand-drawnman-avatar-profile-icon-for-social-networks.jpg' }))
    // refs
    const thumbnailRef = useRef(null);
    const sliderImageRef = useRef(null);
    const videoUploadRef = useRef(null);

    // dropdowns data

    const { register, handleSubmit, reset, watch, formState, control } = useForm({
        defaultValues: {
            isFeatured: false,
            isHeroSlider: false,
            is3dModel: true,
            ytVisibilityStatus: 'Public'

        }
    });
    const { isDirty, errors } = formState
    const projectName = watch('projectName')
    const shortDes = watch('shortDes')
    const tags = watch('tags')
    const visibility = watch('ytVisibilityStatus')
    const videoURL = watch('videoURL')


    // thumbnail

    const handleThumbnailChange = async (e) => {
        const thumbFile = e.target.files
        setThumbLoading(true)
        if (thumbFile) {
            const url = await uploadImagesToImgBB(thumbFile)
            encryptDataAndStore('thumb', url[0])
            dispatch(setThumbnailPrev(url[0]))
        }
        setThumbLoading(false)
    }

    // slider image operations start
    const handleSliderImageChange = async (e) => {
        setSliderImgLoading(true)
        const sliderImages = e.target.files

        if (sliderImages) {
            const urls = await uploadImagesToImgBB(sliderImages)

            const allImages = [...imagePreview, ...urls]
            encryptDataAndStore('sImgP', allImages)
            dispatch(setImagePreview(allImages))
        }

        setSliderImgLoading(false)
    }


    const handleDrop = (event) => {
        event.preventDefault(); // Prevent default behavior
        dispatch(setIsDragging(false));
        const files = Array.from(event.dataTransfer.files); // Get all dropped files

        // Filter out only image files
        const imageFiles = files.filter((file) => file.type.startsWith('image/'));

        if (imageFiles.length > 0) {
            const fileFormate = { target: { files: imageFiles } };
            handleSliderImageChange(fileFormate);
        } else {
            toast({ variant: 'destructive', title: "There is no Images" })
        }
    };




    // const handleImagePreview = async (files) => {
    //     const allImages = [...imagePreview, ...files]
    //     encryptDataAndStore('sImgP', allImages)
    //     dispatch(setImagePreview(allImages))
    // };


    // slider image operations end

    const handleDeleteImagePreview = (url) => {
        const result = imagePreview?.filter(img => (img?.url || img) !== (url?.url || url))
        encryptDataAndStore('sImgP', result)
        dispatch(setImagePreview(result))
        if (url?.delete) window.open(url?.delete, '_blank')
    };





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
            setTimeout(() => {
                dispatch(openModal('projectVideoModal'));
            }, 1000);
        }
    }


    const handleTriggerUploadVideo = async () => {
        dispatch(setIsYtUploading(true))
        const acToken = decryptDataFromStore('YtToken');
        // const ytToken = JSON.parse(acToken)
        const tagsArr = tags?.split(',')

        if (!projectName) {
            dispatch(setIsYtUploading(false))
            return toast({
                variant: "destructive",
                title: 'Unfilled Project Name',
                description: "Please Fill up the 'Project Name' input field"
            })
        } else {
            if (uploadedPVideo && projectName) {
                // const formData = new FormData();
                // formData.append('video', uploadedPVideo);
                // formData.append('name', projectName);
                // formData.append('description', shortDes);
                // formData.append('token', ytToken?.access_token);
                // if (tagsArr[0]) {
                //     formData.append('tags', JSON.stringify(tags?.split(',')));
                // }
                // if (visibility) {
                //     formData.append('visibility', visibility);

                // }

                try {
                    // const response = await fetch('/api/v1/project/youtube/upload', {
                    //     method: 'POST',
                    //     body: formData,
                    //     headers: {
                    //         'Authorization': `Bearer ${token}`
                    //     },
                    //     credentials: 'include',
                    // });

                    // if (!response.ok) {
                    //     console.error('HTTP Error:', response.status, response.statusText);
                    //     const errorBody = await response.text();
                    //     console.error('Error Body:', errorBody);
                    //     throw new Error('Failed to upload video');
                    // }

                    // const res = await response.json();
                    const id = await uploadVideoToYouTube(uploadedPVideo, projectName, tags, visibility)

                    const videoId = id
                    if (videoId) {
                        encryptDataAndStore('videoId', videoId)
                        dispatch(setYtUploadedId(videoId))
                    }

                    // if (res?.refAuth) {
                    //     handleOauth()
                    // }
                    dispatch(setIsYtUploading(false))
                    dispatch(closeModal('projectVideoModal'));
                    dispatch(resetModal());
                    // Handle further actions based on the response if  
                } catch (error) {
                    // handleOauth()
                    console.error('Error uploading video:', error);
                    dispatch(setIsYtUploading(false))
                    // Handle error scenarios, e.g., show error message to user
                }
            }
        }

    };


    const onSubmit = async (data) => {
        if (Object.keys(errors).length === 0) {
            const cont = contributors?.map(u => ({ _id: u?._id }))
            if (!thumbnailPrev) {
                toast({
                    title: 'Please Upload a Thumbnail',
                    variant: 'destructive'
                })
                return
            }

            const projectData = {
                project_name: data?.projectName,
                service: data?.service,
                subtitle: data?.subtitle,
                short_description: data?.shortDes,
                sector: data?.sector,
                sub_sector: data?.sub_sector,
                about_project: {
                    city: data?.city,
                    region: data?.region,
                    fullAddress: data?.fullAddress,
                    budget: data?.budget,
                    size: data?.size,
                    year_completed: data?.yearCompleted,
                    description: data?.aboutProject,
                    amenities: data?.amenities?.split(',')
                },
                contributors: cont.map(contributor => ({ _id: contributor?._id })),
                client_challenge_des: data?.clientChallengeDes,
                approach_and_solution_des: data?.approachSolutionDes,
                about_description: data?.aboutProject,
                client: {
                    name: data?.clientName,
                    title: data?.clientDesignation,
                    number: data?.clientNumber,
                    feedback: data?.customerFeedback
                },
                // project_images: imagePreview?.map(p => p?.url?.replace('https://dl.dropboxusercontent.com/scl/fi/', '')),
                project_images: imagePreview?.map(p => (p?.url || p)) || [],
                // thumbnail: thumbnailPrev?.replace('https://dl.dropboxusercontent.com/scl/fi/', ''),
                thumbnail: thumbnailPrev?.url || thumbnailPrev,
                project_video: ytUploadedVideoId,
                three_d_image: data?.is3dModel ? p3dModel : '',
                settings: {
                    status: status,
                    project_status: projectStatus,
                    isFeatured: data?.isFeatured,
                    is3dModel: data?.is3dModel,
                    isHeroSlider: data?.isHeroSlider,

                }
            };

            let result
            if (id) {
                result = await updateProject({ id, data: { ...projectData } })
            } else {
                result = await postProject(projectData)
            }
            if (result?.data?.success) {
                reset();
                toast({
                    title: result?.data?.message,
                    description: `You May ${id ? "Update" : "Submit"} another Project`
                })
                dispatch(setP3dModel({}))
                dispatch(setImagePreview([]))
                dispatch(setYtUploadedId(''))
                dispatch(setProjectVideoURL(''))
                dispatch(setContributorsAll([]))
                dispatch(setThumbnailPrev(''))
                setUploadedPVideo('')
                localStorage.removeItem("model3d")
                localStorage.removeItem("sImgP")
                localStorage.removeItem("contributors")
                localStorage.removeItem("videoId")
                localStorage.removeItem("thumb")

                // encryptDataAndStore('sImgP', [])
                // encryptDataAndStore("thumb", '')
                // encryptDataAndStore('videoId', '')
                // encryptDataAndStore("contributors", [])
            }

        } else {
            // Show a toast for each error field
            for (let errorField in errors) {
                toast({
                    title: `${errorField.charAt(0).toUpperCase() + errorField.slice(1)} is required`,
                    description: "Please fill out the required field.",
                    variant: "destructive", // Optional: to style the toast differently
                });
            }
        };
    }

    // useEffect(() => {
    //     const handleBeforeUnload = (event) => {
    //         if (isDirty) {
    //             const message = 'You have unsaved changes. Are you sure you want to leave?';
    //             event.preventDefault();
    //             event.returnValue = message; // For most browsers
    //             return message; // For some browsers
    //         }
    //     };

    //     window.addEventListener('beforeunload', handleBeforeUnload);

    //     return () => {
    //         window.removeEventListener('beforeunload', handleBeforeUnload);
    //     };
    // }, [isDirty]);


    useEffect(() => {
        if (videoURL) {
            function getVideoId(url) {
                const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^&\n]{11})/;
                const match = url.match(regex);
                return match ? match[1] : null;
            }

            if (videoURL) dispatch(setYtUploadedId(getVideoId(videoURL)))
        }
    }, [videoURL])
    useEffect(() => {
        if (id && uData?.service !== undefined) {
            setDefaultService(uData?.service)
            dispatch(setYtUploadedId(uData?.project_video))
        }
        const videoId = decryptDataFromStore("videoId")
        if (videoId) dispatch(setYtUploadedId(videoId))

        const sliderImage = decryptDataFromStore('sImgP')
        if (sliderImage) dispatch(setImagePreview(sliderImage))

        const thumb = decryptDataFromStore("thumb")
        if (thumb) dispatch(setThumbnailPrev(thumb))

        const contributors = decryptDataFromStore("contributors")
        if (contributors) dispatch(setContributorsAll(contributors))
        const model3d = decryptDataFromStore("model3d")
        if (model3d) dispatch(setP3dModel(model3d))
    }, [])
    useEffect(() => {
        if (exist?.data) setUData(exist?.data || {})
        if (id && uData?.service !== undefined) {
            setDefaultService(uData?.service)
            dispatch(setYtUploadedId(uData?.project_video))
        }

        if (uData?.project_video) dispatch(setYtUploadedId(uData?.project_video))
        if (uData?.contributors) dispatch(setContributorsAll(uData?.contributors))
        if (uData?.thumbnail) dispatch(setThumbnailPrev(uData?.thumbnail))
        if (uData?.project_images) dispatch(setImagePreview(uData?.project_images))
        if (uData?.three_d_image) dispatch(setP3dModel(uData?.three_d_image))

        if (uData) {
            reset({
                isFeatured: uData?.settings?.isFeatured ?? true,
                isHeroSlider: uData?.settings?.isHeroSlider ?? false,
                is3dModel: uData?.settings?.is3dModel,
                projectName: uData?.project_name,
                service: uData?.service,
                subtitle: uData?.subtitle,
                sector: uData?.sector,
                sub_sector: uData?.sub_sector,
                videoURL: uData?.videoURL,
                shortDes: uData?.short_description,
                clientName: uData?.client?.name,
                clientDesignation: uData?.client?.designation,
                clientNumber: uData?.client?.number,
                region: uData?.client?.region,
                city: uData?.client?.city,
                fullAddress: uData?.client?.fullAddress,
                budget: uData?.budget,
                yearCompleted: uData?.yearCompleted,
                ytVisibilityStatus: 'Public',
                size: uData?.size,
                customerFeedback: uData?.customerFeedback,
                aboutProject: uData?.about_project?.description,
                clientChallengeDes: uData?.about_project?.clientChallengeDes,
                amenities: uData?.about_project?.amenities?.join(', '),
                approachSolutionDes: uData?.about_project?.approachSolutionDes,
            });
        }

    }, [exist, uData, reset])





    // const expiryDate = window.location.search?.split('&')[0]?.replace('?expiry_date_of_access_token=', '')
    // const access_token = window.location.search?.split('&')[1]?.replace('access_token=', '')
    // const existAccessToken = localStorage.getItem('YtToken')
    // const selectedPath = location.href?.includes("tabAddProject") || location.href?.includes("tabManageProject/update")

    // React.useEffect(() => {
    // if (selectedPath && !access_token && !existAccessToken && access_token !== 'false') handleOauth()

    // if (access_token && expiryDate && access_token !== 'false') {
    //     encryptDataAndStore('YtToken', JSON.stringify({ access_token, expiryDate }))
    //     const access_tokenRepURL = window.location.href.replace(access_token, "false")
    //     const freshURL = access_tokenRepURL.replace(expiryDate, 0)
    //     if (freshURL) window.location.href = freshURL
    // }
    // }, [selectedPath, access_token])


    if (ePLoading && serLoading) <Loading />
    return (<>
        <form onSubmit={handleSubmit(onSubmit)} >
            {id && <div className="flex flex-col justify-center gap-2 w-full">
                <button type="button" onClick={() => {
                    localStorage.removeItem("model3d");
                    localStorage.removeItem("sImgP");
                    localStorage.removeItem("contributors");
                    localStorage.removeItem("videoId");
                    localStorage.removeItem("thumb");
                    dispatch(setP3dModel({}))
                    dispatch(setImagePreview([]))
                    dispatch(setYtUploadedId(''))
                    dispatch(setProjectVideoURL(''))
                    dispatch(setContributorsAll([]))
                    dispatch(setThumbnailPrev(''))
                    setUploadedPVideo('')
                    history.back();
                }} className="iconButton btn-primary ml-auto"><BiArrowBack /> Back</button>
                <h1 className="text-center  text-lg text-primary font-bold underline">Update {uData?.project_name}</h1>
            </div>}
            <div className="xl:flex gap-1 p-2 ">
                <div className="w-full xl:w-[60%]  mt-5">
                    {/* thumbnail */}
                    {/* 
                    <DropBoxUploadFileChooser extensions={[".jpg", ".jpeg", ".png", ".webp"]} setFiles={setThumbnail} callBackFunc={handleThumbnailPrev} btnText={<div className="bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold  h-52 shadow-sm rounded-md flex items-center flex-col justify-center ">
                        {thumbnailPrev && <><img src={ConvertToImgLink(thumbnailPrev)} className={' w-full h-full absolute z-20  top-0 left-0'} />
                            <RxUpdate className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 left-2" size={20} />
                        </>}
                        <ImCloudUpload className="text-primary" size={35} />
                        <h2>Thumbnail</h2>

                    </div>} /> */}


                    {/* <div onClick={handleThumbnail} className="bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold  h-52 shadow-sm rounded-md flex items-center flex-col justify-center ">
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
                    </div> */}



                    <div
                        onClick={() => thumbLoading
                            ? toast({ variant: "destructive", title: "One Image is Uploading..." })
                            : thumbnailRef.current.click()}
                        className={`bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold h-52 shadow-sm rounded-md flex items-center flex-col justify-center `}
                    >
                        {thumbnailPrev && (
                            <>
                                <img
                                    src={ConvertToImgLink(thumbnailPrev?.url || thumbnailPrev)}
                                    loading="lazy"
                                    onLoad={() => setThumbLoading(false)}  // Set thumbLoading to false after the image is loaded
                                    onError={() => setThumbLoading(false)} // Handle any image load error
                                    style={{ opacity: thumbLoading ? 0 : 1 }}
                                    className={'w-full h-full absolute z-20 top-0 left-0'}
                                />
                                <RxUpdate className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 left-2" size={20} />
                                <MdDelete onClick={() => { dispatch(setThumbnailPrev('')); thumbnailPrev?.delete && window.open(thumbnailPrev?.delete, '_blank'); encryptDataAndStore('thumb', '') }} className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 right-2" size={20} />
                            </>
                        )}

                        {thumbLoading ? (
                            <Uploading isText={true} />
                        ) : <>
                            <ImCloudUpload className="text-primary" size={35} />
                            {!thumbLoading && <h2>Thumbnail</h2>}
                        </>}

                    </div>
                    <input
                        ref={thumbnailRef}
                        type="file"
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleThumbnailChange}
                    />


                    {/*Project Slider Images*/}
                    <h2 className="flex gap-2  items-center text-center text-lg font-semibold"> <RiContactsBookUploadFill className="text-primary" size={25} /> Upload Slider Images</h2>
                    <div onDragEnter={() => dispatch(setIsDragging(true))} onDragOver={e => e.preventDefault()} onDragLeave={(e) => {
                        !e.currentTarget.contains(e.relatedTarget) && dispatch(setIsDragging(false));
                    }} onDragEnd={() => dispatch(setIsDragging(false))} onDrop={handleDrop} className={`flex flex-wrap  shadow-sm gap-3 bg-muted justify-start p-3 items-center   min-h-52 rounded-md ${isDragging && 'border-2 border-dashed'}`}>
                        {/* <DropBoxUploadFileChooser extensions={[".jpg", ".jpeg", ".png", ".webp"]} setFiles={setImageFile} isMultiple={true} callBackFunc={handleImagePreview} btnText={<div className="h-28 w-40 bg-white border-2 cursor-pointer border-dashed flex flex-col items-center justify-center shadow-sm rounded">
                            <RiImageAddFill className="text-primary" size={25} />
                            <p>Click here..</p>
                        </div>
                        } /> */}



                        {sliderImgLoading ? <div className={`h-28 w-40 bg-white border-2 cursor-pointer border-dashed  shadow-sm rounded `}><Uploading internalStyle={{ height: "100px" }} /></div> :
                            <div onClick={() => sliderImageRef.current.click()} className={`h-28 w-40 bg-white border-2 cursor-pointer border-dashed flex flex-col items-center justify-center shadow-sm rounded ${isDragging && 'border-2 border-thardary'}`}>
                                <RiImageAddFill className="text-primary" size={25} />
                                {isDragging ? <p>Drop Files Here</p> : <p>Drag Here or Click</p>}
                            </div>}


                        <input
                            ref={sliderImageRef}
                            type="file"
                            style={{ display: 'none' }}
                            accept="image/*"
                            onChange={handleSliderImageChange}
                            multiple
                        />

                        {imagePreview?.map((url, idx) => <div key={idx} className="h-28 w-40 flex-auto rounded-md relative bg-white  flex items-center justify-center shadow-sm "
                        >
                            <RxCross2 onClick={() => handleDeleteImagePreview(url)} className="text-thardary absolute font-black cursor-pointer -top-1 -right-1 bg-white rounded-full p-1 border-thardary border" size={25} />
                            <img loading="lazy"
                                onLoad={() => setSliderImgLoading(false)}
                                onError={() => setSliderImgLoading(false)}
                                src={ConvertToImgLink(url?.url || url)} style={{ aspectRatio: '16 / 9', opacity: sliderImgLoading ? 0 : 1 }} className="h-full w-full rounded-md" />
                        </div>)}
                    </div>

                    <hr className="w-full border border-muted rounded my-5" />

                    {/* Settings */}
                    <h2 className="flex gap-2  items-center text-center text-lg font-semibold"> <AiFillSetting className="text-primary" size={25} /> Settings</h2>

                    {/* status */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-2 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label>Status</label>
                            <select onChange={e => setStatus(e.target.value)} className="border-none outline-none pl-4">
                                {allStatus?.map(stat => <option key={stat} className="pr-4" defaultChecked={status} defaultValue={status}>{stat}</option>)}
                            </select>
                        </div>
                    </div>
                    {/* project status */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label>Project Status</label>
                            <select onChange={e => setStatus(e.target.value)} className="border-none outline-none pr-2 pl-4">
                                {allProjectStatus?.map(stat => <option key={stat} className="" defaultChecked={projectStatus} defaultValue={projectStatus}>{stat}</option>)}
                            </select>
                        </div>
                    </div>
                    {/* is Featured */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Featured Project</label>
                            <ToggleSwitch control={control} onChangeCustom={setIsFeatured} name={'isFeatured'} />

                        </div>
                    </div>
                    {/* Project Video available */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">Hero Slider</label>
                            <ToggleSwitch control={control} onChangeCustom={setIsProjectVideo} name={'isHeroSlider'} />
                        </div>
                    </div>
                    {/* is3dMode available */}
                    <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                        <div className="flex items-center justify-between gap-3">
                            <label htmlFor="isFeatured">3D Model</label>
                            {is3dModel && <DropBoxUploadFileChooser btnText={'3dModel'} files={p3dModel} callBackFunc={(e) => {
                                dispatch(setP3dModel(...e))
                                encryptDataAndStore("model3d", ...e)
                            }} setFiles={setP3dModel} />}
                            <ToggleSwitch control={control} onChangeCustom={setIs3dModel} dispatch={dispatch} name={'is3dModel'} />
                        </div>
                    </div>

                </div>
                <div className=" mx-auto p-4  w-full">

                    {/* form input fields */}
                    <div className="w-full space-y-8 text-base font-medium">

                        <fieldset className="space-y-4 border-2  px-4 py-1 rounded text-primary">
                            <legend className=" text-center px-4  border-2 rounded-full">Basic Info</legend>


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">

                                <input title="Project Name" className="input" defaultValue={projectName || uData?.project_name}   {...register('projectName', { required: true })} type="text" placeholder="Project Name" />
                                <select {...register("service", { required: true })} defaultChecked={defaultService} defaultValue={defaultService} className="outline-none primary border-b-2 ">
                                    {!id && <option disabled value={"select"}>Select a Service</option>}
                                    {services?.map(ser => <option key={ser?._id} defaultChecked={defaultService} value={ser?._id}>{ser?.title}</option>)}

                                </select>

                            </div>


                            <div className="w-full">
                                <input title="Subtitle" className="input" defaultValue={uData?.subtitle}    {...register('subtitle', { required: true })} type="text" placeholder="Subtitle" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <input title="Sector" className="input" defaultValue={uData?.sector}   {...register('sector', { required: true })} type="text" placeholder="Sector" />
                                <input title="Sub Sector" className="input" defaultValue={uData?.sub_sector} {...register('sub_sector', { required: true })} type="text" placeholder="sub sector" />

                            </div>


                            {isProjectVideo && <div className="relative"><input className="input"    {...register('videoURL')} title="Project Video URL" type="url" defaultValue={ytUploadedVideoId && "https://www.youtube.com/embed/" + ytUploadedVideoId} placeholder="project video URL" /> <RiUploadCloud2Fill onClick={() => projectVideoURL ? dispatch(openModal('projectVideoModal')) : handleUploadVideo()} className="text-thardary absolute cursor-pointer right-0 top-1/2 -translate-y-1/2" size={25} /></div>}
                            <input
                                ref={videoUploadRef}
                                type="file"
                                style={{ display: 'none' }}
                                accept="video/*"
                                onChange={handleVideoChange}
                            />
                            {(uploadedPVideo || ytUploadedVideoId) &&
                                <CustomModal
                                    id="projectVideoModal"
                                    title="Upload Video "
                                    description="The task has been successfully completed."
                                    content={<div className="relative ">
                                        {isYtUploading ? <Uploading isText={true} internalStyle={{ width: '100%', height: '100%' }} /> : <>    {projectVideoURL && <RxUpdate onClick={handleUploadVideo} size={30} className="text-thardary cursor-pointer top-2 z-40 left-2 rounded-full bg-muted border-thardary border p-2 absolute" />}
                                            {projectVideoURL && <video src={projectVideoURL} controls className={' rounded-md mb-1 w-full h-full  z-50 top-0 left-0'} />}</>}

                                        <div className="space-y-2">
                                            <input title="Project Name" className="input text-base" defaultValue={uData?.project_name || projectName}   {...register('projectName')} type="text" placeholder="Project Name" />
                                            <div className="md:flex gap-3 w-full">
                                                <input type="text" {...register('tags')} title="Enter Tags ex: BMCL, project" className="input text-base" placeholder="Enter Tags ex: BMCL, project, etc" ></input>
                                                <select title="Visibility" {...register("ytVisibilityStatus")} defaultValue={"Public"} className="px-2 outline-none primary border-b-2 w-full md:w-auto mt-2 md:mt-0  text-base font-semibold">

                                                    {ytVisibility?.map(st => <option key={st} value={st}>{st}</option>)}

                                                </select>
                                            </div>


                                        </div>

                                    </div>}

                                    footer={
                                        <div className="flex gap-2 items-center justify-center w-full">     <button onClick={handleTriggerUploadVideo} disabled={isYtUploading} className=" iconButton bg-thardary text-white w-52 flex justify-center items-center max-h-10">{isYtUploading ? <Spiner height={"80px"} /> : <><FaYoutube /> Youtube</>}</button>
                                        </div>
                                    }
                                />}

                            <div className="w-full relative">
                                <span className="absolute left-2 bottom-2 text-secondary-foreground">{shortDesLength}</span>
                                <textarea defaultValue={id ? uData?.description : shortDes}  {...register('shortDes', { required: true })} onChange={e => setShortDesLength(180 - e.target.value.length)} maxLength="180" title="Short Description" className="textarea" rows="3" placeholder="Type a short Description Here..." ></textarea>
                            </div>
                        </fieldset>

                        {!isProjectVideo && <h1 className="text-base font-semibold tracking-widest text-center hidden md:block">. . .</h1>}

                        {/* client Info */}
                        <fieldset className="space-y-4 border-2 p-4 rounded text-primary">
                            <legend className=" text-center px-4  border-2 rounded-full">Client Info</legend>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='Client Name' defaultValue={uData?.client?.name} className="input"    {...register('clientName', { required: true })} type="text" placeholder="Client Name" />
                                <input title='Client Designation' defaultValue={uData?.client?.title} className="input"    {...register('clientDesignation', { required: true })} type="text" placeholder="Client Designation" />
                                <input title='Client Name' className="input" defaultValue={uData?.client?.number} {...register('clientNumber', { required: true })} type="tel" placeholder="Client Number" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='region' defaultValue={uData?.about_project?.region} className="input"    {...register('region', { required: true })} type="text" placeholder="region" />
                                <input title='city' defaultValue={uData?.about_project?.city} className="input"    {...register('city', { required: true })} type="text" placeholder="city" />
                                <input title='Full Address' defaultValue={uData?.about_project?.fullAddress} className="input"    {...register('fullAddress', { required: true })} type="text" placeholder="Full Address" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='budget' defaultValue={uData?.about_project?.budget} className="input"    {...register('budget', { required: true })} type="text" placeholder="budget" />
                                <input title='year completed' defaultValue={uData?.about_project?.year_completed} className="input"    {...register('yearCompleted', { required: true })} type="number" placeholder="year completed" />
                                <input title='size' className="input" defaultValue={uData?.about_project?.size}  {...register('size', { required: true })} type="text" placeholder="size" />
                            </div>
                            <textarea defaultValue={uData?.client?.feedback}  {...register('customerFeedback', { required: true })} title="Customer Feedback" className="textarea" placeholder="Customer Feedback" rows="4" ></textarea>
                        </fieldset>
                    </div>
                </div>
            </div>

            <fieldset className="space-y-4 border-t-2 p-4  mt-5 text-primary">
                <legend className=" text-center px-4 text-base font-semibold  border-2 rounded-full">Descriptions & Others</legend>
                <textarea defaultValue={uData?.about_description} {...register('aboutProject', { required: true })} title="About Project" className="textarea" placeholder="Type About this Project..." rows="4" ></textarea>
                <textarea defaultValue={uData?.client_challenge_des} {...register('clientChallengeDes', { required: true })} title="Client Challenge Description" className="textarea" placeholder="Type Client Challenge Description..." rows="4" ></textarea>
                <textarea defaultValue={id && uData?.about_project?.amenities?.join(', ')} {...register('amenities', { required: true })} title="amenities" className="textarea" placeholder="Type amenities" rows="4" ></textarea>
                <textarea defaultValue={uData?.approach_and_solution_des} {...register('approachSolutionDes', { required: true })} title="Approach and Solution Description" className="textarea" placeholder="Type Approach and Solution Description" rows="4" ></textarea>
            </fieldset>


            <fieldset className="space-y-4 border-t-2 p-4  mt-5 text-primary">
                <legend className=" text-center px-4 text-base font-semibold  border-2 rounded-full">Contributors</legend>
                <div className="flex gap-4 flex-wrap items-center text-base font-semibold">
                    {contributors?.length > 0 ? contributors?.map(cont => <div key={cont?.name} className="border-2 border-primary rounded-full overflow-hidden cursor-pointer" title={cont?.name}> <LazyImage callBackFunc={() => {
                        const result = contributors?.filter(u => u?._id !== cont?._id)
                        if (result) {
                            dispatch(setContributorsAll(result))
                            encryptDataAndStore("contributors", result)
                        }
                    }} src={cont?.profilePicture} className="h-16 w-16" /> </div>) : <p >Please Select Contributors of this Project</p>}
                    <CustomModal title={<p className="mr-7">Select Contributor</p>} id={"contributorsModal"} triggerText={<button type="button" className=" text-2xl text-primary p-3 rounded-full bg-muted"><FaUserPlus />  </button>}
                        content={<div className="max-h-[500px] overflow-y-auto compScroll rounded-md">
                            <div className="text-right mb-2 w-full">
                                <button
                                    type="button"
                                    onClick={() => {
                                        dispatch(setContributorsAll(members));
                                        encryptDataAndStore("contributors", members);
                                        dispatch(closeModal("contributorsModal"))
                                    }} className="btn-primary"> Select All</button>
                            </div>


                            {members?.map(({ _id, name, profilePicture }, idx) => <div key={_id + idx} className="bg-muted rounded-md p-2 mb-2 flex gap-3 items-center">
                                <LazyImage src={ConvertToImgLink(profilePicture) || 'https://via.placeholder.com/150'} className="h-16 w-16 rounded-full border" />
                                <p className="text-sm font-medium">{name}</p>
                                <AiFillPlusCircle onClick={() => {
                                    dispatch(setContributors({ _id, name, profilePicture }))
                                    dispatch(closeModal("contributorsModal"))
                                    if (!(contributors?.find(u => u?._id === _id))) {
                                        encryptDataAndStore('contributors', [...contributors, { _id, name, profilePicture }])
                                    }
                                }} className="text-xl cursor-pointer text-primary ml-auto" />
                            </div>)}
                        </div>}
                    />
                </div>
            </fieldset>


            <div className="text-center">
                <button className="px-4 py-2 bg-primary text-lg font-bold w-[250px] text-white rounded-lg mb-10 mx-auto flex items-center  justify-center gap-2" type="submit" disabled={isLoading || updateLoading}> {(isLoading || updateLoading) && <ImSpinner9 className="text-fourth text-xl animate-spin" />}   {uData ? 'Save Changes' : 'Submit'}</button>
            </div >
        </form >


    </>
    );
};
export default AddProject;
