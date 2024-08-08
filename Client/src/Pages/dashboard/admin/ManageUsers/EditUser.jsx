import React from 'react';

const EditUser = () => {
    return (
        <div>
            <div className='grid grid-cols-5 w-full font-medium text-base items-center p-3 bg-primary mt-2 rounded-lg text-white'>
                <div className='flex gap-2 ml-10 col-span-2'>
                    <h2>Service Name</h2>
                </div>
                <p>Status</p>
                <div className='flex col-span-2 justify-center'>
                    <p>Action</p>
                </div>
            </div>

            {/* {services?.map(({ title, img, description, _id, status }) => (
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
       */}
        </div>
    );
};

export default EditUser;