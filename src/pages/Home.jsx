import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, A11y } from "swiper/modules";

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
        id: 1,
        name: "Customized Tube Light Packaging Box",
        image: "/img/Printed/1.png",
        description:
            "Custom printed packaging boxes designed for secure storage and attractive presentation of tube lights and LED battens.",
        link: "/customized-tube-light-packaging-box"
    },
    {
        id: 2,
        name: "Handkerchief Packaging Box",
        image: "/img/Printed/2.png",
        description:
            "Premium window-style packaging boxes designed to showcase handkerchiefs with an elegant retail presentation.",
        link: "/handkerchief-packaging-box"
    },
    {
        id: 3,
        name: "Fruit Valley Packaging Box",
        image: "/img/Printed/3.png",
        description:
            "Attractive printed fruit packaging boxes designed for convenient handling, storage and fresh fruit presentation.",
        link: "/fruit-valley-packaging-box"
    },
    {
        id: 4,
        name: "Corrugated Paper Carton Box",
        image: "/img/carton/1.png",
        description:
            "Durable corrugated carton boxes with internal partitions for organized storage and protection of individual products.",
        link: "/corrugated-paper-carton-box"
    },
    {
        id: 5,
        name: "Brown Paper Printed Carton Box",
        image: "/img/carton/2.png",
        description:
            "Stylish kraft paper carton boxes featuring decorative floral cutouts and a convenient carry-handle design.",
        link: "/brown-paper-printed-carton-box"
    },
    {
        id: 6,
        name: "Rectangular Plain Packaging Box",
        image: "/img/plain/1.png",
        description:
            "Versatile rectangular cardboard boxes designed for everyday packaging, product storage and transportation.",
        link: "/rectangular-plain-packaging-box"
    },
    {
        id: 7,
        name: "Brown Plain Packaging Box",
        image: "/img/plain/2.png",
        description:
            "Sturdy brown packaging boxes designed for dependable product protection, bulk storage and transportation.",
        link: "/brown-plain-packaging-box"
    },
    {
        id: 8,
        name: "Fruit Packaging Printed Corrugated Box",
        image: "/img/Corrugated/1.png",
        description:
            "Printed corrugated fruit boxes featuring vibrant graphics and convenient handles for fruit packaging and distribution.",
        link: "/fruit-packaging-printed-corrugated-box"
    },
    {
        id: 9,
        name: "Plain Corrugated Box",
        image: "/img/Corrugated/2.png",
        description:
            "Practical plain corrugated boxes in various sizes for retail, commercial and industrial packaging requirements.",
        link: "/plain-corrugated-box"
    },
    {
        id: 10,
        name: "Customized Floral Printed Gift Box",
        image: "/img/cus/1.png",
        description:
            "Elegant customized gift boxes featuring premium floral artwork and a refined finish for memorable product presentation.",
        link: "/customized-floral-printed-gift-box"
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
        link: "/"
    },
    {
        name: "Printed Carton Box",
        image: "/img/cat2.png",

        link: "/"
    },
    {
        name: "Plain Packaging Box",
        image: "/img/cat3.png",

        link: "/"
    },
    {
        name: "Corrugated Boxes",
        image: "/img/cat4.png",

        link: "/"
    },
    {
        name: " Customized Gift Boxes",
        image: "/img/cat5.png",

        link: "/"
    },
    
];


const slides = [
    {
        id: 1,
        image: "/img/banner1.png",
        alt: "Sunpack Industries Premium Packaging Solutions"
    },
    {
        id: 2,
        image: "/img/banner1.png",
        alt: "Sunpack Industries Quality Packaging Boxes"
    },
    {
        id: 3,
        image: "/img/banner1.png",
        alt: "Sunpack Industries Packaging Manufacturer and Supplier"
    }
];


const Home = () => {
    return (
        <>
            {/* hero start */}
            <section
                className="hero"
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
            <section className="product-category py-5">

                <div className="container-xl">

                    {/* Section Heading */}

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">

                        <h2 className="heading mb-0">
                            Explore Our Packaging Categories
                        </h2>

                        <Link
                            to="/"
                            className="main-btn dark"
                        >
                            View All Products
                            <i className="fa-solid fa-chevron-right"></i>
                        </Link>

                    </div>

                    {/* Product Category Grid */}

                    <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 gy-5 gx-3">

                        {categories.map((item) => (

                            <div className="col" key={item.link}>

                                <Link
                                    to={item.link}
                                    className="category-item d-flex flex-column align-items-center text-center text-decoration-none"
                                >

                                    <div className="category-image rounded-circle overflow-hidden mb-4">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-100 h-100 object-fit-cover"
                                            loading="lazy"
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

                            <div className="about-image-wrap position-relative">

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

                                <div className="about-year">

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

                                <div className="sub-tag d-inline-flex align-items-center gap-2 mb-3">

                                    <span></span>

                                    ABOUT SUNPACK INDUSTRIES

                                </div>

                                <h2 className="heading mb-4">

                                    Packaging Excellence,
                                    <br className="d-none d-xl-block" />

                                    <span>Built on Trust.</span>

                                </h2>

                                <p className="about-description">

                                    Established in 2005, <strong>Sunpack Industries</strong> is
                                    a manufacturer and supplier of quality packaging
                                    boxes in India, offering dependable packaging
                                    solutions for diverse commercial, retail and
                                    industrial requirements.

                                </p>

                                <p className="about-description">

                                    Our product range includes printed packaging boxes,
                                    printed carton boxes, plain packaging boxes,
                                    corrugated boxes and customized packaging solutions.
                                    We focus on delivering packaging that combines
                                    functionality, product protection and professional
                                    presentation.

                                </p>

                                <p className="about-description">

                                    With careful manufacturing, organized warehousing
                                    and a widespread distribution network, we strive
                                    to meet the packaging requirements of businesses
                                    across India.

                                </p>


                                {/* ================= BUTTON ================= */}

                                <div className="d-flex align-items-center flex-wrap gap-4 pt-2">

                                    <Link
                                        to="/about"
                                        className="main-btn dark"
                                    >

                                        More About Us

                                        <i className="fa-solid fa-arrow-right"></i>

                                    </Link>

                                    <div className="about-trust">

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

                                            <Link
                                                to={item.link}
                                                className="product-arrow"
                                                aria-label={`Explore ${item.name}`}
                                            >

                                                <i className="fa-solid fa-arrow-right"></i>

                                            </Link>
                                            <Link
                                                to={`/contact?product=${encodeURIComponent(item.name)}`}
                                                className="product-enquiry"
                                            >

                                                <i className="fa-regular fa-envelope"></i>

                                                Request a Quote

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

        </>
    )
}

export default Home
