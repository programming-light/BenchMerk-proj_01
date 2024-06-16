import React from 'react';

const AddProject = () => {
    return (
        <div>
            <div className="max-w-4xl mx-auto p-4 ">
                <h1 className="text-3xl font-extrabold mb-4 text-center  underline text-primary">Add New Project </h1>
                <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="project_name">Project Name</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="project_name" name="project_name" defaultValue="Cascades Casino Delta" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="service_name">Service Name</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="service_name" name="service_name" defaultValue="ENVIRONMENTAL CONSULTANCY" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="subtitle">Subtitle</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" id="subtitle" name="subtitle" defaultValue="Creating a Premier Entertainment Destination" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="description">Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="description" name="description" rows="4" defaultValue="Experience the excitement of gaming, dining, and entertainment at Cascades Casino Delta. Situated near the George Massey Tunnel, this vibrant destination offers an array of amenities and exceptional service in a casual and welcoming atmosphere."></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="client">Client</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="client" name="client" defaultValue="Gateway Casinos" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="region">Region</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="region" name="region" defaultValue="Vancouver, BC" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="city">City</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="city" name="city" defaultValue="New York" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="budget">Budget</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="budget" name="budget" defaultValue="$14 Million" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="year_completed">Year Completed</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="year_completed" name="year_completed" defaultValue="2023" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="size">Size</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="size" name="size" defaultValue="160,000 sq. ft." />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="sector">Sector</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" id="sector" name="sector" defaultValue="Buildings" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="sub_sector">Sub Sector</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" id="sub_sector" name="sub_sector" defaultValue="Culture & Recreation" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="about_project">About Project Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="about_project" name="about_project" rows="4" defaultValue="Cascades Casino Delta is a mid-size gaming and entertainment facility located on a 400,000 sq. ft. site near the south end of the George Massey Tunnel. The vision for this casino was a full-service entertainment destination with a casual ambiance and the scale and amenities associated with a big-city entertainment facility, including exceptional customer service and attention to detail."></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="amenities">Amenities</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="amenities" name="amenities" rows="2" defaultValue="Over 500 slot machines and gaming tables, Dining options such as MATCH Eatery & Public House, Summit Bar, and The Buffet"></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="client_challenge">Client Challenge Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="client_challenge" name="client_challenge" rows="4" defaultValue="Developing and maintaining transformation programs in finance, logistics/supply chains, information technology, training and procurement to help foster cost effectiveness and efficiency without the loss of Defense capability. Taking advantage of opportunities to help reduce costs while maintaining operational capability through partnerships."></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="approach_and_solution">Approach and Solution Description</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="approach_and_solution" name="approach_and_solution" rows="4" defaultValue="The expansion includes eight additional wide-body gates, four jet bridge gates and four remote stand operation bus gates to increase capacity in the international terminal. The new restaurants and bars, retail areas, digital art and pet relief area improve the passenger experience. An iconic showpiece within the expansion is an island forest, complete with three live hemlock trees and contained within an open-air glass atrium."></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="customer_feedback">Customer Feedback</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="customer_feedback" name="customer_feedback" rows="4" defaultValue="To say that this 3 month modernization was a Herculean task would be an understatement. I remain convinced at this time, 2 weeks prior to occupancy that no other construction firm in the Bay Area could have handled such a task and pulled it off successfully. Alten collaborated with the district and design team on cost savings including."></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="thumbnail">Thumbnail URL</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="thumbnail" name="thumbnail" defaultValue="https://i.ibb.co/xhgWBv3/image.png" />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-sm font-medium mb-1" htmlFor="project_video">Project Video URL</label>
                            <input className="w-full px-3 py-2 border rounded-lg" type="text" id="project_video" name="project_video" defaultValue="https://www.youtube.com/watch?v=EpvU12sqBOk" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="three_d_image">3D Image</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="file" id="three_d_image" name="three_d_image" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="project_images">Project Images URLs</label>
                        <textarea className="w-full px-3 py-2 border rounded-lg" id="project_images" name="project_images" rows="2" defaultValue="https://i.ibb.co/YWrFg1b/image.png, https://i.ibb.co/zQkxQRh/image.png, https://i.ibb.co/N7M6dRK/image.png, https://i.ibb.co/cLWHfXk/image.png, https://i.ibb.co/xhgWBv3/image.png, https://i.ibb.co/Yhn11nK/image.png, https://i.ibb.co/NCBqZq0/image.png"></textarea>
                    </div>

                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg mb-10" type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
};

export default AddProject;