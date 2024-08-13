import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { openModal } from '@/redux/features/tabsAndModal/modalSlice';
import CustomModal from '@/component/modal/CustomModal';
import { RiMagicLine, RiMagicFill, RiSlideshowFill, RiSlideshowLine } from "react-icons/ri";
import { MdDeleteForever } from "react-icons/md";
import { RxUpdate } from "react-icons/rx";
import { TbListDetails } from "react-icons/tb";
import { useDeleteServiceMutation, useGetAllServicesQuery, useUpdateServiceMutation } from '@/redux/features/service/serviceApi';
import { useDispatch } from 'react-redux';
import SearchBar from '@/component/searchBar/searchBar';
import Loading from '@/component/Loading/Loading';

// Assuming status options are predefined
const statusOptions = ['Publish', 'Pending'];

const EditService = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, data } = useGetAllServicesQuery();
  console.log("🚀 ~ EditService ~ data:", data)
  const [deleteService] = useDeleteServiceMutation();
  const [updateService] = useUpdateServiceMutation();

  const [services, setServices] = useState(data?.data || []);
  console.log("🚀 ~ EditService ~ services:", services)

  const handleDeleteService = async (id) => {
    try {
      await deleteService(id).unwrap();
      toast({ title: "Service Deleted Successfully" });
    } catch (error) {
      toast({ title: "Failed to Delete Service", description: error.message });
    }
  };

  const handleUpdateService = async (id, updates) => {
    try {
      await updateService({ id, updatedService: updates }).unwrap();
      toast({ title: "Service Updated Successfully" });
    } catch (error) {
      toast({ title: "Failed to Update Service", description: error.message });
    }
  };

  const handleDetailsButton = (id) => {
    dispatch(openModal('ServiceDetailsModal'));
  };
  React.useEffect(() => {
    if (services?.length < 1) {
      console.log("object", data?.data)
      setServices(data?.data)
    }
  }, [data])



  if (isLoading) {
    return <Loading />
  }

  return (
    <>
      <CustomModal id='ServiceDetailsModal' content={<p>Details Modal Coming Soon</p>} />
      <SearchBar
        data={data?.data || []}
        setData={setServices}
        searchTypes={['title']}
        placeholder="Service Name"
      />
      <div className='grid grid-cols-5 w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
        <div className='flex gap-2 ml-10 col-span-2'>
          <h2>Service Name</h2>
        </div>
        <p>Status</p>
        <div className='flex col-span-2 justify-center'>
          <p>Action</p>
        </div>
      </div>
      {services?.map(({ title, img, description, _id, status }) => (
        <div className='grid grid-cols-5 w-full font-medium text-base items-center justify-between p-3 bg-muted mt-2 rounded-lg' key={_id}>
          <div className='flex gap-2 items-center col-span-2'>
            <img src={img} className='h-10 w-10 rounded-full border-primary border-2 shadow-md' alt={title} />
            <h2 className='font-medium text-base'>{title}</h2>
          </div>
          <select defaultValue={status} className='outline-none' onChange={(e) => handleUpdateService(_id, { status: e.target.value })}>
            {statusOptions.map((statusOption) => (
              <option key={statusOption} value={statusOption}>{statusOption}</option>
            ))}
          </select>
          <div className='flex gap-5 col-span-2 items-center justify-evenly w-full text-right mr-auto'>
            <button onClick={() => handleDetailsButton(_id)} className="text-2xl" title="Details"><TbListDetails /></button>
            <button onClick={() => navigate("update/" + _id)} className="text-2xl" title="Update"><RxUpdate /></button>
            <button onClick={() => handleDeleteService(_id)} className="text-2xl text-red-600" title="Delete"><MdDeleteForever /></button>
          </div>
        </div>
      ))}
    </>
  );
};

export default EditService;
