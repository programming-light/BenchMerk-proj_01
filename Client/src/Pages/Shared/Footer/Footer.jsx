

const Footer = () => {
    return (
        <footer className=" ">
            <div className="footer p-16 mx-auto pe-10 bg-[#242424] text-base-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <aside>
                    <img className="w-24" src="../../../../public/Bench-mark-logo.png" alt="" />
                    <p className="text-white w-60">BENCHMARK CONSULTANTS is a full-service structural design, architectural design, planning and interior design and development firm Providing reliable tech since 2008</p>
                </aside>
                <nav className="text-white">
                    <header className="footer-title">Services</header>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav className="text-white" >
                    <header className="footer-title">Company</header>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav className="text-white">
                    <header className="footer-title">Legal</header>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
            </div>

            <div className="footer footer-center p-4 bg-[#0F0F0F] text-base-content">
                <aside>
                    <p className="text-white">Copyright © 2024 - All right reserved by BENCHMARK CONSULTANTS Ltd</p>
                </aside>
            </div>
        </footer>

    );
};

export default Footer;