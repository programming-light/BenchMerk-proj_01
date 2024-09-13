import { BiHorizontalRight } from "react-icons/bi";
import { FaRegHandPointRight } from "react-icons/fa";
import React from 'react';
import { useParams } from 'react-router-dom';
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
import PageTitle from '../../component/PageTitle/PageTitle';
import Works from '../Home/Works';
import Hr from '../../component/HR/Hr';
import { useGetSingleServiceQuery } from '@/redux/features/service/serviceApi';
import Loading from '@/component/Loading/Loading';
import { useGetAllRelatedProjectsQuery } from '@/redux/features/addProject/addProjectApi';
import DeviderText from '@/component/Devider/DeviderText';

const ServiceDetail = () => {
  const { id } = useParams()
  const { data, isLoading } = useGetSingleServiceQuery(id, { skip: !id })
  const { data: relatedData, relatedIsLoading } = useGetAllRelatedProjectsQuery(id, { skip: !id })

  const [serviceData, setServiceData] = React.useState(data?.data || {})
  const [relatedProjects, setRelatedProjects] = React.useState(relatedData?.data || [])
  console.log("🚀 ~ ServiceDetail ~ relatedData:", relatedData)
  console.log("🚀 ~serviceData:", serviceData)
  // const serviceData = service.find(service => service._id === id)
  // const relatedProjects = projects.filter(projects => projects?.service?.service_id === id) || []



  React.useEffect(() => {
    window.scrollTo(0, 0);
    if (data?.data?._id) setServiceData(data.data)
    if (Array.isArray(relatedData?.data)) setRelatedProjects(relatedData?.data)

  }, [data, relatedData])

  if (isLoading) return <Loading />
  return (
    <div className="bg-white text-black py-8 rounded-lg shadow-md ">

      <ParallaxImageBanner bgImage={serviceData?.thumbnail} subTitle={serviceData?.description} title={serviceData?.title} overlyImg={"as.jpg"} OverlyImgStyle={"bg-green-900/90 inset-0 rotate-0 "} height={"h-[450px]  shadow-lg hover:scale-105 transition-transform duration-500"} />


      <div className='myContainer mb-52 mt-5'>

        <div className='bg-muted rounded-md p-4 border-2 mt-10 '>
          {serviceData?.subServices?.length > 0 && <DeviderText outSideBorder={"relative -top-4 border-none"} textStyle={"-top-5"} text={<h2 className="text-base font-bold ">Services Offered</h2>} />}
          <ul className=" pl-6  text-base">
            {serviceData?.subServices?.map((subService, index) => (
              <li key={index} className="hover:text-primary transition-colors duration-300 flex gap-2 items-center group"> <FaRegHandPointRight className="text-primary group-hover:text-thardary text-lg font-bold" />  {subService}</li>
            ))}
          </ul>
        </div>

        {serviceData?.details?.length > 0 && <DeviderText outSideBorder={'mt-20'} text={<h2 className="text-base font-bold ">Details</h2>} />}
        {serviceData?.details?.map((detail, index) => (
          <div key={index} className="mb-4 bg-muted p-3 rounded-md shadow-md text-base group">
            <h3 className="text-xl font-bold mb-4 text-primary  group-hover:text-thardary transition-colors duration-300">{detail?.detailsTitle}</h3>
            <p className="mb-4 text-secondary-foreground">{detail?.description}</p>
            <ul className="list-inside pl-6">
              {detail?.subitems?.map((subitem, subIndex) => (
                <li key={subIndex} className="hover:text-primary transition-colors duration-300 flex gap-1 items-center group"><BiHorizontalRight className="text-lg font-bold text-primary group-hover:text-thardary" /> {subitem}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <PageTitle title={"Associated Endeavors: Expanding Horizons"} subTitle={"Related Projects"} />
      <div className='myContainer'>
        <Hr />
        <Works relatedProjects={relatedProjects} title={Array.isArray(relatedData) && "Related Projects"} />
        <Hr />
      </div>

    </div>
  );
};

export default ServiceDetail;