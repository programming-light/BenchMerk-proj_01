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
const ModelViewer = lazy(() => import('@google/model-viewer'));

const SpecificProject = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetSingleProjectQuery(id);
  const [project, setProject] = React.useState(data?.data || {});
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
    }
  }, [data]);

  if (isLoading) return <Loading />;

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
      <GallerySlider
        outsideStyle="rounded-md cursor-grab border-2 overflow-hidden"
        images={project?.project_images}
      />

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
          <p className="mt-10 text-slate-600">{project?.client_challenge_des}</p>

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
          {project?.project_video ? (
            <iframe
              className="h-full w-full min-h-[300px] min-w-[480px] object-cover rounded-sm"
              src={
                project?.project_video?.length > 17
                  ? `${project?.project_video.includes("?") ? project?.project_video : `${project?.project_video}?autoplay=1&mute=1`}`
                  : ""
              }
              title={project?.project_name}
              allowFullScreen
            />
          ) : (
            <div className="flex justify-center items-center h-full">
              <Suspense fallback={<div>Loading Model...</div>}>
                {project?.model_path &&
                  <ModelViewer
                    src={project.model_path} // Ensure this is a valid URL
                    alt=" benchmark bconsbd -  3D model of the project"
                    auto-rotate
                    camera-controls
                    className="w-full h-full"
                    onLoad={() => setMsg(<p>Model Loaded Successfully!</p>)}
                  >
                    <button slot="load" onClick={() => setMsg(msg)}>
                      {msg}
                    </button>
                  </ModelViewer>
                }
              </Suspense>
            </div>
          )}
        </div>
      </div>
      {project?.contributors?.length > 0 && <><DeviderText text={"Contributors"} /> <Members contributors={project?.contributors} />  </>}

    </div>
  );
};

export default SpecificProject;
