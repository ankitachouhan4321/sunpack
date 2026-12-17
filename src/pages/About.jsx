import React from 'react'
import { Link } from 'react-router-dom';
import Breadcrumb from '../component/Breadcrumb';
import Stats from '../component/Stats';
import { Helmet } from "react-helmet-async";




const data = [
    {
        title: "Our Vision",
        icon: "fa-solid fa-eye",
        description:
            "To become a trusted name in the packaging industry by delivering innovative, reliable and quality packaging solutions that meet evolving customer needs and support sustainable business growth.",
    },
    {
        title: "Our Mission",
        icon: "fa-solid fa-bullseye",
        description:
            "To manufacture and supply high-quality packaging boxes through efficient production, consistent quality standards and a customer-focused approach while ensuring dependable service and long-term business relationships.",
    },
];

const manfeatures = [
    {
        icon: "fa-industry",
        title: "Manufacturing Expertise"
    },
    {
        icon: "fa-layer-group",
        title: "Quality Raw Materials"
    },
    {
        icon: "fa-boxes-stacked",
        title: "Customized Production"
    },
    {
        icon: "fa-shield-halved",
        title: "Quality & Finishing"
    }
];

const process = [
    {
        icon: "fa-layer-group",
        title: "Material Selection",
        description:
            "Suitable packaging materials selected according to product requirements."
    },
    {
        icon: "fa-print",
        title: "Printing & Production",
        description:
            "Box production and printing focused on functionality and presentation."
    },
    {
        icon: "fa-box-open",
        title: "Finishing & Assembly",
        description:
            "Careful assembly and finishing for dependable packaging products."
    },
    {
        icon: "fa-truck-fast",
        title: "Storage & Dispatch",
        description:
            "Organized warehousing and distribution across different regions of India."
    }
];

const About = () => {
    return (
        <>

            <Helmet title="About Us - Sunpack Industries | Packaging Box Manufacturer & Supplier "></Helmet>

            <Breadcrumb title='About Us' />

            {/* about-sec start */}

            <section className="about-section py-5" id="about">

                <div className="container-xl">

                    <div className="row align-items-center gy-5 gx-lg-5">

                        {/* ================= LEFT IMAGE ================= */}

                        <div className="col-lg-6">

                            <div className="about-image-wrap position-relative" data-aos="zoom-in">

                                {/* Decorative Background */}

                                <div className="about-image-shape"></div>

                                {/* Main Image */}

                                <img
                                    src="/img/about.png"
                                    alt="Sunpack Industries packaging box manufacturing and warehousing"
                                    className="about-image w-100 d-block"
                                    loading="lazy"
                                />

                                {/* Establishment Card */}

                                <div className="about-year" >

                                    <i className="fa-solid fa-industry"></i>

                                    <span className="about-year-label">
                                        ESTABLISHED IN
                                    </span>

                                    <h3>2005</h3>

                                    <p className="mb-0">
                                        Manufacturing Excellence
                                    </p>

                                </div>

                                {/* Decorative Label */}

                                <div className="about-image-label">

                                    <i className="fa-solid fa-circle-check"></i>

                                    Manufacturer & Supplier

                                </div>

                            </div>

                        </div>

                        {/* ================= RIGHT CONTENT ================= */}

                        <div className="col-lg-6">

                            <div className="about-content">

                                <div className="sub-tag d-inline-flex align-items-center gap-2 mb-3" data-aos="fade-right">

                                    <span></span>

                                    ABOUT SUNPACK INDUSTRIES

                                </div>

                                <h2 className="heading mb-4" data-aos="fade-right">

                                    Packaging Excellence,
                                    <br className="d-none d-xl-block" />

                                    <span>Built on Trust.</span>

                                </h2>

                                <p className="about-description" data-aos="fade-up">

                                    Established in 2005, <strong>Sunpack Industries</strong> is
                                    a manufacturer and supplier of quality packaging
                                    boxes in India, offering dependable packaging
                                    solutions for diverse commercial, retail and
                                    industrial requirements.

                                </p>

                                <p className="about-description" data-aos="fade-up">

                                    Our product range includes printed packaging boxes,
                                    printed carton boxes, plain packaging boxes,
                                    corrugated boxes and customized packaging solutions.
                                    We focus on delivering packaging that combines
                                    functionality, product protection and professional
                                    presentation.

                                </p>

                                <p className="about-description" data-aos="fade-up">

                                    With careful manufacturing, organized warehousing
                                    and a widespread distribution network, we strive
                                    to meet the packaging requirements of businesses
                                    across India.

                                </p>


                                {/* ================= BUTTON ================= */}

                                <div className="d-flex align-items-center flex-wrap gap-4 pt-2" data-aos="fade-up">

                                    <Link
                                        to="/contact"
                                        className="main-btn dark"
                                    >

                                        Contact Now

                                        <i className="fa-solid fa-arrow-right"></i>

                                    </Link>

                                    <div className="about-trust" data-aos="fade-up">

                                        <strong>Since 2005</strong>

                                        <span>Built on Quality & Trust</span>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>
            {/* about-sec end */}


            {/* stats start */}

            <Stats />
            {/* stats end */}


            {/* vision start */}
            <section className="sp-vm-section">
                <div className="container">

                    <div className="sp-vm-heading">
                        <h2 className='heading'>Our Vision & Mission</h2>
                        <p>
                            Driven by quality, guided by innovation and
                            committed to customer satisfaction.
                        </p>
                    </div>

                    <div className="row g-4">
                        {data.map((item, index) => (
                            <div className="col-lg-6 col-md-6" key={index}>
                                <div className="sp-vm-card">

                                    <div className="sp-vm-icon">
                                        <i className={item.icon} aria-hidden="true"></i>
                                    </div>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
            {/* vision end */}

            {/* manufacturing start */}

            <section className="manufacturing py-5">

                <div className="container-xl">

                    <div className="row align-items-center gy-5 gx-lg-5">

                        {/* ================= LEFT CONTENT ================= */}

                        <div className="col-lg-6">
                            <div class="sub-tag d-inline-flex align-items-center gap-2 mb-3 text-uppercase" data-aos="fade-right"><span></span>Our Manufacturing & Production</div>


                            <h2 className="heading mb-4" data-aos="fade-right">
                                Precision in Production.
                                Quality in Every Box.
                            </h2>

                            <p className="manufacturing-text" data-aos="fade-up">
                                Since 2005, Sunpack Industries has been
                                manufacturing and supplying quality packaging
                                boxes for diverse commercial, retail and
                                industrial requirements.
                            </p>

                            <p className="manufacturing-text" data-aos="fade-up">
                                Our manufacturing approach focuses on suitable
                                material selection, accurate box construction,
                                attractive printing and careful finishing.
                                Our product range includes printed packaging
                                boxes, printed carton boxes, plain packaging
                                boxes, corrugated boxes and customized
                                packaging solutions.
                            </p>

                            <p className="manufacturing-text" data-aos="fade-up">
                                From production and assembly to organized
                                warehousing and dispatch, we focus on maintaining
                                product quality and reliable supply to businesses
                                across India.
                            </p>

                            {/* Manufacturing Highlights */}

                            <div className="row row-cols-2 row-cols-sm-4 g-3 my-4">

                                {manfeatures.map((item) => (

                                    <div className="col" key={item.title} data-aos="zoom-in">

                                        <div className="manufacturing-feature">

                                            <div className="manufacturing-icon d-flex align-items-center justify-content-center rounded-3 mb-3">

                                                <i className={`fa-solid ${item.icon}`}></i>

                                            </div>

                                            <h3 className="mb-0">
                                                {item.title}
                                            </h3>

                                        </div>

                                    </div>

                                ))}

                            </div>



                        </div>

                        {/* ================= RIGHT IMAGE ================= */}

                        <div className="col-lg-6">

                            <div className="manufacturing-image-wrap position-relative">

                                {/* Main Manufacturing Image */}

                                <img
                                    src="/img/manu.png"
                                    alt="Corrugated cardboard packaging box manufacturing and production"
                                    className="manufacturing-image w-100 d-block rounded-4"
                                    loading="lazy"
                                />

                                {/* Small Circular Image */}

                                <div className="manufacturing-small rounded-circle overflow-hidden">

                                    <img
                                        src="/img/manu2.png"
                                        alt="Corrugated cardboard sheets used for packaging boxes"
                                        className="w-100 h-100 object-fit-cover"
                                        loading="lazy"
                                    />

                                </div>

                                {/* Establishment Card */}



                            </div>

                        </div>

                    </div>

                    {/* ================= PRODUCTION PROCESS ================= */}

                    <div className="manufacturing-process rounded-4 p-4 p-lg-5 mt-5" data-aos="zoom-in">

                        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 gy-4">

                            {process.map((item) => (

                                <div className="col" key={item.title}>

                                    <div className="process-item text-center h-100 px-lg-3">

                                        <i className={`fa-solid ${item.icon} mb-3`}></i>

                                        <h3 className="mb-2">
                                            {item.title}
                                        </h3>

                                        <p className="mb-0">
                                            {item.description}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

            {/* manufacturing end */}
        </>
    )
}

export default About
