import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, A11y } from "swiper/modules";
import Map from '../component/Map'
import FaqSection from '../component/FaqSection'


const galleryColumns = [
    [
        {
            id: 1,
            name: "Rectangular Corrugated Packaging Box",
            image: "/img/gal1.png",
            size: "gallery-small",
            color: "gallery-lavender"
        },
        {
            id: 2,
            name: "Printed Corrugated Gift Box",
            image: "/img/gal2.png",
            size: "gallery-large",
            color: "gallery-peach"
        }
    ],
    [
        {
            id: 3,
            name: "Tall Corrugated Packaging Box",
            image: "/img/gal3.png",
            size: "gallery-large",
            color: "gallery-pink"
        },
        {
            id: 4,
            name: "Printed Fruit Packaging Box",
            image: "/img/gal4.png",
            size: "gallery-small",
            color: "gallery-grey"
        }
    ],
    [
        {
            id: 5,
            name: "Customized Printed Mailer Box",
            image: "/img/gal5.png",
            size: "gallery-medium",
            color: "gallery-peach"
        },
        {
            id: 6,
            name: "Wi-Fi Router Packaging Box",
            image: "/img/gal6.png",
            size: "gallery-medium",
            color: "gallery-purple"
        }
    ],
    [
        {
            id: 7,
            name: "Customized Set-Top Box Packaging",
            image: "/img/gal7.png",
            size: "gallery-short",
            color: "gallery-lavender"
        },
        {
            id: 8,
            name: "Plain Corrugated Packaging Box",
            image: "/img/gal8.png",
            size: "gallery-tall",
            color: "gallery-peach"
        }
    ]
];

const features = [
    {
        icon: "fa-industry",
        title: "Experience Since 2005",
        description:
            "Years of expertise in manufacturing and supplying quality packaging boxes for diverse business requirements."
    },
    {
        icon: "fa-shield-halved",
        title: "Quality Packaging",
        description:
            "Carefully manufactured packaging boxes designed for dependable performance and product protection."
    },
    {
        icon: "fa-boxes-stacked",
        title: "Wide Product Range",
        description:
            "A comprehensive range of printed packaging boxes, plain boxes, corrugated boxes and printed cartons."
    },
    {
        icon: "fa-sliders",
        title: "Customized Solutions",
        description:
            "Customized packaging solutions suited to different product sizes, designs and branding requirements."
    },
    {
        icon: "fa-warehouse",
        title: "Organized Warehousing",
        description:
            "Careful assembly, handling and proper storage of finished packaging products before shipment."
    },
    {
        icon: "fa-truck-fast",
        title: "Reliable Distribution",
        description:
            "A widespread distribution network that helps us supply packaging products across different regions of India."
    },
    {
        icon: "fa-box-open",
        title: "Product Protection",
        description:
            "Functional packaging solutions designed to support safe product storage, handling and transportation."
    },
    {
        icon: "fa-palette",
        title: "Attractive Presentation",
        description:
            "Professionally designed printed packaging that complements your products and strengthens brand presentation."
    },
    {
        icon: "fa-handshake",
        title: "Customer-Focused Approach",
        description:
            "A commitment to understanding business requirements and providing suitable packaging solutions."
    }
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

const testimonials = [
    {
        id: 1,
        name: "Rajesh Sharma",
        designation: "Packaging Distributor",
        rating: 5,
        review:
            "Sunpack Industries offers a great range of corrugated and printed packaging boxes. Their packaging solutions are durable, practical, and suitable for our business requirements.",
    },
    {
        id: 2,
        name: "Amit Gupta",
        designation: "FMCG Manufacturer",
        rating: 5,
        review:
            "We appreciate the quality and finishing of their customized packaging boxes. The team understands our packaging requirements and provides suitable solutions.",
    },
    {
        id: 3,
        name: "Vikram Malhotra",
        designation: "Wholesale Supplier",
        rating: 5,
        review:
            "Their corrugated packaging boxes provide excellent strength and protection for product storage and transportation. A reliable choice for bulk packaging requirements.",
    },
    {
        id: 4,
        name: "Neha Agarwal",
        designation: "Business Owner",
        rating: 5,
        review:
            "Sunpack Industries provides professional packaging solutions with attractive printing, quality materials, and attention to detail. We are satisfied with their product range.",
    },
];

import "swiper/css";
import "swiper/css/free-mode";
import {
    Autoplay,
    Pagination,
    EffectFade,

} from "swiper/modules";

import "swiper/css/pagination";
import "swiper/css/effect-fade";

const products = [

    {
        id: 2,
        name: "Fruit Valley Packaging Box",
        image: "/img/Printed-Packaging/1.png",
        description:
            "Attractive printed fruit packaging boxes designed for convenient handling, storage and fresh fruit presentation.",
        link: "/printed-packaging-box"
    },
    {
        id: 3,
        name: "Airtel Printed Packaging Box",
        image: "/img/Printed-Packaging/2.png",
        description:
            "Durable printed packaging box designed for secure electronic product packaging, convenient handling and professional brand presentation.",
        link: "/printed-packaging-box"
    },

    {
        id: 4,
        name: "Corrugated Paper Carton Box",
        image: "/img/Printed-Carton/1.png",
        description:
            "Durable corrugated carton boxes with internal partitions for organized storage and protection of individual products.",
        link: "/printed-carton-box"
    },
    {
        id: 5,
        name: "Brown Paper Printed Carton Box",
        image: "/img/Printed-Carton/2.png",
        description:
            "Stylish kraft paper carton boxes featuring decorative floral cutouts and a convenient carry-handle design.",
        link: "/printed-carton-box"
    },
    {
        id: 6,
        name: "Rectangular Plain Packaging Box",
        image: "/img/Plain-Packaging/1.png",
        description:
            "Versatile rectangular cardboard boxes designed for everyday packaging, product storage and transportation.",
        link: "/plain-packaging-box"
    },
    {
        id: 7,
        name: "Brown Plain Packaging Box",
        image: "/img/Plain-Packaging/2.png",
        description:
            "Sturdy brown packaging boxes designed for dependable product protection, bulk storage and transportation.",
        link: "/plain-packaging-box"
    },
    {
        id: 8,
        name: "Fruit Packaging Printed Corrugated Box",
        image: "/img/Corrugated/1.png",
        description:
            "Printed corrugated fruit boxes featuring vibrant graphics and convenient handles for fruit packaging and distribution.",
        link: "/corrugated-boxes"
    },
    {
        id: 9,
        name: "Plain Corrugated Box",
        image: "/img/Corrugated/2.png",
        description:
            "Practical plain corrugated boxes in various sizes for retail, commercial and industrial packaging requirements.",
        link: "/corrugated-boxes"
    },
    {
        id: 10,
        name: "Customized Floral Printed Gift Box",
        image: "/img/Customized/1.png",
        description:
            "Elegant customized gift boxes featuring premium floral artwork and a refined finish for memorable product presentation.",
        link: "/customized-boxes"
    }
];

const marqueeItems = [
    "Custom Packaging Solutions",
    "Premium Quality Printing",
    "Printed & Plain Packaging Boxes",
    "Durable Corrugated Boxes",
    "Manufacturer & Supplier",
    "Trusted Since 2005"
];


const categories = [
    {
        name: "Printed Packaging Box",
        image: "/img/cat1.png",
        link: "/printed-packaging-box"
    },
    {
        name: "Printed Carton Box",
        image: "/img/cat2.png",
        link: "/printed-carton-box"
    },
    {
        name: "Plain Packaging Box",
        image: "/img/cat3.png",
        link: "/plain-packaging-box"
    },
    {
        name: " Plain Carton Box",
        image: "/img/cat6.png",
        link: "/plain-carton-box"
    },
    {
        name: "Corrugated Boxes",
        image: "/img/cat4.png",
        link: "/corrugated-boxes"
    },
    {
        name: " Customized Boxes",
        image: "/img/cat5.png",
        link: "/customized-boxes"
    },



];


const slides = [
    {
        id: 1,
        image: "/img/banner1.png",
        image2: "/img/banner1short.png",

        alt: "Sunpack Industries Premium Packaging Solutions"
    },
    {
        id: 2,
        image: "/img/banner2.png",
        image2: "/img/banner2short.png",

        alt: "Sunpack Industries Quality Packaging Boxes"
    },
    {
        id: 3,
        image: "/img/banner3.png",
        image2: "/img/banner3short.png",

        alt: "Sunpack Industries Packaging Manufacturer and Supplier"
    }
];


const Home = () => {
    return (
        <>
            {/* hero start */}
            <section
                className="hero hero1"
                aria-label="Sunpack Industries Featured Banners"
            >
                <Swiper
                    modules={[
                        Autoplay,
                        Pagination,
                        EffectFade,
                        A11y
                    ]}

                    slidesPerView={1}

                    loop={true}

                    speed={1000}

                    effect="fade"

                    fadeEffect={{
                        crossFade: true
                    }}

                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}

                    pagination={{
                        clickable: true
                    }}

                    grabCursor={true}

                    className="hero-slider"
                >

                    {slides.map((slide, index) => (

                        <SwiperSlide key={slide.id}>

                            <div className="hero-slide">

                                <img
                                    src={slide.image}
                                    alt={slide.alt}
                                    className="hero-banner w-100 d-block"

                                    loading={
                                        index === 0
                                            ? "eager"
                                            : "lazy"
                                    }

                                    fetchPriority={
                                        index === 0
                                            ? "high"
                                            : "auto"
                                    }
                                />

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </section>

            <section
                className="hero hero2"
                aria-label="Sunpack Industries Featured Banners"
            >
                <Swiper
                    modules={[
                        Autoplay,
                        Pagination,
                        EffectFade,
                        A11y
                    ]}

                    slidesPerView={1}

                    loop={true}

                    speed={1000}

                    effect="fade"

                    fadeEffect={{
                        crossFade: true
                    }}

                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}

                    pagination={{
                        clickable: true
                    }}

                    grabCursor={true}

                    className="hero-slider"
                >

                    {slides.map((slide, index) => (

                        <SwiperSlide key={slide.id}>

                            <div className="hero-slide">

                                <img
                                    src={slide.image2}
                                    alt={slide.alt}
                                    className="hero-banner w-100 d-block"

                                    loading={
                                        index === 0
                                            ? "eager"
                                            : "lazy"
                                    }

                                    fetchPriority={
                                        index === 0
                                            ? "high"
                                            : "auto"
                                    }
                                />

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </section>
            {/* hero end */}

            {/* marquee start */}
            <section
                className="marquee"
                aria-label="Sunpack Industries Company Highlights"
            >

                <div className="marquee-track">

                    {[0, 1].map((group) => (

                        <div
                            className="marquee-group"
                            key={group}
                            aria-hidden={group === 1 ? true : undefined}
                        >

                            {marqueeItems.map((item, index) => (

                                <div
                                    className="marquee-item"
                                    key={index}
                                >

                                    <span className="marquee-text">
                                        {item}
                                    </span>

                                    <span
                                        className="marquee-icon"
                                        aria-hidden="true"
                                    >
                                        <i className="fa-solid fa-asterisk"></i>
                                    </span>

                                </div>

                            ))}

                        </div>

                    ))}

                </div>

            </section>
            {/* marquee end */}


            {/* prod-cate start */}
            <section className="product-category py-5 " data-aos="fade-up">

                <div className="container-xl">

                    {/* Section Heading */}

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">

                        <h2 className="heading mb-0">
                            Explore Our Packaging Categories
                        </h2>

                        {/* <Link
                            to="/"
                            className="main-btn dark"
                        >
                            View All Products
                            <i className="fa-solid fa-chevron-right"></i>
                        </Link> */}

                    </div>

                    {/* Product Category Grid */}

                    <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 gy-5 gx-3">

                        {categories.map((item) => (

                            <div className="col" key={item.link} >

                                <Link
                                    to={item.link}
                                    className="category-item d-flex flex-column align-items-center text-center text-decoration-none"
                                >

                                    <div className="category-image rounded-circle overflow-hidden mb-2">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-100 h-100 object-fit-cover"
                                            loading="lazy"
                                            data-aos="zoom-in"
                                        />

                                    </div>

                                    <h3 className="category-name mb-0">
                                        {item.name}
                                    </h3>

                                </Link>

                            </div>

                        ))}

                    </div>

                </div>

            </section>
            {/* prod-cat end */}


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
                                        to="/about"
                                        className="main-btn dark"
                                    >

                                        More About Us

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


            {/* product-sec start */}
            <section className="popular-products py-5">

                {/* ================= SECTION HEADER ================= */}

                <div className="container-xl">

                    <div className="product-header d-flex align-items-center flex-wrap gap-3 mb-5">

                        <h2 className="product-heading mb-0">
                            Our most popular products
                        </h2>

                        <div className="product-divider d-none d-xl-block"></div>

                        <p className="product-intro mb-0">
                            Discover quality packaging products
                            for your business.
                        </p>

                        <Link
                            to="/products"
                            className="product-view-all"
                        >
                            View All Products

                            <i className="fa-solid fa-chevron-right"></i>
                        </Link>

                    </div>

                </div>

                {/* ================= PRODUCT SLIDER ================= */}

                <div className="product-slider-wrap">

                    <Swiper
                        modules={[FreeMode, A11y]}

                        slidesPerView={1.2}

                        spaceBetween={15}

                        speed={700}

                        grabCursor={true}

                        freeMode={{
                            enabled: true,
                            momentum: true
                        }}

                        breakpoints={{
                            480: {
                                slidesPerView: 1.8,
                                spaceBetween: 16
                            },

                            576: {
                                slidesPerView: 2.2,
                                spaceBetween: 18
                            },

                            768: {
                                slidesPerView: 2.7,
                                spaceBetween: 20
                            },

                            992: {
                                slidesPerView: 3.3,
                                spaceBetween: 20
                            },

                            1200: {
                                slidesPerView: 4,
                                spaceBetween: 22
                            },

                            1400: {
                                slidesPerView: 4.2,
                                spaceBetween: 24
                            }
                        }}

                        className="product-slider"
                    >

                        {products.map((item) => (

                            <SwiperSlide key={item.id}>

                                <article className="product-card h-100">

                                    {/* ================= PRODUCT IMAGE ================= */}

                                    <div className="product-image">

                                        <Link
                                            to={item.link}
                                            className="d-block w-100 "
                                        >

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                loading="lazy"
                                            />

                                        </Link>




                                    </div>

                                    {/* ================= PRODUCT CONTENT ================= */}

                                    <div className="product-content">

                                        <Link
                                            to={item.link}
                                            className="product-name"
                                        >
                                            <h3>{item.name}</h3>
                                        </Link>

                                        <p className="product-description">
                                            {item.description}
                                        </p>
                                        <div className="product-bottom d-flex align-items-center justify-content-between gap-2">

                                            <a
                                                href={`https://wa.me/919311662622?text=${encodeURIComponent(
                                                    `Hello Sunpack Industries, I am interested in ${item.name}. Please share the price and product details.`
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="product-enquiry"
                                            >
                                                <i className="fa-brands fa-whatsapp"></i>
                                                Enquire Now
                                            </a>

                                            <Link
                                                to={item.link}
                                                className="product-arrow"
                                                aria-label={`View more about ${item.name}`}
                                            >
                                                View More
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                </div>

            </section>
            {/* product-sec end */}

            {/* why-choose start */}
            <section className="why-choose py-5">

                <div className="container-xl">

                    {/* ================= SECTION HEADING ================= */}

                    <div className="text-center mb-5">

                        <span className="sub-tag d-inline-block mb-2" data-aos="fade-up">
                            <span></span>
                            WHY CHOOSE SUNPACK INDUSTRIES
                        </span>

                        <h2 className="heading mb-3" data-aos="fade-up">
                            Quality Packaging. Dependable Solutions.
                        </h2>

                        <p className="why-intro mx-auto mb-0" data-aos="fade-up">
                            Since 2005, Sunpack Industries has been delivering
                            reliable packaging solutions with manufacturing
                            expertise, a focus on quality and a widespread
                            distribution network.
                        </p>

                        <div className="why-line mx-auto mt-4"></div>

                    </div>

                    {/* ================= FEATURES ================= */}

                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

                        {features.map((item, index) => (

                            <div className="col" key={index} data-aos="fade-up">

                                <div className="why-card h-100 p-4 rounded-3">

                                    <div className="d-flex align-items-start gap-3">

                                        <div className="why-icon d-flex align-items-center justify-content-center flex-shrink-0 rounded-3">

                                            <i className={`fa-solid ${item.icon}`}></i>

                                        </div>

                                        <div>

                                            <h3 className="why-title mb-2">
                                                {item.title}
                                            </h3>

                                            <p className="why-description mb-0">
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>
            {/* why-choose end */}

            {/* gallery start */}
            <section className="gallery-section py-5">

                <div className="container px-3 px-lg-4">

                    {/* ================= HEADING ================= */}

                    <div className="text-center mb-5">

                        <div className="sub-tag d-inline-flex align-items-center gap-2 mb-3">

                            <span></span>

                            Our Packaging Gallery

                        </div>


                        <h2 className="heading mb-3">
                            Packaging Crafted to Impress
                        </h2>

                        {/* <p className="gallery-intro mx-auto mb-0">
                            Explore our collection of printed cartons,
                            corrugated boxes, plain packaging and customized
                            packaging solutions designed for diverse
                            business requirements.
                        </p> */}

                    </div>

                    {/* ================= GALLERY GRID ================= */}

                    <div className="row g-3">

                        {galleryColumns.map((column, columnIndex) => (

                            <div
                                className="col-6 col-lg-3"
                                key={columnIndex}
                            >

                                <div className="gallery-column d-flex flex-column gap-3 h-100" data-aos="zoom-in">

                                    {column.map((item) => (

                                        <figure
                                            key={item.id}
                                            className={`gallery-card ${item.size} ${item.color} rounded-4 overflow-hidden position-relative d-flex flex-column mb-0`}
                                        >

                                            {/* Product Image */}

                                            <div className="gallery-image flex-grow-1 overflow-hidden">

                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-100 h-100 d-block"
                                                    loading="lazy"
                                                />

                                            </div>

                                            {/* Product Name */}

                                            <figcaption className="gallery-name text-center px-3 py-3">

                                                {item.name}

                                            </figcaption>

                                        </figure>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>
            {/* gallery end */}

            <FaqSection />


            {/* ================= TESTIMONIAL SECTION ================= */}
            <section className="home-testimonial-section py-lg-5 py-4">
                <div className="container py-lg-4">

                    {/* Global Heading */}
                    <div className="text-center mb-5">

                        <div className="sub-tag d-inline-flex align-items-center gap-2 mb-3">

                            <span></span>

                            Customer Feedback

                        </div>


                        <h2 className="heading mb-3">
                            What Our Customers Say
                        </h2>


                        <p className="home-testimonial-intro mx-auto mt-3 mb-0">
                            We value the trust of our customers and focus on
                            understanding their welding and industrial
                            safety product requirements.
                        </p>
                    </div>

                    {/* Testimonial Swiper */}
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        slidesPerView={1}
                        spaceBetween={24}
                        speed={700}
                        grabCursor={true}
                        autoplay={{
                            delay: 4500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        pagination={{
                            clickable: true,
                            el: ".home-testimonial-pagination",
                        }}
                        breakpoints={{
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1200: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        className="home-testimonial-slider"
                    >

                        {testimonials.map((item) => (
                            <SwiperSlide key={item.id}>

                                <div className="home-testimonial-card h-100">

                                    {/* Rating */}
                                    <div className="home-testimonial-rating mb-3">
                                        {Array.from({ length: item.rating }).map((_, index) => (
                                            <i
                                                key={index}
                                                className="fa-solid fa-star"
                                            ></i>
                                        ))}
                                    </div>

                                    {/* Review */}
                                    <p className="home-testimonial-review">
                                        "{item.review}"
                                    </p>

                                    {/* Customer Information */}
                                    <div className="home-testimonial-user d-flex align-items-center gap-3 mt-auto">

                                        <div className="home-testimonial-avatar">
                                            <i className="fa-regular fa-user"></i>
                                        </div>

                                        <div>
                                            <h5 className="mb-1">
                                                {item.name}
                                            </h5>

                                            <span>
                                                {item.designation}
                                            </span>
                                        </div>

                                    </div>

                                </div>

                            </SwiperSlide>
                        ))}

                    </Swiper>

                    {/* Pagination */}
                    <div className="home-testimonial-pagination"></div>

                </div>
            </section>
            {/* ================= TESTIMONIAL SECTION END ================= */}

        

            {/* map start */}
            <Map />
            {/* map end */}

        </>
    )
}

export default Home
