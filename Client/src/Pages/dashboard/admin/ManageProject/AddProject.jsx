import { RxUpdate } from "react-icons/rx"; 
import { AiFillSetting } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { RiImageAddFill } from "react-icons/ri";
import { RiContactsBookUploadFill } from "react-icons/ri";
import { ImCloudUpload } from "react-icons/im";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch"
import CSwitch from "@/component/Switch/CSwitch";
import DropboxUploader from "@/component/DropBBox/DropBoxUploader";
import { setDropboxStatus } from "@/redux/features/dropbox/dropBoxSlice";
import { useDispatch } from "react-redux";
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";

const AddProject = () => {
    const dispatch = useDispatch()
    const [uniqueID, setUniqueID] = useState(1)
    const [thumbnail, setThumbnail] = useState(null)
    const [thumbnailPrev, setThumbnailPrev] = useState('')
    const [uploadedVideo, setUploadedVideo] = useState(null)
    const [uploadVideoPrev, setUploadedVideoPrev] = useState('')
    const [imageFile, setImageFile] = useState([])
    const [imagePreview, setImagePreview] = useState([])
    const [isDragging, setIsDragging] = useState(false)
    const [shortDesLength, setShortDesLength] = useState(180)

    const [isFeatured, setIsFeatured] = useState(true);
    const [is3dModel, setIs3dModel] = useState(true);
    const [status, setStatus] = useState('publish');
    const [projectStatus, setProjectStatus] = useState('Completed');

    const thumbnailRef = useRef(null);
    const videoUploadRef = useRef(null);
    const sliderImageRef = useRef(null);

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
        if (videoFile) {
            const url = URL.createObjectURL(videoFile)
            setUploadedVideoPrev(url)
            setUploadedVideo(videoFile)
        }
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



    // settings
    const handleIsFeatured = (event) => {
        setIsFeatured(!isFeatured);
    };



    // useEffect(() => {
    //     if (window.location.hash.includes('#access_token')) {
    //         dispatch(setDropboxStatus(true))
    //     }
    // }, [])

    return (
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
                {/* Youtube Video */}
                <div onClick={handleUploadVideo} className="bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold  h-60 shadow-sm rounded-md flex items-center flex-col justify-center ">
                   {uploadVideoPrev && <RxUpdate size={30} className="text-thardary top-2 z-40 left-2 rounded-full bg-muted border-thardary border p-2 absolute"/>}
                    {uploadVideoPrev && <video src={uploadVideoPrev} controls className={' w-full h-full absolute z-50 top-0 left-0'} />}
                    <ImCloudUpload className="text-primary" size={35} />
                    <h2>Thumbnail</h2>
                    <input
                        ref={videoUploadRef}
                        type="file"
                        style={{ display: 'none' }}
                        accept="video/*"
                        onChange={handleVideoChange}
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
                {/* is3dMode available */}
                <div className="shadow-sm bg-muted/10 w-full p-3 mt-1 font-semibold text-sm rounded-md border border-gray-300">
                    <div className="flex items-center justify-between gap-3">
                        <label htmlFor="isFeatured">3D Model</label>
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
                <form className="w-full space-y-9 text-base font-medium">
                    <fieldset className="space-y-4 border-2 p-4 rounded text-primary">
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


                        <div className="w-full relative">
                            <span className="absolute left-2 bottom-2 text-secondary-foreground">{shortDesLength}</span>
                            <textarea onChange={e => setShortDesLength(180 - e.target.value.length)} maxLength="180" title="Short Description" className="textarea" rows="3" placeholder="Type a short Description Here..." ></textarea>

                        </div>
                    </fieldset>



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

                        <textarea title="textarea" className="textarea"  placeholder="Customer Feedback" rows="4" ></textarea>

                    </fieldset>





                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="about_project">About Project Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="about_project" name="about_project" rows="4" defaultValue="Cascades Casino Delta is a mid-size gaming and entertainment facility located on a 400,000 sq. ft. site near the south end of the George Massey Tunnel. The vision for this casino was a full-service entertainment destination with a casual ambiance and the scale and amenities associated with a big-city entertainment facility, including exceptional customer service and attention to detail."></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="amenities">Amenities</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="amenities" name="amenities" rows="2" defaultValue="Over 500 slot machines and gaming tables, Dining options such as MATCH Eatery & Public House, Summit Bar, and The Buffet"></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="client_challenge">Client Challenge Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="client_challenge" name="client_challenge" rows="4" defaultValue="Developing and maintaining transformation programs in finance, logistics/supply chains, information technology, training and procurement to help foster cost effectiveness and efficiency without the loss of Defense capability. Taking advantage of opportunities to help reduce costs while maintaining operational capability through partnerships."></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="approach_and_solution">Approach and Solution Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="approach_and_solution" name="approach_and_solution" rows="4" defaultValue="The expansion includes eight additional wide-body gates, four jet bridge gates and four remote stand operation bus gates to increase capacity in the international terminal. The new restaurants and bars, retail areas, digital art and pet relief area improve the passenger experience. An iconic showpiece within the expansion is an island forest, complete with three live hemlock trees and contained within an open-air glass atrium."></textarea>
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="project_video">Project Video URL</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="project_video" name="project_video" defaultValue="https://www.youtube.com/watch?v=EpvU12sqBOk" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="three_d_image">3D Image</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="file" id="three_d_image" name="three_d_image" />
                    </div>

                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg mb-10" type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
};
export default AddProject;
