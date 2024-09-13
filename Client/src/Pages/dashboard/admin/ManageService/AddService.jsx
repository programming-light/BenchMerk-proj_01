import { MdDelete } from "react-icons/md";
import { TbSubtask } from "react-icons/tb";
import { MdOutlinePostAdd } from "react-icons/md";
import { MdLibraryAdd } from "react-icons/md";
import { AiOutlineSubnode } from "react-icons/ai";
import DeviderText from '@/component/Devider/DeviderText';
import { setService } from '@/redux/features/service/serviceSlice';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";
import { ImCloudUpload } from "react-icons/im";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { usePostServiceMutation } from "@/redux/features/service/serviceApi";
import Loading from "@/component/Loading/Loading";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { uploadImagesToImgBB } from "@/utility/ImgBBUploader";
import { RxUpdate } from "react-icons/rx";
import Uploading from "@/component/Uploading/Uploading";
import { ConvertToImgLink } from "@/utility/ConvertToLink";

const AddService = () => {
  const dispatch = useDispatch()
  // const {service} =  useSelector((state) => state.service)
  const [thumbnailPrev, setThumbnailPrev] = useState(null);
  const [thumbLoading, setThumbLoading] = useState(false)
  const thumbnailRef = React.useRef(null);
  const [service, setService] = useState({
    title: '',
    thumbnail: '',
    description: '',
    subServices: [],
    details: []
  });
  const [postService, { isLoading }] = usePostServiceMutation()

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setService({
      ...service,
      [name]: value
    }))
  };

  const handleSubServicesChange = (index, value) => {
    const updatedSubServices = [...service.subServices];
    updatedSubServices[index] = value;
    dispatch(setService({ ...service, subServices: updatedSubServices }));
  };

  const handleDetailsChange = (index, field, value) => {
    const updatedDetails = [...service.details];
    updatedDetails[index][field] = value;
    dispatch(setService({ ...service, details: updatedDetails }));
  };

  const addSubService = () => {
    dispatch(setService({ ...service, subServices: [...service.subServices, ''] }));
  };

  const addDetail = () => {
    dispatch(setService({ ...service, details: [...service.details, { detailsTitle: '', description: '', subitems: [] }] }));
  };

  const addDetailSubItem = (index) => {
    const updatedDetails = [...service.details];
    updatedDetails[index].subitems.push('');
    dispatch(setService({ ...service, details: updatedDetails }));
  };


  const handleThumbnailChange = async (e) => {
    const thumbFile = e.target.files
    setThumbLoading(true)
    if (thumbFile) {
      const urlObj = await uploadImagesToImgBB(thumbFile)
      console.log("🚀 ~ handleThumbnailChange ~ urlObj:", urlObj[0]?.url)
      setService({ ...service, thumbnail: urlObj[0] })
      encryptDataAndStore('thumb', urlObj[0])
      setThumbnailPrev(urlObj[0])
    }
    setThumbLoading(false)
  }

  // const handleThumbnailPrev = (thumb) => {
  //   setService({ ...service, thumbnail: thumb[0]?.url })
  //   encryptDataAndStore("thumb", thumb[0]?.url)
  //   dispatch(setThumbnailPrev(thumb[0]?.url))

  // }







  const handleSubmit = async (e) => {
    e.preventDefault();
    // Submit service data to the backend
    if (thumbnailPrev) {
      const link = service?.thumbnail?.url
      console.log("🚀 ~ handleSubmit ~ link:", link)
      const newService = { ...service, thumbnail: link }
      const result = await postService(newService)
      console.log("🚀 ~ handleSubmit ~ result:", result)
    }
  };



  useEffect(() => {
    const thumb = decryptDataFromStore('thumb')
    if (thumb) setThumbnailPrev(thumb)
  }, [])

  return (
    <form onSubmit={handleSubmit} className="bg-white myContainer rounded-lg shadow-md">

      <div className="xl:flex gap-1  ">
        <div className="w-full xl:w-[60%]  mt-5">
          {/* thumbnail */}
          {/* 
          <DropBoxUploadFileChooser extensions={[".jpg", ".jpeg", ".png", ".webp"]} setFiles={() => { }} callBackFunc={handleThumbnailPrev} btnText={<div className="bg-muted overflow-hidden relative mb-5 cursor-pointer font-bold  h-56 shadow-sm rounded-md flex items-center flex-col justify-center ">
            {thumbnailPrev && <LazyImage src={thumbnailPrev} className={' w-full h-full absolute z-50 top-0 left-0'} />}
            <ImCloudUpload className="text-primary" size={35} />
            <h2>Thumbnail</h2>
          </div>} /> */}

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
                <MdDelete onClick={() => { setThumbnailPrev(null), window.open(thumbnailPrev?.delete, '_blank'); encryptDataAndStore('thumb', '') }} className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 right-2" size={20} />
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


        </div>
        <div className=" mx-auto xl:p-4  w-full ">
          <div className="flex gap-2 w-full mb-5">
            <div className="w-full">
              <label className=" block text-gray-700 font-semibold">Title</label>
              <input
                type="text"
                name="title"
                value={service.title}
                onChange={handleChange}
                placeholder='Service Title...'
                title='Service Title...'
                className="input"
                required
              />
            </div>

            <div className="mb-4 w-full ">
              <label className=" block text-gray-700 font-semibold">Status</label>
              <select className="input outline-none pr-4  " required>
                <option>Publish</option>
                <option>Pending</option>

              </select>
            </div>
          </div>

          <div className="mb-4 w-full">
            <label className="block text-gray-700 font-semibold">Description</label>
            <textarea
              name="description"
              value={service.description}
              onChange={handleChange}
              placeholder='Description'
              title='Description'
              className="textarea w-full"
              rows={5}
              required
            />
          </div>
        </div>
      </div>








      <div className="mb-4">
        <fieldset className="space-y-4 border-2 pb-4  px-4 py-1 rounded text-primary">
          <legend className=" text-center px-4  border-2 rounded-full">Sub Services</legend>
          {/* <label className="block text-gray-700 font-semibold"></label> */}
          {service?.subServices?.map((subService, index) => (
            <input
              key={index}
              type="text"
              value={subService}
              onChange={(e) => handleSubServicesChange(index, e.target.value)}
              placeholder={"Sub Service - " + (index + 1)}
              title={"Sub Service - " + (index + 1)}
              className="input"
              required
            />
          ))}
          <button
            type="button"
            onClick={addSubService}
            className="my-2 iconButton "
          >
            <TbSubtask size={25} />  Add Sub Service
          </button>
        </fieldset>
      </div>

      <div className="mb-4">
        <fieldset className="space-y-4 border-2  px-4 pb-4 py-1 rounded text-primary">
          <legend className=" text-center px-4  border-2 rounded-full">Details</legend>
          {service.details.map((detail, index) => (
            <div key={index} className="mb-4 py-9">
              <DeviderText text={'Details - ' + (index + 1)} />
              <label className="block text-gray-700 font-semibold">Detail Title</label>
              <input
                type="text"
                value={detail.detailsTitle}
                onChange={(e) => handleDetailsChange(index, 'detailsTitle', e.target.value)}
                placeholder={"Detail Title - " + (index + 1)}
                title={"Detail Title - " + (index + 1)}
                className="input"
                required
              />
              <label className="block text-gray-700 font-semibold mt-2">Detail Description</label>
              <textarea
                value={detail.description}
                onChange={(e) => handleDetailsChange(index, 'description', e.target.value)}
                className="textarea"
                placeholder={"Detail Description - " + (index + 1)}
                title={"Detail Description - " + (index + 1)}
                required
              ></textarea>
              <label className="block text-gray-700 font-semibold mt-2">Sub Items</label>
              {detail.subitems.map((subItem, subIndex) => (
                <input
                  key={subIndex}
                  type="text"
                  value={subItem}
                  onChange={(e) => {
                    const updatedDetails = [...service.details];
                    updatedDetails[index].subitems[subIndex] = e.target.value;
                    setService({ ...service, details: updatedDetails });
                  }}
                  placeholder={"Sub Items - " + (subIndex + 1)}
                  title={"Sub Items - " + (subIndex + 1)}
                  className="input"
                  required
                />
              ))}
              <button
                type="button"
                onClick={() => addDetailSubItem(index)}
                className="iconButton mt-2 "
              >
                <AiOutlineSubnode size={25} /> Add Sub Item
              </button>
            </div>
          ))}
          <div className="w-full text-center">
            <button
              type="button"
              onClick={addDetail}
              className="iconButton mt-2 "
            >
              <MdOutlinePostAdd size={25} />
              Add Detail
            </button>
          </div>
        </fieldset>
      </div>

      <div className="text-center">

        <button
          type="submit"
          className="px-4 py-2 bg-primary text-lg font-bold min-w-[250px] text-white rounded-lg mb-10"
        >
          {isLoading ? <Loading /> : 'Submit'}
        </button>
      </div>
    </form>

  );
};

export default AddService;
