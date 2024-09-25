import { MdSaveAs } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { TbSubtask } from "react-icons/tb";
import { MdOutlinePostAdd } from "react-icons/md";
import { MdLibraryAdd } from "react-icons/md";
import { AiOutlineSubnode } from "react-icons/ai";
import DeviderText from '@/component/Devider/DeviderText';
import React, { useEffect, useState } from 'react';
import DropBoxUploadFileChooser from "@/component/DropBBox/DropBoxChooser";
import { ImCloudUpload } from "react-icons/im";
import { decryptDataFromStore, encryptDataAndStore } from "@/utility/encryptAnDycript";
import { useGetSingleServiceQuery, usePostServiceMutation, useUpdateServiceMutation } from "@/redux/features/service/serviceApi";
import Loading from "@/component/Loading/Loading";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { uploadImagesToImgBB } from "@/utility/ImgBBUploader";
import { RxUpdate } from "react-icons/rx";
import Uploading from "@/component/Uploading/Uploading";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import { toast } from "@/components/ui/use-toast";
import { useParams } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { useDispatch } from "react-redux";

const AddService = () => {
  const [thumbnailPrev, setThumbnailPrev] = useState(null);
  const [thumbLoading, setThumbLoading] = useState(false);
  const thumbnailRef = React.useRef(null);
  const dispatch = useDispatch()
  const { id } = useParams()
  const { data, isLoading: dataLoading } = useGetSingleServiceQuery(id, { skip: !id })
  const [service, setService] = useState({
    title: '',
    thumbnail: '',
    description: '',
    subServices: [],
    details: []
  });

  const [postService, { isLoading, error }] = usePostServiceMutation();
  const [updateService, { isLoading: uIsLoading }] = useUpdateServiceMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setService((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubServicesChange = (index, value) => {
    const updatedSubServices = [...service.subServices];
    updatedSubServices[index] = value;
    setService({ ...service, subServices: updatedSubServices });
  };

  const handleDetailsChange = (index, field, value) => {
    const updatedDetails = [...service.details];
    updatedDetails[index][field] = value;
    setService({ ...service, details: updatedDetails });
  };

  const addSubService = () => {
    setService((prev) => ({
      ...prev,
      subServices: [...prev.subServices, ''],
    }));
  };

  const addDetail = () => {
    setService((prev) => ({
      ...prev,
      details: [...prev.details, { detailsTitle: '', description: '', subitems: [] }],
    }));
  };

  const addDetailSubItem = (index) => {
    const updatedDetails = [...service.details];
    updatedDetails[index].subitems.push('');
    setService({ ...service, details: updatedDetails });
  };

  const handleThumbnailChange = async (e) => {
    const thumbFile = e.target.files;
    setThumbLoading(true);
    if (thumbFile) {
      const urlObj = await uploadImagesToImgBB(thumbFile);
      setService((prev) => ({
        ...prev,
        thumbnail: urlObj[0]?.url,
      }));
      encryptDataAndStore('thumb', urlObj[0]);
      setThumbnailPrev(urlObj[0]);
    }
    setThumbLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let result;
    if (id) {
      const data = { id, body: service }
      result = await updateService(data).unwrap()
    } else {
      if (thumbnailPrev) {
        result = await postService(service).unwrap()
        // Clear form fields and thumbnail preview
        setService({
          title: '',
          thumbnail: '',
          description: '',
          subServices: [],
          details: []
        });

        // Encrypt the thumbnail storage to reset
        const thumb = encryptDataAndStore('thumb', '');
        if (thumb) setThumbnailPrev(null);
      }
    }

    if (result) {

      toast({
        title: result?.message,
        variant: result?.success ? '' : 'destructive',
      });

    }
  };

  useEffect(() => {
    if (error?.data?.error?.message) {
      toast({
        title: error?.data?.error?.message,
        variant: 'destructive',
      });
    }
  }, [error]);
  useEffect(() => {
    const thumb = decryptDataFromStore('thumb');
    setThumbnailPrev(thumb);
    if (thumb) {
      setService((prev) => ({
        ...prev,
        thumbnail: thumb?.url,
      }));
    }
  }, []);

  useEffect(() => {
    if (id && data?.success) {
      setService(data?.data)
      setThumbnailPrev(data?.data?.thumbnail)
    }
  }, [id, data]);

  if (dataLoading) return <Loading />;


  return (
    <form onSubmit={handleSubmit} className="bg-white myContainer rounded-lg shadow-md mt-4">
      {id && <div className="flex  justify-between gap-2 w-full">
        <h1 className="text-center  text-lg text-primary font-bold underline">Update {data?.data?.title}</h1>
        <button type="button" onClick={() => {
          history.back();
          localStorage.removeItem("thumb");
          dispatch(setThumbnailPrev(''))
        }} className="iconButton btn-primary ml-auto"><BiArrowBack /> Back</button>
      </div>}
      <div className="xl:flex gap-1">
        {/* Thumbnail Section */}
        <div className="w-full xl:w-[60%] mt-5">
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
                  onLoad={() => setThumbLoading(false)}
                  onError={() => setThumbLoading(false)}
                  style={{ opacity: thumbLoading ? 0 : 1 }}
                  className={'w-full h-full absolute z-20 top-0 left-0'}
                />
                <RxUpdate className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 left-2" size={20} />
                {!id && <MdDelete onClick={() => { dispatch(setThumbnailPrev('')); thumbnailPrev?.delete && window.open(thumbnailPrev?.delete, '_blank'); encryptDataAndStore('thumb', '') }} className="text-thardary z-50 absolute bg-white rounded-full p-1 top-2 right-2" size={20} />}
              </>
            )}
            {thumbLoading ? (
              <Uploading isText={true} />
            ) : (
              <>
                <ImCloudUpload className="text-primary" size={35} />
                <h2>Thumbnail</h2>
              </>
            )}
          </div>
          <input
            ref={thumbnailRef}
            type="file"
            style={{ display: 'none' }}
            accept="image/*"
            onChange={handleThumbnailChange}
          />
        </div>

        {/* Title and Status Section */}
        <div className="mx-auto xl:p-4 w-full">
          <div className="flex gap-2 w-full mb-5">
            <div className="w-full">
              <label className="block text-gray-700 font-semibold">Title</label>
              <input
                type="text"
                name="title"
                value={service.title}
                onChange={handleChange}
                placeholder="Service Title..."
                title="Service Title..."
                className="input"
                required
              />
            </div>
            <div className="mb-4 w-full">
              <label className="block text-gray-700 font-semibold">Status</label>
              <select className="input outline-none pr-4" required>
                <option>Publish</option>
                <option>Pending</option>
              </select>
            </div>
          </div>
          {/* Description */}
          <div className="mb-4 w-full">
            <label className="block text-gray-700 font-semibold">Description</label>
            <textarea
              name="description"
              value={service.description}
              onChange={handleChange}
              placeholder="Description"
              title="Description"
              className="textarea w-full"
              rows={5}
              required
            />
          </div>
        </div>
      </div>

      {/* SubServices Section */}
      <div className="mb-4">
        <fieldset className="space-y-4 border-2 pb-4 px-4 py-1 rounded text-primary">
          <legend className="text-center px-4 border-2 rounded-full">Sub Services</legend>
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
            className="my-2 iconButton"
          >
            <TbSubtask size={25} /> Add Sub Service
          </button>
        </fieldset>
      </div>

      {/* Details Section */}
      <div className="mb-4">
        <fieldset className="space-y-4 border-2 px-4 pb-4 py-1 rounded text-primary">
          <legend className="text-center px-4 border-2 rounded-full">Details</legend>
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
              <label className="block text-gray-700 font-semibold mt-2">Description</label>
              <textarea
                value={detail.description}
                onChange={(e) => handleDetailsChange(index, 'description', e.target.value)}
                placeholder="Description"
                title="Description"
                className="textarea w-full"
                rows={3}
                required
              />
              <fieldset className="my-2 space-y-2">
                <legend className="text-center font-semibold">Sub Items</legend>
                {detail.subitems.map((subitem, subindex) => (
                  <input
                    key={subindex}
                    type="text"
                    value={subitem}
                    onChange={(e) => {
                      const updatedSubitems = [...detail.subitems];
                      updatedSubitems[subindex] = e.target.value;
                      handleDetailsChange(index, 'subitems', updatedSubitems);
                    }}
                    placeholder={"Sub Item - " + (subindex + 1)}
                    className="input"
                    required
                  />
                ))}
                <button
                  type="button"
                  onClick={() => addDetailSubItem(index)}
                  className="iconButton"
                >
                  <MdOutlinePostAdd size={22} /> Add Sub Item
                </button>
              </fieldset>
            </div>
          ))}
          <button
            type="button"
            onClick={addDetail}
            className="iconButton"
          >
            <MdLibraryAdd size={25} /> Add Detail
          </button>
        </fieldset>
      </div>

      {/* Submit Button */}
      <div className="text-center mb-5 pb-5">
        <button
          type="submit"
          className="iconButton bg-primary  ml-auto  text-fourth mb-3 shadow-md"
          disabled={isLoading || uIsLoading}
        >
          {(isLoading || uIsLoading) ? <Loading /> : id ? <MdSaveAs /> : <AiOutlineSubnode size={25} />} {id ? 'Update' : 'Submit'}
        </button>
      </div>
    </form>
  );
};

export default AddService;
