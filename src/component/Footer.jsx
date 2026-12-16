import React from "react";
import { Link } from "react-router-dom";
import FixedIcons from '../component/FixedIcons'

const quickLinks = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Contact Us", link: "/contact" },
];

const phoneNumber = "+91-9311662622";
const phoneNumber2 = "+91-9911200063";

const emailAddress = "sunpackindustries@gmail.com";
const workingHours = "10:am to 06:pm";

const productLinks = [
    {
        name: "Printed Packaging Box",
        link: "/printed-packaging-box"
    },
    {
        name: "Printed Carton Box",
        link: "/printed-carton-box"
    },
    {
        name: "Plain Packaging Box",
        link: "/plain-packaging-box"
    },
    {
        name: "Plain Carton Box",
        link: "/plain-carton-box"
    },
    {
        name: "Corrugated Boxes",
        link: "/corrugated-boxes"
    },
    {
        name: "Customized Boxes",
        link: "/customized-boxes"
    }
];

const Footer = () => {

    return (
        <>
            <footer className="footer">

                {/* ================= FOOTER CTA ================= */}

                <div className="footer-cta">

                    <div className="container-xl position-relative">

                        <div className="row align-items-center gy-4">

                            <div className="col-lg-8">

                                <span className="footer-cta-tag">
                                    YOUR TRUSTED PACKAGING PARTNER
                                </span>

                                <h2 className="footer-cta-heading">
                                    Let's pack something great together.
                                </h2>

                                <p className="mb-0">
                                    Reliable packaging solutions for your growing
                                    business.
                                </p>

                            </div>

                            <div className="col-lg-4 text-lg-end">

                                <Link
                                    to="/contact"
                                    className="main-btn"
                                >
                                    Request a Quote

                                    <i className="fa-solid fa-arrow-up-right-from-square"></i>

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ================= MAIN FOOTER ================= */}

                <div className="footer-main">

                    <div className="container-xl">

                        <div className="row gy-5 gx-lg-5">

                            {/* ================= ABOUT COMPANY ================= */}

                            <div className="col-lg-4 col-md-6">

                                <Link
                                    to="/"
                                    className="footer-brand d-inline-flex align-items-center gap-3 text-decoration-none mb-4"
                                >

                                    <img
                                        src="/img/logo.png"
                                        alt="Sunpack Industries Logo"
                                        className="footer-logo"
                                    />

                                    <div>

                                        <span className="footer-brand-name">
                                            SUNPACK
                                        </span>
                                        <span className="footer-brand-tagline">
                                            INDUSTRIES
                                        </span>



                                    </div>

                                </Link>

                                <p className="footer-about">

                                    Established in 2005, Sunpack Industries
                                    is a manufacturer and supplier of quality
                                    packaging boxes. We focus on careful
                                    manufacturing, organized warehousing and
                                    reliable distribution across India.

                                </p>

                                {/* Company Establishment */}

                                <div className="footer-experience d-flex align-items-center gap-3 mt-4">

                                    <div className="footer-feature-icon">

                                        <i className="fa-solid fa-industry"></i>

                                    </div>

                                    <div>

                                        <h5 className="mb-1">
                                            Since 2005
                                        </h5>

                                        <span>
                                            Manufacturer & Supplier
                                        </span>

                                    </div>

                                </div>

                            </div>

                            {/* ================= QUICK LINKS ================= */}

                            <div className="col-lg-2 col-md-6 col-6">

                                <h3 className="footer-heading">
                                    Quick Links
                                </h3>

                                <ul className="footer-links list-unstyled mb-0">
                                    {quickLinks.map((item) => (
                                        <li key={item.name}>
                                            <Link to={item.link}>
                                                <i
                                                    className="fa-solid fa-chevron-right"
                                                    aria-hidden="true"
                                                ></i>
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* ================= PRODUCT LINKS ================= */}

                            <div className="col-lg-2 col-md-6 col-6">

                                <h3 className="footer-heading">
                                    Our Products
                                </h3>

                                <ul className="footer-links list-unstyled mb-0">
                                    {productLinks.map((item) => (
                                        <li key={item.link}>
                                            <Link to={item.link}>
                                                <i
                                                    className="fa-solid fa-chevron-right"
                                                    aria-hidden="true"
                                                ></i>

                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* ================= CONTACT & INFORMATION ================= */}

                            <div className="col-lg-4 col-md-6">

                                <h3 className="footer-heading">
                                    Get in Touch
                                </h3>



                                {/* ================= PHONE NUMBER ================= */}

                                <div className="footer-info d-flex align-items-start gap-3 mb-2">

                                    <i className="fa-solid fa-phone-volume"></i>

                                    <div>

                                        {/* <h6>Call Us</h6> */}
                                        <p>
                                            <a href={`tel:${phoneNumber}`}>
                                                {phoneNumber}
                                            </a> /

                                            <a href={`tel:${phoneNumber2}`}>
                                                {phoneNumber2}
                                            </a>
                                        </p>
                                    </div>

                                </div>

                                {/* ================= EMAIL ADDRESS ================= */}

                                <div className="footer-info d-flex align-items-start gap-3 mb-2">

                                    <i className="fa-solid fa-envelope"></i>

                                    <div>

                                        {/* <h6>Email Us</h6> */}
                                        <p>
                                            <a href={`mailto:${emailAddress}`}>
                                                {emailAddress}
                                            </a>
                                        </p>
                                    </div>

                                </div>



                                {/* ================= ADDRESS ================= */}

                                <div className="footer-info d-flex align-items-start gap-3 mb-2">

                                    <i className="fa-solid fa-location-dot"></i>

                                    <div>

                                        {/* <h6>Our Address</h6> */}

                                        <p className="mb-0">
                                            Plot No. 94, Matiala Industrial Area,
                                            Near Aggarwal Dhaba, Uttam Nagar,
                                            New Delhi - 110059, India.
                                        </p>

                                    </div>

                                </div>

                                {/* ================= BUSINESS HOURS ================= */}

                                <div className="footer-info d-flex align-items-start gap-3 mb-2">

                                    <i className="fa-regular fa-clock"></i>

                                    <div>

                                        {/* <h6>Working Hours</h6> */}

                                        <p className="mb-1">
                                            Monday - Sunday
                                        </p>

                                        <p className="mb-0">
                                            {workingHours}
                                        </p>

                                    </div>

                                </div>


                            </div>

                        </div>

                    </div>

                </div>

                {/* ================= FOOTER BOTTOM ================= */}

                <div className="footer-bottom">

                    <div className="container-xl">

                        <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between gap-2">

                            <p className="mb-0">

                                &copy; {new Date().getFullYear()}{" "}

                                <Link to="/">
                                    Sunpack Industries.
                                </Link>

                                {" "}All Rights Reserved.

                            </p>

                            <p className="mb-0">


                                Designed by{" "}
                                <a href="https://viraladsmedia.com/">
                                    <span className="developer-link">

                                        Viral Ads Media
                                        <i className="fa-solid fa-arrow-up-right-from-square ms-1"></i>

                                    </span>
                                </a>


                            </p>

                        </div>

                    </div>

                </div>

            </footer>

            <FixedIcons />

        </>

    );

};

export default Footer;