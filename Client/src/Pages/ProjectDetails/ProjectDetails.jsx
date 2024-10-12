import LazyImage from '@/component/LazyLoader/LazyImage';
import React from 'react'
import { BiSolidCheckboxChecked } from "react-icons/bi";

const ProjectDetails = () => {

    return (
        <section className='pb-20'>
            <div className="w-full md:w-[1170px] max-w-full mx-auto">
                <div className="w-full  py-16 text-2xl font-semibold uppercase bg-cover bg-center bg-[url('http://anpsthemes.com/constructo/wp-content/uploads/2014/12/page-heading21.jpg')]">
                    Corporate concept
                </div>
                <div className="flex flex-col md:flex-row px-4 lg:px-0 gap-8 py-20">
                    <div className='md:w-2/3 w-full'>
                        <div className='mb-5'>
                            <LazyImage src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/3.jpg" alt="" />
                        </div>
                        <div className='mb-5'>
                            <LazyImage src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/42.jpg" alt="" />
                        </div>
                        <div className='mb-5'>
                            <LazyImage src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/11.jpg" alt="" />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2 ">
                        <p className='text-xl'>PROJECT DESCRIPTION</p>
                        <p className='my-3'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin suscipit convallis facilisis. Fusce lectus ex, pretium efficitur suscipit sed, faucibus vel elit. Sed eu vestibulum leo. Phasellus at quam id elit hendrerit semper feugiat id nunc. Morbi quis justo velit. Duis semper lacus scelerisque, aliquam leo quis, porttitor leo. Etiam lobortis dapibus libero vel porttitor. Nulla tempor elit nec feugiat tempus.
                        </p>
                        <p className='my-3'>
                            Nulla facilisis augue vel augue viverra, hendrerit vehicula lorem rutrum. Nunc scelerisque sed risus eget ultrices. Morbi lacinia mollis orci sed aliquet. Ut sed bibendum augue. Nullam pretium aliquam elit non sagittis. Proin consequat aliquet massa, non cursus mi euismod ac. Vestibulum hendrerit, sapien in tristique tristique, libero magna posuere massa, sit amet pretium felis eros non dolor.
                        </p>
                        <p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Clean and modern architecture</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Eco friendly materials</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Idea to final solution</span>
                            </p>
                        </p>
                        <p className='text-xl my-8'>PROJECT DESCRIPTION</p>
                        <LazyImage src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/man.jpg" alt="" />

                        <p className='my-3'>
                            Nulla facilisis augue vel augue viverra, hendrerit vehicula lorem rutrum. Nunc scelerisque sed risus eget ultrices. Morbi lacinia mollis orci sed aliquet. Ut sed bibendum augue. Nullam pretium aliquam elit non sagittis. Proin consequat aliquet massa, non cursus mi euismod ac. Vestibulum hendrerit, sapien in tristique tristique, libero magna posuere massa, sit amet pretium felis eros non dolor.
                        </p>
                        <p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Clean and modern architecture</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Eco friendly materials</span>
                            </p>
                            <p className="flex items-center gap-3">
                                <BiSolidCheckboxChecked className='text-2xl' /> <span>Idea to final solution</span>
                            </p>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProjectDetails