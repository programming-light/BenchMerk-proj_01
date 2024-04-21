import React from 'react'
import { useParams } from 'react-router-dom'
import projects  from "../../../public/projects.json"
import GallerySlider from './GallerySlider'
const SpecificProject = () => {
  const {id} = useParams()
  console.log(id)
  const project = projects.filter(project=>project?._id == id)

  if(project)console.log(project)
  
  return (
    <div>
        <>
        <>
       {project && project.map((item, index)=>
        <div key={index} className="">
  <div className="flex md:flex-row flex-col">
    <div className="w-full md:w-1/2 bg-[url('https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/ptt1-1.webp')] bg-left-top bg-purple-500 px-5 py-8">
      <p className="tracking-[2px] text-muted">LEARN MORE WORK WE HAS DONE</p>
      <h3 className="text-4xl leading-[60px] font-bold text-muted">{item?.project_name}</h3>
      <p className="text-muted leading-9 text-lg mb-8">
        Our diverse portfolio represents decades of construction experience
        backed by a passion for quality, outstanding client service and the
        latest industry technologies.
      </p>
      <button className="bg-primary bg-opacity-50 px-5 py-3  text-muted">
        Learn More
      </button>
    </div>
    <div className="w-full md:w-1/2">
      <img
        src={item.thumbnail}
        alt=""
        className='w-full h-full object-cover'
      />
    </div>
  </div>
  <div className="max-w-[1170px] mb-16 mx-auto">
    <h2 className="text-center py-10 text-5xl text-[#121315] font-semibold">
     {item.project_name}
    </h2>
    <div className="grid md:grid-cols-4 grid-cols-2 justify-center  gap-5">
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Client</p>
        <p className="text-xl font-[500]">{item.client}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Region</p>
        <p className="text-xl font-[500]">{item.region}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">City</p>
        <p className="text-xl font-[500]">{item.city}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Budget</p>
        <p className="text-xl font-[500]">{item.budget}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Year Completed</p>
        <p className="text-xl font-[500]">{item.year_completed}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Size</p>
        <p className="text-xl font-[500]">{item.size}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Sector</p>
        <p className="text-xl font-[500]">{item.sector}</p>
      </div>
      <div className="border-t-2 border-slate-200 ">
        <p className="mt-8 mb-3 font-light text-[#666666]">Sub-Sector</p>
        <p className="text-xl font-[500]">{item.sub_sector}</p>
      </div>
    </div>
  </div>
  <GallerySlider images={item.project_images}/>
  <div className="mx-auto max-w-[1170px]">
    {/* <img
      src="https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/pro-single1.webp"
      className="mx-auto"
      alt=""
    /> */}
    <h3 className="my-8 text-4xl text-[#121315] font-bold">About Project</h3>
    <p className="text-slate-600 text-justify mb-8">
      Cascades Casino Delta is a mid-size gaming and entertainment facility
      located on a 400,000 sq. ft. site near the south end of the George Massey
      Tunnel. The vision for this casino was a full-service entertainment
      destination with a casual ambiance and the scale and amenities associated
      with a big-city entertainment facility, including exceptional customer
      service and attention to detail.
    </p>
    <p className="text-slate-600 text-justify pb-10">
      The project involved a total floor area of 161,000 sq. ft., which includes
      a 42,227 sq. ft. casino floor and 124 guest rooms within an attached
      five-storey hotel building (built by another developer). Guests can enjoy
      over 500 slot machines and gaming tables. The casino also features dining
      options such as MATCH Eatery &amp; Public House, Summit Bar, and The
      Buffet.
    </p>
    <hr />
  </div>
  <div className="flex  md:flex-row flex-col max-w-[1170px] mx-auto py-10 gap-5">
    <div className="md:w-3/5 w-full">
      <h3 className="text-4xl text-[#121315] font-semibold">
        Our Client’s Challenge
      </h3>
      <p className="mt-10 text-slate-600">
        Developing and maintaining transformation programs in finance,
        logistics/supply chains, information technology, training and
        procurement to help foster cost effectiveness and efficiency without the
        loss of Defense capability. Taking advantage of opportunities to help
        reduce costs while maintaining operational capability through
        partnerships.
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
    <div className="md:w-2/5 h-full w-full">
      <img
        src="https://demo.bravisthemes.com/graviton/wp-content/uploads/2023/12/pro-single4.webp"
        className="h-full w-full object-cover"
        alt=""
      />
    </div>
    <hr />
  </div>
  <div className="max-w-[1170px] mx-auto ">
    <h3 className="my-8 text-[#121315] text-4xl font-bold">
      Our Approach And Solution
    </h3>
    <p className="text-[#666] text-justify mb-12">
      The expansion includes eight additional wide-body gates, four jet bridge
      gates and four remote stand operation bus gates to increase capacity in
      the international terminal. The new restaurants and bars, retail areas,
      digital art and pet relief area improve the passenger experience. An
      iconic showpiece within the expansion is an island forest, complete with
      three live hemlock trees and contained within an open-air glass atrium.
    </p>
    <hr />
  </div>
  <div className="max-w-[1170px] mx-auto ">
    <h3 className="my-8 text-[#121315] text-4xl font-bold">
      What Customers Say?
    </h3>
    <p className="text-[#121315] text-justify mb-12 leading-[33px] font-[500] text-[18px]">
      “ To say that this 3 month modernization was a Herculean task would be an
      understatement. I remain convinced at this time, 2 weeks prior to
      occupancy that no other construction firm in the Bay Area could have
      handled such a task and pulled it off successfully. Alten collaborated
      with the district and design team on cost savings including. ”
    </p>
    <div className="relative flex py-10">
      <img
        src="https://www.freeiconspng.com/thumbs/quotation-icon/quotation-icon-20.png"
        className="w-10 mr-8"
        alt=""
      />
      <div className="">
        <h4 className="text-xl font-bold">Mr. R. Ramaanujam</h4>
        <p className="text-[#666]">Director Operations and Sustainability</p>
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