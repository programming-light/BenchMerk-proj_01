import React from 'react';
import { Link, useParams } from 'react-router-dom';
import service from '../../../public/services.json'
import projects from '../../../public/projects.json'
import ParallaxImageBanner from '../../component/ParallaxImageBanner/ParallaxImageBanner';
import PageTitle from '../../component/PageTitle/PageTitle';
import Works from '../Home/Works';
import Hr from '../../component/HR/Hr';
import { useGetSingleServiceQuery } from '@/redux/features/service/serviceApi';
import Loading from '@/component/Loading/Loading';
import { useGetAllRelatedProjectsQuery } from '@/redux/features/addProject/addProjectApi';
import { ConvertToImgLink } from '@/utility/ConvertToLink';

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
      {/* <div className='w-full h-[400px] overflow-hidden'> */}
      <ParallaxImageBanner bgImage={ConvertToImgLink(serviceData?.thumbnail)} title={serviceData?.title} overlyImg={"as.jpg"} OverlyImgStyle={"bg-green-800/70  inset-0 rotate-0 "} height={"h-[450px]  shadow-lg hover:scale-105 transition-transform duration-500"} />
      {/* <img
      src={serviceData?.img}
      alt={serviceData?.title}
      className=" mb-8 rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
  /> */}
      <h1 className="text-4xl font-bold mt-20 m text-center hover:text-primary transition-colors duration-300">
        {serviceData?.title}
      </h1>
      {/* </div> */}
      <p className="text-lg my-8 myContainer">{serviceData?.description}</p>
      <div className='myContainer mb-52'>
        {serviceData?.subServices?.length > 0 && <h2 className="text-2xl font-bold mb-4 text-secondary">Services Offered</h2>}
        <ul className="list-disc pl-6 mb-8">
          {serviceData?.subServices?.map((subService, index) => (
            <li key={index} className="hover:text-primary transition-colors duration-300">{subService}</li>
          ))}
        </ul>

        {serviceData?.details?.length > 0 && <h2 className="text-2xl font-bold mb-4 text-secondary">Details</h2>}
        {serviceData?.details?.map((detail, index) => (
          <div key={index} className="mb-8">
            <h3 className="text-xl font-bold mb-4 text-primary hover:text-thardary transition-colors duration-300">{detail?.detailsTitle}</h3>
            <p className="mb-4">{detail?.description}</p>
            <ul className="list-disc pl-6">
              {detail?.subitems?.map((subitem, subIndex) => (
                <li key={subIndex} className="hover:text-primary transition-colors duration-300">{subitem}</li>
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