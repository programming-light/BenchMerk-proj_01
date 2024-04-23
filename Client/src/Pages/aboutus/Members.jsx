import { AiFillPlusCircle } from "react-icons/ai"; 
import React from 'react';
import members from '../../../public/members.json'
import PageTitle from '../../component/PageTitle/PageTitle';
const Members = () => {
    return (
        <div>
            <PageTitle subTitle={"OUR PROFESSIONALS"} title={"Meet Our Leadership"}/>
<p className='text-center max-w-[700px] mx-auto text-secondary-foreground'>We are driven to improve the lives of our clients, our employees, and our community through our commitment to leadership, excellence in craft, and attention to detail.</p>

<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 justify-center myContainer mt-10'>
    {
        members?.map((member,idx)=>idx === 0 ? "" : <div key={idx} className='shadow-md rounded-md'>
        <div className='w-full h-96 overflow-hidden relative'>

       <img className=' w-full rounded-md ' src={member?.profilePicture}/>
        </div>
       <div className='p-3 py-8 relative'>
       <AiFillPlusCircle  className={`cursor-pointer text-primary  duration-300 text-5xl absolute -top-6 p-1 bg-muted rounded-full right-5 ${member?.job === "CEO" ? "text-thardary hover:text-primary border-thardary hover:border-2" : "hover:text-thardary"}`}/>
       <h2>{member?.job}</h2>
        <h2 className='text-3xl font-bold'>{member?.name}</h2>
       </div>
    </div>)
    }
</div>
        </div>
    );
};

export default Members;