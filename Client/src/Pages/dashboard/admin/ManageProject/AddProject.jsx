import { RiUploadCloud2Fill } from "react-icons/ri";
import { AiFillSetting } from "react-icons/ai";
import { useRef, useState } from "react";
import { RxCross2, RxUpdate } from "react-icons/rx";
import { RiImageAddFill } from "react-icons/ri";
import { RiContactsBookUploadFill } from "react-icons/ri";
import { ImCloudUpload } from "react-icons/im";
import CSwitch from "@/component/Switch/CSwitch";
import { useDispatch } from "react-redux";
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";
import CustomModal from "@/component/modal/CustomModal";
import { openModal } from "@/redux/features/tabsAndModal/modalSlice";
import { FaDropbox, FaYoutube } from "react-icons/fa";

const AddProject = () => {
    const dispatch = useDispatch()
    const [uniqueID, setUniqueID] = useState(1)
    const [thumbnail, setThumbnail] = useState(null)
    const [thumbnailPrev, setThumbnailPrev] = useState('')
    const [uploadedVideo, setUploadedVideo] = useState(null)
    const [projectVideoURL, setProjectVideoURL] = useState('')
    const [imageFile, setImageFile] = useState([])
    const [imagePreview, setImagePreview] = useState([])
    const [isDragging, setIsDragging] = useState(false)
    const [shortDesLength, setShortDesLength] = useState(180)

    const [isFeatured, setIsFeatured] = useState(true);
    const [isProjectVideo, setIsProjectVideo] = useState(true);
    
    const [is3dModel, setIs3dModel] = useState(true);
    const [p3dModel, setP3dModel] = useState([]);
    const [status, setStatus] = useState('publish');
    const [projectStatus, setProjectStatus] = useState('Completed');

    const thumbnailRef = useRef(null);
    const videoUploadRef = useRef(null);
    const sliderImageRef = useRef(null);
    const proj3dModelRef = useRef(null);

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
            setThumbnailPrev(url)
            setThumbnail(thumbFile)
        }
    }
    // video Upload
    const handleUploadVideo = (e) => {
        if (videoUploadRef.current) videoUploadRef.current.click()
    }
    const handleVideoChange = (e) => {
        const videoFile = e.target.files[0]
        console.log("🚀 ~ handleVideoChange ~ videoFile:", videoFile)

        if (videoFile) {
            const url = URL.createObjectURL(videoFile)
            console.log("🚀 ~ handleVideoChange ~ url:", url)

            setProjectVideoURL(url)
            setUploadedVideo(videoFile)
            setTimeout(() => {
                console.log(projectVideoURL)
                console.log(uploadedVideo)
            }, 2000);
            dispatch(openModal('taskCompletionModal'));
        }
    }
const handleTriggerUploadVideo = ()=>{

}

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
                console.log(element);

                newImageFiles.push({ file: element, id: newID });

                const url = URL.createObjectURL(element);
                newImagePreviews.push({ url, id: newID });
            }

            setImageFile(newImageFiles);
            setImagePreview(newImagePreviews);
            setUniqueID(uniqueID + fileArray.length);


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
            console.log("🚀 ~ handleDelete ~ updatedImagePreview:", updatedImagePreview)
            const updatedImageFile = recordedImageFile.filter(fileData => fileData.id !== id)
            console.log("🚀 ~ handleDelete ~ updatedImageFile:", updatedImageFile)


            setImageFile(updatedImageFile)
            setImagePreview(updatedImagePreview)
        }
    }

    // DRAG IMAGES TO UPLOAD
    const onDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
        e.dataTransfer.dropEffect = 'copy'
    }
    const DragLeave = (e) => {
        e.preventDefault()
        setIsDragging(false)
    }
    const onDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)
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

            setImageFile(newImageFiles);
            setImagePreview(newImagePreviews);
            setUniqueID(uniqueID + fileArray.length);


        }
    }



    // useEffect(() => {
    //     if (window.location.hash.includes('#access_token')) {
    //         dispatch(setDropboxStatus(true))
    //     }
    // }, [])

    return (
        <form >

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

                  benchmark-server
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
                                <input title="Project Name" className="input" type="text" placeholder="Project Name" />
                                <input title="Service Name" className="input" type="text" placeholder="Service Name" />
                            </div>

                            <div className="w-full">
                                <input title="Subtitle" className="input w-full" type="text" placeholder="Subtitle" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <input title="Sector" className="input" type="text" placeholder="Sector" />
                                <input title="Service Name" className="input" type="text" placeholder="Service Name" />
                            </div>


                            {isProjectVideo && <div className="relative"><input className="input" title="Project Video URL" type="url" placeholder="If project video URL Available (if not  click upload)" /> <RiUploadCloud2Fill onClick={() => projectVideoURL ? dispatch(openModal('taskCompletionModal')) : handleUploadVideo()} className="text-thardary absolute cursor-pointer right-0 top-1/2 -translate-y-1/2" size={25} /></div>}
                            <input
                                ref={videoUploadRef}
                                type="file"
                                style={{ display: 'none' }}
                                accept="video/*"
                                onChange={handleVideoChange}
                            />
                            <CustomModal
                                id="taskCompletionModal"
                                // triggerText="Open Task Completion Modal"
                                title="Upload Video "
                                description="The task has been successfully completed."
                                content={<div className="relative ">
                                    {projectVideoURL && <RxUpdate onClick={handleUploadVideo} size={30} className="text-thardary cursor-pointer top-2 z-40 left-2 rounded-full bg-muted border-thardary border p-2 absolute" />}
                                    {projectVideoURL && <video src={projectVideoURL} controls className={' w-full h-full  z-50 top-0 left-0'} />}
                                </div>}

                                footer={
                                    <div className="flex gap-2 items-center justify-center w-full">     <button className=" iconButton bg-thardary text-white"><FaYoutube /> Youtube</button>
                                      </div>
                                }
                            />

                            <div className="w-full relative">
                                <span className="absolute left-2 bottom-2 text-secondary-foreground">{shortDesLength}</span>
                                <textarea onChange={e => setShortDesLength(180 - e.target.value.length)} maxLength="180" title="Short Description" className="textarea" rows="3" placeholder="Type a short Description Here..." ></textarea>
                            </div>
                        </fieldset>


                        {!isProjectVideo && <h1 className="text-base font-semibold tracking-widest text-center hidden md:block">. . .</h1>}
                        <fieldset className="space-y-4 border-2 p-4 rounded text-primary">
                            <legend className=" text-center px-4  border-2 rounded-full">Client Info</legend>
                            <input title='Client Name' className="input" type="text" placeholder="Client Name" />
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='Client Designation' className="input" type="text" placeholder="Client Designation" />
                                <input title='region' className="input" type="text" placeholder="region" />
                                <input title='city' className="input" type="text" placeholder="city" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input title='budget' className="input" type="text" placeholder="budget" />
                                <input title='year completed' className="input" type="text" placeholder="year completed" />
                                <input title='size' className="input" type="text" placeholder="size" />
                            </div>
                            <textarea title="textarea" className="textarea" placeholder="Customer Feedback" rows="4" ></textarea>
                        </fieldset>
                    </div>
                </div>
            </div>

            <fieldset className="space-y-4 border-t-2 p-4  mt-5 text-primary">
                <legend className=" text-center px-4 text-base font-semibold  border-2 rounded-full">Descriptions & Others</legend>
                <textarea title="About Project" className="textarea" placeholder="Type About this Project..." rows="4" ></textarea>
                <textarea title="Client Challenge Description" className="textarea" placeholder="Type Client Challenge Description..." rows="4" ></textarea>
                <textarea title="amenities" className="textarea" placeholder="Type amenities" rows="4" ></textarea>
                <textarea title="Approach and Solution Description" className="textarea" placeholder="Type Approach and Solution Description" rows="4" ></textarea>
            </fieldset>

            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg mb-10" type="submit">Submit</button>
        </form>
    );
};
export default AddProject;
