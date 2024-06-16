import React from 'react'
import { useParams } from 'react-router-dom'
import projects from "../../../public/projects.json"
import GallerySlider from './GallerySlider'
import { scrollToElement } from '../../utility/scrollToElement'
const SpecificProject = () => {
  const { id } = useParams()
  const project = projects.filter(project => project?._id == id)

  React.useEffect(() => {
    scrollTo(0, 0)
  })
  return (
    <div>
      <>
        <>
          {project && project.map((item, index) =>
            <div key={index} className="">
              <div className="flex md:flex-row flex-col-reverse max-h-[550px]">
                <div className="w-full flex items-center  md:w-1/2 bg-[url('https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/ptt1-1.webp')] bg-left-top bg-primary px-5 py-8">
                  <div className='bg-secondary/35  aos px-3 md:px-5 py-10 rounded-md'>
                    <p data-aos="fade-right" className="tracking-[2px] text-muted">LEARN MORE WORK WE HAS DONE</p>
                    <h3 data-aos="fade-right" className="text-4xl leading-[60px] font-bold text-muted">{item?.project_name}</h3>
                    <p data-aos="fade-right" className="text-muted leading-9 text-lg mb-8">
                      Our diverse portfolio represents decades of construction experience
                      backed by a passion for quality, outstanding client service and the
                      latest industry technologies.
                    </p>
                    <button data-aos="fade-right" onClick={() => scrollToElement('project_details')} className="btn-primary">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="w-full relative md:w-1/2">
                  <img
                    src={item.thumbnail}
                    alt=""
                    className='w-full h-full object-cover'
                  />
                  <div className='inset-0 z-10 absolute top-0 left-0 bg-secondary/30 h-full w-full'></div>
                </div>
              </div>
              <br id='project_details' />
              <br />
              <div className="myContainer aos my-16 mx-auto">
                <h2 data-aos="fade-up" data-aos-delay="300"   className="text-center py-10 text-5xl text-[#121315] font-semibold">
                  {item.project_name}
                </h2>
                <div className="grid md:grid-cols-4 bg-fourth z-10 relative grid-cols-2 aos justify-center  gap-5">
                  <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Client</p>
                    <p className="text-xl font-[500]">{item.client}</p>
                  </div>
                  <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Region</p>
                    <p className="text-xl font-[500]">{item.region}</p>
                  </div>
                  <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">City</p>
                    <p className="text-xl font-[500]">{item.city}</p>
                  </div>
                  <div  data-aos="fade-left" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Budget</p>
                    <p className="text-xl font-[500]">{item.budget}</p>
                  </div>
                  <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Year Completed</p>
                    <p className="text-xl font-[500]">{item.year_completed}</p>
                  </div>
                  <div data-aos="fade-right" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Size</p>
                    <p className="text-xl font-[500]">{item.size}</p>
                  </div>
                  <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Sector</p>
                    <p className="text-xl font-[500]">{item.sector}</p>
                  </div>
                  <div data-aos="fade-left" className="border-t-2 border-slate-200 ">
                    <p className="mt-8 mb-3 font-light text-[#666666]">Sub-Sector</p>
                    <p className="text-xl font-[500]">{item.sub_sector}</p>
                  </div>
                </div>
              </div>
              <GallerySlider images={item.project_images} />
              <div className="mx-auto myContainer" data-aos="fade-down">
                {/* <img
      src="https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/pro-single1.webp"
      className="mx-auto"
      alt=""
    /> */}
                <h3 className="my-8 text-4xl text-[#121315] font-bold">About Project</h3>
                <p className="text-slate-600 text-justify mb-8">
                  {item.about_project.description}
                </p>

                <hr />
              </div>
              <div className="flex aos md:flex-row flex-col myContainer py-10 gap-5">
                <div data-aos="fade-right" className="md:w-3/5 w-full">
                  <h3 className="text-4xl text-[#121315] font-semibold">
                    Our Client’s Challenge
                  </h3>
                  <p className="mt-10 text-slate-600">
                    {item.client_challenge.description}
                  </p>
                  <ul className="my-10">
                    <li className="mb-2">
                      <span className="inline-block w-2 h-2 bg-primary" /> Lorem ipsum dolor
                      sit amet, consectetur adipiscing elit.
                    </li>
                    <li className="mb-2">
                      <span className="inline-block w-2 h-2 bg-primary" /> Fusce elementum,
                      eros et scelerisque hendrerit, nisi augue placerat
                    </li>
                    <li className="mb-2">
                      <span className="inline-block w-2 h-2 bg-primary" /> Integer eget
                      viverra ex. Praesent eu luctus ex.
                    </li>
                    <li className="mb-2">
                      <span className="inline-block w-2 h-2 bg-primary" /> Nunc consectetur
                      maximus molestie. Duis nec elementum erat.
                    </li>
                  </ul>
                </div>
                <div data-aos="fade-left" className="md:w-2/5 h-full w-full">
                  {item.project_video ?

                    <iframe
                      className='h-full w-full min-h-[300px] min-w-[480px] object-cover'
                      src={item.project_video} title="Singapore Marina Bay Sands" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> :
                    <img
                      src="https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/pro-single4.webp"
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  }

                </div>
                <hr />
              </div>
              <div data-aos="fade-up" className="myContainer">
                <h3 className="my-8 text-[#121315] text-4xl font-bold">
                  Our Approach And Solution
                </h3>
                <p className="text-[#666] text-justify mb-12">
                  {item.approach_and_solution.description}
                </p>
                <hr />
              </div>
              <div className="myContainer aos">
                <h3 data-aos="fade-up" className="my-8 text-[#121315] text-4xl font-bold">
                  What Customers Say?
                </h3>
                <p data-aos="fade-up" className="text-[#121315] text-justify mb-12 leading-[33px] font-[500] text-[18px]">
                  "{item.customer_feedback?.feedback}"
                </p>
                <div data-aos="fade-up" className="relative flex py-10">
                  <img
                    src="https://www.freeiconspng.com/thumbs/quotation-icon/quotation-icon-20.png"
                    className="w-10 mr-8"
                    alt=""
                  />
                  <div className="">
                    <h4 className="text-xl font-bold">{item.customer_feedback.customer_name}</h4>
                    <p className="text-[#666]">{item.customer_feedback.title}</p>
                  </div>
                </div>
              </div>
            </div>)}
        </>

      </>

    </div>
  )
}

export default SpecificProject