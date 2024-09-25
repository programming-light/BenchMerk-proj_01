import { AiFillPieChart } from "react-icons/ai";
import { BsBuildingFillGear } from "react-icons/bs";
import { MdDesignServices } from "react-icons/md";
import { FaHandshake } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import { RiBuilding2Fill } from "react-icons/ri";
import { BsNintendoSwitch } from "react-icons/bs";
import { FaLayerGroup } from "react-icons/fa";
import React from 'react';
import PageTitle from '../../component/PageTitle/PageTitle';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
// import service from '../../../public/services.json'
import { Link } from "react-router-dom";
import LazyImage from "@/component/LazyLoader/LazyImage";
import { useGetAllServicesQuery } from "@/redux/features/service/serviceApi";
import Loading from "@/component/Loading/Loading";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
const Services = () => {
    const { data, isLoading } = useGetAllServicesQuery()
    const [service, setServices] = React.useState(data?.data?.filter(s => s?.status === 'publish') || [])


    const cmQuality = [
        {
            "title": "Quality",
            "description": "We use top-notch materials and cutting-edge building science to ensure the highest quality homes.",
            "icon": <FaLayerGroup />
        },
        {
            "title": "Integrity",
            "description": "Trust is key. We earn it every day through our actions at Benchmark.",
            "icon": <BsNintendoSwitch />
        },
        {
            "title": "Experience",
            "description": "From digital technologies to sustainable practices, we deliver diverse solutions.",
            "icon": <RiBuilding2Fill />
        }
    ]

    const processToWork = [
        {
            "step": "01",
            "title": "Meet and Consultation",
            "icon": <FaHandshake />,
            "description": "This is one of, if not the most important steps in any construction project. During the conception stage of your project. Aenean eu suscipit arcu."
        },
        {
            "step": "02",
            "title": "Planning and Design",
            "icon": <MdDesignServices />,
            "description": "Choosing a team to bring your project vision to reality is a big step that will have a major influence on the outcomes. Aenean eu suscipit arcu."
        },
        {
            "step": "03",
            "title": "Proceed with Construction",
            "icon": <BsBuildingFillGear />,
            "description": "The team will further develop and analyze the project’s budget, looking for ways to enhance the value of the building. Aenean eu suscipit arcu."
        },
        {
            "step": "04",
            "title": "Project Handover",
            "icon": <AiFillPieChart />,
            "description": "As the last of the fixtures are installed and the final coats of paint go on the walls, project closeout can begin. Aenean eu suscipit arcu."
        }
    ]



    React.useEffect(() => {
        scrollTo(0, 0)
    }, [])

    React.useEffect(() => {
        if (Array.isArray(data?.data)) {
            setServices(data?.data?.filter(s => s?.status === 'publish'))
        }
    }, [data, isLoading])

    if (isLoading) return <Loading />

    return (
        <div className="aos">
            <ParallaxImageBanner height={"h-[500px]"} bgImage={"https://i.ibb.co/v1X7Kft/services.jpg"} title={"Our Services"} ssTitle={"FULL PROJECT MANAGEMENT"} subTitle={"We are one of the most-esteemed buildings construction company. We have earned this respect through the quality and long-lasting structures that we have developed over the years."} />

            {/*  Variety Of Construction Services */}
            <div data-aos="fade-down" ata-aos-anchor-placement="top-center" className='text-center w-full p-2 max-w-[1200px] mx-auto'>
                <h1 className='text-2xl md:text-3xl lg:text-5xl  font-bold mb-5 tracking-wider'>We Provide A Variety Of Construction Services</h1>
                <p className='text-secondary-foreground leading-6'>Our partners and experienced staff are experts in the construction process and our focus on the needs of our clients separate us from the competition. Our team is backed by the full resources of our home office staff and a deep networking infrastructure. At  Benchmark we offer many services to accommodate all the needs of our clients making your project streamline.</p>
            </div>


            <div className="grid md:grid-cols-2 aos lg:grid-cols-3  gap-5 myContainer my-20 pb-5">

                {cmQuality?.map(({ title, description, icon }, idx) => <div key={idx} data-aos="fade-up" data-aos-delay={10 + idx} ata-aos-anchor-placement="top-center" className="p-5 w-full rounded-md shadow-lg text-center border-t-4 space-y-2 h-full hover:border-thardary group transition-all duration-200">
                    <div className="group-hover:text-thardary transition-all duration-300 text-5xl flex justify-center group-hover:animate-pulse">{icon}</div>
                    <h1 className="text-3xl font-semibold">{title}</h1>
                    <p>{description}</p>
                </div>)}
            </div>


            <PageTitle title={<>We Provide Excellent <br /> Service To Our Customers</>} subTitle={"WHAT WE OFFER"} />
            <div className="aos grid md:grid-cols-2 lg:grid-cols-3  gap-5 myContainer mb-32  pb-10">

                {service?.map(({ title, description, thumbnail, details, subServices, _id }) => <div key={_id} data-aos="zoom-out-left" className="px-5 pt-5 space-y-3 w-full rounded-md shadow-lg text-center border-t-4  h-full hover:border-thardary group transition-all duration-200">
                    <LazyImage src={ConvertToImgLink(thumbnail)} className="w-full h-52  rounded-md grayscale group-hover:grayscale-0 duration-1000 transition-all" />
                    <h1 className="text-xl font-semibold">{title}</h1>
                    <p>{description.slice(0, 90)}...</p>

                    <Link to={`/serviceDetails/${_id}`} className="text-lg font-semibold mt-10 w-full flex justify-center group items-center bg-primary hover:bg-transparent border-t-2 duration-300 transition-all border-x-2 border-primary hover:text-thardary px-3 py-1 rounded-t-full shadow-lg text-fourth gap-2">Related Projects <BsArrowRight className="-rotate-45 group-last:group-hover:rotate-0 duration-500 group-last:group-hover:animate-pulse" size={20} /></Link>
                </div>)}
            </div>


            {/* full project redirect banner */}

            <ParallaxImageBanner height={"h-[700px]  md:h-[500px]"} btnText={"See All Projects"} btnLink={"/projects"} overlyImg={"https://i.ibb.co/ZB7JYML/stock-building-white.png"} OverlyImgStyle={"rotate-0 opacity-20 hidden md:block"} bgImage={"https://i.ibb.co/KWLBDH4/projects.jpg"} subTitle={"Embark on a Journey Through Our Vast Array of Projects: From Groundbreaking Innovations to Successful Implementations, Our Portfolio Represents the Depth of Our Expertise and Creativity. Click Here to Explore and Uncover the Stories Behind Our Successes."} title={<t>Building the Future of <br />the Construction Industry, One <br /> Project at a Time.</t>} />



            {/* process to work section */}
            <PageTitle title={"Process For Us To Work"} subTitle={"FULL PROJECT MANAGEMENT"} />

            <p className="text-center w-full p-2 max-w-[900px] mx-auto">We celebrate the opportunity each project brings and leverage our 30+ years of experience to deliver customized construction solutions. Flexibility is essential in today’s world, and every project is unique.</p>

            <div className="grid aos md:grid-cols-2 gap-5 myContainer my-20 pb-5 ">

                {processToWork?.map(({ title, step, description, icon }) => <div key={title} data-aos="zoom-out-right" data-aos-duration="400" className="p-5 w-full relative rounded-md shadow-lg text-center border-t-4 space-y-2 h-full hover:border-thardary group transition-all duration-200">
                    <h1 className="text-3xl border-x-2 border-b-2  absolute group-hover:border-thardary font-bold top-0 left-5 rounded-b-2xl p-3 pt-6 text-primary group-hover:text-thardary">{step}</h1>
                    <div className="group-hover:text-thardary transition-all duration-300 text-5xl flex justify-center group-hover:animate-pulse">{icon}</div>
                    <h1 className="text-3xl font-semibold">{title}</h1>
                    <p>{description}</p>
                </div>)}
            </div>

        </div>
    );
};

export default Services;