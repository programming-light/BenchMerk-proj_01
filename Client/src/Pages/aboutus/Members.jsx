import { AiFillPlusCircle } from "react-icons/ai";
import React from 'react';
import PageTitle from '../../component/PageTitle/PageTitle';
import ModalViewer from "../../utility/Modal/Modal";
import Hr from "../../component/HR/Hr";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { useGetAllUsersQuery } from "@/redux/features/auth/authApi";
import Loading from "@/component/Loading/Loading";
import { FaUserTie } from "react-icons/fa";
const Members = ({ contributors }) => {
    console.log("🚀 ~ Members ~ contributors:", contributors)
    const [showModal, setShowModal] = React.useState(false)
    const { data, isLoading } = useGetAllUsersQuery('', { skip: Array.isArray(contributors) })
    console.log("🚀 ~ Members ~ data:", data)
    const [allMembers, setAllMembers] = React.useState(Array.isArray(contributors) ? contributors : data?.data?.filter(u => u?.job && u?.status === 'active') || [])
    console.log("🚀 ~ Members ~ allMembers:", allMembers)
    const [member, setMember] = React.useState({})

    React.useEffect(() => {
        setAllMembers(Array.isArray(contributors) ? contributors : data?.data?.filter(u => u?.job && u?.status === 'active'))
    }, [data])

    if (isLoading) return <div className="z-[999999] relative min-h-[400px] "><Loading /></div>
    return (
        allMembers && <div>
            <PageTitle subTitle={"OUR PROFESSIONALS"} title={"Meet Our Leadership"} />
            <p className='text-center max-w-[700px] mx-auto text-secondary-foreground'>We are driven to improve the lives of our clients, our employees, and our community through our commitment to leadership, excellence in craft, and attention to detail.</p>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 justify-center myContainer mt-10 pb-5 aos'>

                {allMembers?.map((member, idx) => !Array.isArray(contributors) && idx === 0 ? "" : <div data-aos="fade-right" data-aos-delay="300" data-aos-duration="500" key={idx} className='shadow-md rounded-md group'>
                    <div className='w-full h-96 overflow-hidden relative'>

                        <div className="flex items-end justify-center w-full h-full bg-gray-200 ">
                            {member?.avatar ? (
                                <LazyImage
                                    src={member.avatar}
                                    alt="benchmark bconsbd - User Profile"
                                    className="w-full h-full  object-cover"
                                />
                            ) : <FaUserTie size={300} className="text-slate-100 relative -bottom-10" />
                            }
                        </div>

                        {/* <LazyImage className=' w-full rounded-md h-full ' src={member?.avatar || `https://ui-avatars.com/api/?name=Profile&background=random`} /> */}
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
            <ModalViewer showModal={showModal} fullScreenMobile={true} setShowModal={setShowModal}>
                <div className="flex gap-5 flex-col-reverse lg:flex-row justify-center relative">
                    <div className="p-5  w-full compScroll overflow-auto max-h-[450px]">
                        <h2 className="text-secondary-foreground">{member?.job}</h2>
                        <h2 className='text-3xl font-bold'>{member?.name}</h2>

                        {(member?.isShowPhone || member?.isShowEmail) && <div className="px-4 py-2 bg-muted border-l-2 mt-4 border-primary">
                            {member?.isShowPhone && <a href={`tel:${member?.contact?.phone}`}>{member?.phone}</a>}
                            {member?.isShowEmail && <a className="block" href={`mailto:${member?.contact?.email}`}>{member?.email}</a>}
                        </div>}
                        <Hr />

                        <div>
                            {
                                member?.biography && <>
                                    <h2 className='text-2xl font-bold'>Biography</h2>
                                    <p className="text-secondary-foreground mt-2 text-justify" dangerouslySetInnerHTML={{ __html: member?.biography?.replace(/\n/g, "<br/>") }}></p>
                                </>
                            }

                            {member?.education?.length > 0 && <><h2 className='text-2xl mt-5 font-bold'>Education</h2>
                                <ul className="text-secondary-foreground list-disc space-y-2 pl-6 mt-2">
                                    {member?.education?.map((inst, idx) => <li key={idx}>{inst}</li>)}
                                </ul></>}
                        </div>
                    </div>
                    <div className="w-full flex items-center justify-center relative min-h-[400px]">
                        <div className=" rounded-md shadow-lg p-1 bg-fourth overflow-hidden  z-10 relative  ">
                            <div className="flex items-center justify-center w-full h-full bg-gray-200 overflow-hidden">
                                {member?.avatar ? (
                                    <LazyImage
                                        src={member.avatar}
                                        alt="benchmark bconsbd - User Profile"
                                        className="w-full h-full  object-cover"
                                    />
                                ) : <FaUserTie size={250} className="text-slate-100 px-5 relative -bottom-5 pt-5" />
                                }
                            </div>
                            {/* <LazyImage src={member?.avatar} className="rounded-md shadow-md w-fit h-80" /> */}
                        </div>
                        <div className="lg:min-h-full min-h-40  min-w-full lg:min-w-40 bg-muted ml-auto rounded-md absolute -bottom-4 lg:top-0 right-0 z-0"></div>
                    </div>
                </div>
            </ModalViewer>

        </div>
    );
};

export default Members;