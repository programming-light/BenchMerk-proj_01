import React from 'react'
import { FaRegComment } from "react-icons/fa";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { FaRegFolder, } from "react-icons/fa6";
import LazyImage from '@/component/LazyLoader/LazyImage';

const BlogProject = () => {

  const project = [
    {
      "project_id": 1,
      "project_name": "High-rise Apartment Building",
      "img": "https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg",
      "location": "City Center",
      "start_date": "2024-04-01",
      "end_date": "2025-06-30",
      "status": "In Progress",
      "budget": 10000000,
      "contractor": "ABC Construction Inc.",
      "architect": "XYZ Architects",
      "description": "Construction of a 20-story high-rise apartment building with modern amenities."
    }
  ]


  return (
    <div className='pb-20'>
      <div className="max-w-full w-[1170px] mx-auto lg:px-0 px-8">
        <div className="w-full  py-10 text-2xl font-semibold uppercase bg-cover bg-center bg-[url('http://anpsthemes.com/constructo/wp-content/uploads/2014/12/page-heading21.jpg')]">
          Corporate concept
        </div>

        <div className="my-10 flex md:flex-row flex-col gap-5 justify-between">
          <div className='w-full md:w-[70%]'>
            {project && project.map(p =>
              <div className="">
                <div className='h-[65vh] '>
                  <LazyImage src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg" alt="" className='rounded-md w-full h-full' />
                </div>
                <div className="flex flex-wrap whitespace-nowrap items-center mt-3 gap-3">
                  {p.project_name}
                  <div className="flex whitespace-nowrap items-center gap-3">
                    <FaRegComment /> 0 comments
                  </div>
                  <div className="flex whitespace-nowrap items-center gap-3">
                    <FaRegFolder /> {p.architect}
                  </div>
                  <div className="flex whitespace-nowrap items-center gap-3">
                    <FaUser /> post by admin
                  </div>
                  <div className="flex whitespace-nowrap items-center gap-3">
                    <MdOutlineCalendarMonth /> December 11, 2023
                  </div>
                </div>
                <h3 className='uppercase text-2xl md:text-4xl my-5 '>{p.project_name}</h3>
                <p className='text-justify border-t border-b py-5'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate quisquam placeat optio distinctio eum natus neque dolore illum voluptatum voluptatem! Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam facere est dicta molestiae earum deserunt perferendis sit esse temporibus exercitationem!</p>

                <p className='uppercase my-10 font-semibold text-primary'>Read More</p>
              </div>
            )}

          </div>
          <div className="w-full md:w-[30%]">
            <div className="">
              <p className='text-xl font-semibold uppercase pb-10'>Recent Posts</p>
              <p className='border-b py-5'>FROM IDEA TO REALISATION</p>
              <p className='border-b py-5'>HOME RENOVATIONS WITH NO FUSS</p>
              <p className='border-b py-5'>MAKE YOUR HOME YOUR PARADISE</p>
              <p className='border-b py-5'>GET YOUR NEW HOME LIKE A PRO</p>
              <p className='border-b py-5'>THE JOURNEY OF A BIG BUILD</p>
            </div>
            <div className="">
              <p className='text-xl font-semibold uppercase py-5'>Category</p>
              <p className='border-b py-3'>Big Building</p>
              <p className='border-b py-3'>Project</p>
              <p className='border-b py-3'>Renovations</p>
              <p className='border-b py-3'>Uncategories</p>
              <p className='border-b py-3'>THE JOURNEY OF A BIG BUILD</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default BlogProject