import { Link } from "react-router-dom";


const Navbar = () => {

    // const navItem = <>
    //     <li className=""><Link>Projects</Link></li>
    //     <li><Link>What we do</Link></li>
    //     <li><Link>About Us</Link></li>
    //     <li><Link>Contact Us</Link></li>
    //     <li>
    //         <div className="form-control">
    //             <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    //         </div>
    //     </li>



    // </>

    return (
        <div className="navbar bg-base-100 max-w-screen-xl mx-auto px-16">
            <div className="navbar-start">
                <div className="dropdown flex justify-center items-center">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 uppercase font-semibold ">

                        <li className=""><Link>Projects</Link></li>
                        <li><Link>What we do</Link></li>
                        <li><Link>About Us</Link></li>
                        <li><Link>Contact Us</Link></li>
                        <li>
                            <div className="form-control">
                                <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
                            </div>
                        </li>


                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            {/* <div className="navbar-center hidden lg:flex">

            </div> */}
            <div className="navbar-end hidden lg:flex">
                <ul className="menu menu-horizontal px-1 uppercase font-semibold ">
                    <li className=""><Link>Projects</Link></li>
                    <li><Link>What we do</Link></li>
                    <li><Link>About Us</Link></li>
                    <li><Link>Contact Us</Link></li>
                    
                </ul>
                
            </div>
        </div>
    );
};

export default Navbar;