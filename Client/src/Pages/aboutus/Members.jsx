import { AiFillPlusCircle } from "react-icons/ai";
import React from 'react';
import members from '../../../public/members.json'
import PageTitle from '../../component/PageTitle/PageTitle';
import ModalViewer from "../../utility/Modal/Modal";
import logo from '../../assets/BMCLlogo.svg'
import Hr from "../../component/HR/Hr";
const Members = () => {
    const [showModal, setShowModal] = React.useState(false)
    const [member, setMember] = React.useState({})
    return (
        <div>
            <PageTitle subTitle={"OUR PROFESSIONALS"} title={"Meet Our Leadership"} />
            <p className='text-center max-w-[700px] mx-auto text-secondary-foreground'>We are driven to improve the lives of our clients, our employees, and our community through our commitment to leadership, excellence in craft, and attention to detail.</p>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 justify-center myContainer mt-10 pb-5 aos'>
                {
                    members?.map((member, idx) => idx === 0 ? "" : <div data-aos="fade-right" data-aos-delay="300" data-aos-duration="500" key={idx} className='shadow-md rounded-md group'>
                        <div className='w-full h-96 overflow-hidden relative'>

                            <img className=' w-full rounded-md ' src={member?.profilePicture} />
                            {/* <img className=' w-full absolute -bottom-96  group-hover:-bottom-60 duration-200 left-0 shadow-md invert-0' src={logo}/> */}
                            <div className=" absolute -bottom-96  group-hover:-bottom-52 shadow-md duration-200 left-0">

                                <div className="relative">
                                    <h1 className="text-[300px] font-bold text-primary z-50  relative">B</h1>
                                    <div className="absolute w-32 bg-thardary top-[140px] rounded-r-full left-0 z-0 h-28"></div>
                                </div>
                            </div>
                        </div>
                        <div className='p-3 py-8 relative'>
                            <button data-modal-target="default-modal" data-modal-show="default-modal" type="button">
                                <AiFillPlusCircle onClick={() => {
                                    setShowModal(true)
                                    setMember(member)
                                }} className={`cursor-pointer text-primary  duration-300 text-5xl absolute -top-6 p-1 bg-muted rounded-full right-5 ${member?.job === "CEO" ? "text-thardary hover:text-primary border-thardary hover:border-2" : "hover:text-thardary"}`} />
                            </button>
                            <h2>{member?.job}</h2>
                            <h2 className='text-3xl font-bold'>{member?.name}</h2>
                        </div>
                    </div>)
                }
            </div>
            <ModalViewer showModal={showModal} setShowModal={setShowModal}>
                <div className="flex gap-5 overflow-y-scroll lg:overflow-y-hidden flex-col-reverse lg:flex-row justify-center relative">
                    <div className="p-5 overflow-y-scroll w-full">
                        <h2 className="text-secondary-foreground">{member?.job}</h2>
                        <h2 className='text-3xl font-bold'>{member?.name}</h2>

                        <div className="px-4 py-2 bg-muted border-l-2 mt-4 border-primary">
                            <a href={`tel:${member?.contact?.phone}`}>{member?.contact?.phone }</a> 
                            <a className="block" href={`mailto:${member?.contact?.email}`}>{member?.contact?.email }</a>
                        </div>
<Hr/>

                       <div className="hidden md:block">
                       <h2 className='text-2xl font-bold'>Biography</h2>
                        <p className="text-secondary-foreground mt-2 text-justify" dangerouslySetInnerHTML={{ __html: member?.biography?.replace(/\n/g, "<br/>") }}></p>

                        <h2 className='text-2xl mt-5 font-bold'>Education</h2>
                        <ul className="text-secondary-foreground list-disc space-y-2 pl-6 mt-2">
                            {member?.education?.map((inst,idx)=>  <li key={idx}>{inst}</li>)}
                           
                        </ul>
                       </div>

                        
                    </div>
                    <div className="w-full flex items-center justify-center relative">
                        <div className=" rounded-md shadow-lg p-1 bg-fourth overflow-hidden  z-10 relative  ">
                        <img src={member?.profilePicture} className="rounded-md shadow-md w-fit h-80"/>
                        </div>
                        <div className="lg:min-h-full min-h-40  min-w-full lg:min-w-40 bg-muted ml-auto rounded-md absolute -bottom-4 lg:top-0 right-0 z-0"></div>
                    </div>
                </div>
            </ModalViewer>

        </div>
    );
};

export default Members;