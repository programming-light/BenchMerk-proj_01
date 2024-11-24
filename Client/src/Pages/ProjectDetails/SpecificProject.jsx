import { FaFeatherAlt } from "react-icons/fa";
import { BsArrowDownShort } from "react-icons/bs";
import React, { Suspense, lazy } from "react";
import { useParams } from "react-router-dom";
import GallerySlider from "./GallerySlider";
import { scrollToElement } from "../../utility/scrollToElement";
import { useGetSingleProjectQuery } from "@/redux/features/addProject/addProjectApi";
import { ConvertToImgLink } from "@/utility/ConvertToLink";
import Loading from "@/component/Loading/Loading";
import LazyImage from "@/component/LazyLoader/LazyImage";
import DeviderText from "@/component/Devider/DeviderText";
import Members from "../aboutus/Members";

// Lazy load model-viewer
import "@google/model-viewer/dist/model-viewer";

const SpecificProject = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetSingleProjectQuery(id);
  const [project, setProject] = React.useState(data?.data || {});
  const [modelLoading, setIsLoading] = React.useState(true);
  const [msg, setMsg] = React.useState(
    <>
      <h1 className="text-2xl text-primary font-bold mb-6">3D Model Viewer</h1>
      <p>Powered By</p>
      <h2 className="text-thardary font-semibold">Programming Light</h2>
    </>
  );

  React.useEffect(() => {
    scrollTo(0, 0);
    const timer = setTimeout(() => {
      setMsg(<p>Wait for Model Loading...</p>);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (data?.success) {
      setProject(data?.data);
      console.log("data?.data", data?.data)
    }
  }, [data]);

  if (isLoading) return <Loading />;
  console.log("project", project?.three_d_image?.url)
  return (
    <div>
      <div className="flex md:flex-row flex-col-reverse max-h-[550px] ">
        <div className="w-full flex items-center md:w-1/2 bg-[url('https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/ptt1-1.webp')] bg-left-top bg-primary px-5 py-8">
          <div className="bg-secondary/35  aos px-3 md:px-5 py-10 w-full rounded-md">
            <p data-aos="fade-right" className="tracking-[2px] text-muted">
              LEARN MORE WORK WE HAS DONE
            </p>
            <h3
              data-aos="fade-right"
              className="text-4xl leading-[60px] font-bold text-muted"
            >
              {project?.project_name}
            </h3>
            <p data-aos="fade-right" className="text-muted leading-9 text-lg mb-8">
              {project?.short_description}
            </p>
            <button
              data-aos="fade-right"
              onClick={() => scrollToElement("project_details")}
              className="btn-primary iconButton"
            >
              Learn More <BsArrowDownShort className="animate-pulse" size={30} />
            </button>
          </div>
        </div>
        <div className="w-full relative overflow-hidden md:w-1/2">
          <LazyImage
            src={ConvertToImgLink(project?.thumbnail)}
            alt="benchmark bconsbd - thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="inset-0 z-10 absolute top-0 left-0 bg-secondary/30 h-full w-full"></div>
        </div>
      </div>
      <br id="project_details" />
      <br />
      <div className="myContainer aos my-16 mx-auto">
        <h2
          data-aos="fade-up"
          data-aos-delay="300"
          className="text-center py-10 text-5xl text-[#121315] font-semibold"
        >
          {project?.project_name}
        </h2>
        <div className="grid md:grid-cols-4 bg-fourth z-10 relative grid-cols-2 aos justify-center gap-5">
          <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Client</p>
            <p className="text-xl font-[500]">{project?.client?.name}</p>
          </div>
          <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Region</p>
            <p className="text-xl font-[500]">{project?.about_project?.region}</p>
          </div>
          <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">City</p>
            <p className="text-xl font-[500]">{project?.about_project?.city}</p>
          </div>
          <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Budget</p>
            <p className="text-xl font-[500]">{project?.about_project?.budget}</p>
          </div>
          <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Year Completed</p>
            <p className="text-xl font-[500]">{project?.about_project?.year_completed}</p>
          </div>
          <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Size</p>
            <p className="text-xl font-[500]">{project?.about_project?.size}</p>
          </div>
          <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Sector</p>
            <p className="text-xl font-[500]">{project?.sector}</p>
          </div>
          <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
            <p className="mt-8 mb-3 font-light text-[#666666]">Sub-Sector</p>
            <p className="text-xl font-[500] ">{project?.sub_sector}</p>
          </div>
        </div>
      </div>
      {
        (project?.project_images?.length > 0 && project?.project_images?.filter(image => image !== null)) &&
        <GallerySlider
          outsideStyle="rounded-md cursor-grab border-2 overflow-hidden"
          images={project?.project_images?.filter(image => image !== null)}
        />
      }

      <div className="mx-auto myContainer" data-aos="fade-down">
        <h3 className="my-8 text-4xl text-[#121315] font-bold">About Project</h3>
        <p className="text-slate-600 text-justify mb-8">
          {project?.about_project?.description}
        </p>

        <hr />
      </div>
      <div className="flex aos md:flex-row flex-col myContainer py-10 gap-5">
        <div data-aos="fade-right" className="md:w-3/5 w-full">
          <h3 className="text-4xl text-[#121315] font-semibold">Our Client’s Challenge</h3>
          {project?.client_challenge_des?.length > 20 && <p className="mt-10 text-slate-600">{project?.client_challenge_des}</p>}

          <ul className="my-10">
            {project?.about_project?.amenities?.map((text) => (
              <li className="mb-2 flex gap-1 items-center" key={text}>
                {/* <span className="inline-block w-2 h-2 bg-primary rounded-t-full rounded-s-full -rotate-45" /> */}
                <FaFeatherAlt className=" text-primary " />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div data-aos="fade-left" className="md:w-2/5 h-full w-full">
          {project?.project_video && (
            <iframe
              className="h-full w-full min-h-[300px] min-w-[480px] object-cover rounded-sm"
              src={
                project?.project_video?.length > 3
                  ? `https://www.youtube.com/embed/${project?.project_video.includes("?")
                    ? project?.project_video
                    : `${project?.project_video}?autoplay=1&mute=1&rel=0&modestbranding=1`
                  }`
                  : ""
              }
              title={project?.project_name}
              allowFullScreen
            />

          )}


        </div>

      </div>


      {/* 3d model */}
      {
        project?.three_d_image?.url && <>
          <div className='relative  myContainerNP w-full border-2 rounded-md  bg-gray-200 h-[600px] mb-32'>
            <DeviderText text={'3D MODEL VIEWER'} outSideBorder={'absolute  w-full z-50'} />
            <div className="overflow-hidden w-full h-full  ">
              {modelLoading && (
                <div className="absolute inset-0 flex-col flex items-center justify-center">
                  <div className="loader border-t-4 border-b-4 border-gray-900 h-12 w-12 rounded-full animate-spin">    </div>
                  {msg}
                </div>
              )}
              <div className="absolute space-x-1 bottom-2 left-2">

                <button className="btn-primary">left click + move cursor</button>
                <button className="btn-primary">Right click + move cursor</button>
                <button className="btn-primary">Roll the mouse wheel</button>
              </div>


              <model-viewer
                style={{
                  height: '100%',
                  width: '100%',

                  display: 'block',
                }}
                alt="Your Model"
                src={ConvertToImgLink(project?.three_d_image?.url)}
                shadow-intensity="1"
                auto-rotate
                camera-controls
                touch-action="pan-y"
                exposure="1"
                loading="eager"
                tone-mapping="neutral"
                skybox-height="2m"
              /></div>
          </div>

        </>
      }
      {project?.contributors?.length > 0 && <><DeviderText text={"Contributors"} /> <Members contributors={project?.contributors} />  </>}

    </div >
  );
};

export default SpecificProject;
