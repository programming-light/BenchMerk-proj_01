import React from 'react';
import { FaLock, FaUserShield, FaCookieBite, FaBuilding, FaPhoneAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';
import privacyBg from '../../assets/privacybg.jpg'
const LegalPolicy = () => {
    return (
        <div>
            {/* Banner Section */}
            <div className="relative bg-primary text-white h-96 flex items-center justify-center">
                <div className="absolute inset-0 opacity-50 bg-black"></div>
                <img
                    src={privacyBg}
                    alt="benchmark bconsbd - Legal Banner"
                    className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
                <div className="relative flex items-center justify-center z-10  text-center bg-green-700/90 inset-0 w-full h-full">
                    <div>
                        <h1 className="text-5xl font-bold">Welcome to Our Legal Page</h1>
                        <p className="text-lg mt-2">Your privacy and security are our top priorities</p>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="myContainer text-gray-800 p-8 rounded-lg shadow-lg mt-8">
                <h1 className="text-4xl font-bold text-primary mb-6 border-b-2 border-gray-300 pb-2">
                    <FaLock className="inline-block mr-2" /> Privacy Policy
                </h1>
                <p className="text-lg mb-4 leading-relaxed">
                    <strong>BENCHMARK CONSULTANTS</strong> is committed to protecting your privacy. This Privacy Policy
                    explains how we collect, use, disclose, and safeguard your information when you visit our
                    website, <a href="https://www.bconsbd.com" className="text-primary hover:underline">www.bconsbd.com</a>.
                </p>

                {/* Information Collection Section */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-secondary mb-4">
                        <FaUserShield className="inline-block mr-2" /> Information Collection
                    </h2>
                    <p>We collect personal data for a better user experience, including when you register on our site, place an order, or engage in other activities.</p>
                    <p className="mt-2">Data we collect includes:</p>
                    <ul className="list-disc ml-5 mt-2">
                        <li>Company staff's name, email address, and contact details</li>
                        <li>Browser type and device information</li>
                        <li>Usage data from website activity for all users</li>
                    </ul>
                    <p className="mt-4">
                        Please note that we do not collect name, email addresses, or contact details from general users of the website.
                        However, we may track website activity, such as how the website is used, for the purpose of improving our services
                        and ensuring website security.
                    </p>

                </section>

                {/* Cookies Section */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-secondary mb-4">
                        <FaCookieBite className="inline-block mr-2" /> Cookies and Tracking
                    </h2>
                    <p>
                        Our website uses cookies to improve site functionality and to track user activity. By continuing to use this site, you consent to the use of cookies. You can manage your cookie settings at any time.
                    </p>
                    <ul className="list-disc ml-5 mt-2">
                        <li>Necessary cookies for site functionality</li>
                        <li>Analytical cookies to help improve our services</li>
                        <li>Marketing cookies to provide personalized ads</li>
                    </ul>
                </section>

                {/* Security Measures Section */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-secondary mb-4">
                        <FaLock className="inline-block mr-2" /> Security Measures
                    </h2>
                    <p>
                        We implement a variety of security measures to maintain the safety of your personal information. These measures include secure login, encrypted data transmission, and access control.
                    </p>
                    <ul className="list-disc ml-5 mt-2">
                        <li>SSL/TLS encryption for data in transit</li>
                        <li>Two-factor authentication for login</li>
                        <li>Regular security audits and assessments</li>
                    </ul>
                </section>

                {/* User Authentication Section */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-secondary mb-4">
                        <FaUserShield className="inline-block mr-2" /> User Authentication & Access Restriction
                    </h2>
                    <p>
                        Access to certain areas of this site is restricted to company employees. Repeated failed login attempts will result in your IP address being blocked. This ensures that unauthorized users are prevented from accessing sensitive areas.
                    </p>
                    <p className="mt-2">Our security system tracks login attempts, and if suspicious activity is detected, access will be restricted. Once an IP is blocked, further access is denied, and the block remains in place until manually lifted by our administrators.</p>
                </section>

                {/* Company Profile Section */}
                <section className="mt-8 bg-gray-100 p-6 rounded-lg shadow-md">
                    <h2 className="text-3xl font-bold text-primary mb-6">
                        <FaBuilding className="inline-block mr-2" /> Company Profile
                    </h2>
                    <p><strong>BENCHMARK CONSULTANTS</strong></p>
                    <p>Plot #658, Road #09, Avenue #04, Mirpur DOHS, Mirpur, Dhaka-1216</p>
                    <p><FaPhoneAlt className="inline-block mr-2" /> Phone: <a href="tel:+8801913737730" className="text-primary hover:underline"> +8801913737730</a></p>
                    <p><FaEnvelope className="inline-block mr-2" /> Email: <a href="mailto:info@bconsbd.com" className="text-primary hover:underline">info@bconsbd.com</a></p>
                    <p><FaGlobe className="inline-block mr-2" /> Web: <a href="https://www.bconsbd.com" className="text-primary hover:underline">www.bconsbd.com</a></p>
                </section>

                {/* Footer Section */}
                <footer className="mt-8 text-center bg-gray-200 py-4 rounded-lg shadow-md">
                    <p className="text-gray-600">© 2024 BENCHMARK CONSULTANTS | bconsbd. All rights reserved.</p>
                    <p className="text-gray-500 mt-2">This website was developed by <a href="https://www.linkedin.com/company/programming-light" className="text-primary hover:underline">Programming Light</a>.</p>
                </footer>
            </div>
        </div>
    );
};

export default LegalPolicy;
