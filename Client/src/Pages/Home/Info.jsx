import React, { useState } from 'react'

const Info = () => {
    const [tab, setTab] = useState("introduction")

    console.log(tab)
  return (
    <section className='max-w-[1170px] mx-auto py-20'>
      <div className="flex flex-col md:flex-row md:gap-10">
        {/* ------ Side Tab ------ */}
        <div className="w-1/3">
      <ul className='border-r-2  '>
        <li onClick={()=>setTab("introduction")} className={`${tab === "introduction" && "border-l-[8px] border-l-black border-t-2"} cursor-pointer hover:text-red-600 border-b-2 py-4 text-right pe-16 `}>Introduction</li>
        <li onClick={()=>setTab("mission")} className={`${tab === "mission" && "border-l-[8px] border-l-black "} cursor-pointer hover:text-red-600 border-b-2 py-4 text-right pe-16 `}>Mission</li>
        <li onClick={()=>setTab("technology")} className={`${tab === "technology" && "border-l-[8px] border-l-black "} cursor-pointer hover:text-red-600 border-b-2 py-4 text-right pe-16 `}>Technology</li>
        
      </ul>
        </div>
    {/* -------- Tab Content ------- */}
    <div className="w-2/3">
      <div className="flex justify-start">
        <img src="https://goodlayers.b-cdn.net/megaproject/wp-content/uploads/2015/03/service-shortcode-1.jpg" alt="" />
        <div className="">
          <h2 className='text-3xl font-semibold mb-3'>WHY CHOOSE US?</h2>
          <p className='text-justify'>Maecenas sed diam eget risus varius blandit sit amet non magna. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Nulla vitae elit libero, a pharetra augue. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Donec sed odio dui. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed diam eget risus varius blandit sit amet non magna. Integer posu.</p>
        </div>
      </div>
    </div>
      </div>
    </section>
  )
}

export default Info

