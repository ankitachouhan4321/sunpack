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
        name: "Handkerchief Packaging Box",
        image: "/img/hero.png",
        description:
            "Quality packaging boxes designed for attractive and professional product presentation.",
        link: "/handkerchief-packaging-box"
    },
    {
        id: 2,
        name: "Brown Plain Packaging Box",
        image: "/img/product2.webp",
        description:
            "Simple and dependable packaging boxes for everyday business requirements.",
        link: "/brown-plain-packaging-box"
    },
    {
        id: 3,
        name: "Printed Packaging Box",
        image: "/img/product3.webp",
        description:
            "Attractive printed packaging for a distinctive product presentation.",
        link: "/printed-packaging-box"
    },
    {
        id: 4,
        name: "Corrugated Packaging Box",
        image: "/img/product4.webp",
        description:
            "Practical packaging solutions for storage, handling and transportation.",
        link: "/corrugated-packaging-box"
    },
    {
        id: 5,
        name: "Retail Packaging Box",
        image: "/img/product5.webp",
        description:
            "Professional packaging designed for modern retail businesses.",
        link: "/retail-packaging-box"
    },
    {
        id: 6,
        name: "Kraft Packaging Box",
        image: "/img/product6.webp",
        description:
            "Natural kraft packaging with a clean and minimal appearance.",
        link: "/kraft-packaging-box"
    },
    {
        id: 7,
        name: "Custom Packaging Box",
        image: "/img/product7.webp",
        description:
            "Explore packaging solutions for your specific business requirements.",
        link: "/custom-packaging-box"
    }
];

const marqueeItems = [
    "Manufacturer Since 2005",
    "Quality Packaging Solutions",
    "Reliable Manufacturing & Supply",
    "Wide Distribution Network",
    "Trusted Packaging Partner",
    "Organized Warehousing"
];

const categories = [
    {
        name: "Handkerchief Packaging",
        image: "/img/category1.webp",
        link: "/handkerchief-packaging-box"
    },
    {
        name: "Brown Plain Boxes",
        image: "/img/category2.webp",
        link: "/brown-plain-packaging-box"
    },
    {
        name: "Printed Packaging Boxes",
        image: "/img/category3.webp",
        link: "/printed-packaging-box"
    },
    {
        name: "Corrugated Boxes",
        image: "/img/category4.webp",
        link: "/corrugated-box"
    },
    {
        name: "Gift Packaging Boxes",
        image: "/img/category5.webp",
        link: "/gift-packaging-box"
    },
    {
        name: "Retail Packaging",
        image: "/img/category6.webp",
        link: "/retail-packaging"
    },
    {
        name: "Custom Packaging",
        image: "/img/category7.webp",
        link: "/custom-packaging"
    },
    {
        name: "Kraft Packaging Boxes",
        image: "/img/category8.webp",
        link: "/kraft-packaging-box"
    },
    {
        name: "Industrial Packaging",
        image: "/img/category9.webp",
        link: "/industrial-packaging"
    },
    {
        name: "Product Packaging",
        image: "/img/category10.webp",
        link: "/product-packaging"
    }
];





const slides = [

    {
        tag: "Trusted Manufacturer Since 2005",

        heading: [
            "Premium Packaging.",
            "Lasting Impressions."
        ],

        description:
            "Reliable packaging solutions crafted for your business needs.",

        features: [
            "Manufacturing Excellence Since 2005",
            "Quality Packaging Solutions",
            "Nationwide Distribution Network"
        ],

        image: "/img/hero.png",

        alt: "Sunpack Industries Premium Packaging Boxes",

        link: "/handkerchief-packaging-box",

        button: "Explore Products"
    },

    {
        tag: "Packaging That Makes a Difference",

        heading: [
            "Smart Packaging.",
            "Stronger Protection."
        ],

        description:
            "Dependable packaging boxes designed to protect and present your products.",

        features: [
            "Quality Packaging Materials",
            "Carefully Assembled Products",
            "Reliable Manufacturing & Supply"
        ],

        image: "/img/hero.png",

        alt: "Sunpack Industries Brown Plain Packaging Boxes",

        link: "/brown-plain-packaging-box",

        button: "Discover Now"
    },

    {
        tag: "Your Trusted Packaging Partner",

        heading: [
            "Built for Quality.",
            "Made for Business."
        ],

        description:
            "Professional packaging solutions for diverse business requirements across India.",

        features: [
            "Manufacturing & Supply Since 2005",
            "Organized Warehousing",
            "Wide Distribution Network"
        ],

        image: "/img/hero.png",

        alt: "Sunpack Industries Packaging Solutions",

        link: "/contact",

        button: "Know More"
    }

];


const Home = () => {
    return (
        <>
            {/* hero start */}
            <section
                className="hero"
                aria-label="Sunpack Industries Featured Packaging Solutions"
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

                    speed={900}

                    effect="fade"

                    fadeEffect={{
                        crossFade: true
                    }}

                    autoplay={{
                        delay: 5500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    }}

                    pagination={{
                        clickable: true
                    }}

                    className="hero-slider"

                >

                    {slides.map((slide, index) => (

                        <SwiperSlide key={index}>

                            <div className="hero-slide">

                                {/* Decorative Background */}

                                <div className="hero-pattern"></div>

                                <div className="hero-circle"></div>

                                {/* Main Content */}

                                <div className="container-xl hero-container">

                                    <div className="row align-items-center gy-4">

                                        {/* ================= LEFT CONTENT ================= */}

                                        <div className="col-lg-6">

                                            <div className="hero-content">

                                                {/* Small Tag */}

                                                <div className="hero-tag">

                                                    <span className="hero-tag-line"></span>

                                                    {slide.tag}

                                                </div>

                                                {/* Main Heading */}

                                                {index === 0 ? (

                                                    <h1 className="hero-heading">

                                                        {slide.heading[0]}

                                                        <span>
                                                            {slide.heading[1]}
                                                        </span>

                                                    </h1>

                                                ) : (

                                                    <h2 className="hero-heading">

                                                        {slide.heading[0]}

                                                        <span>
                                                            {slide.heading[1]}
                                                        </span>

                                                    </h2>

                                                )}

                                                {/* Description */}

                                                <p className="hero-description">

                                                    {slide.description}

                                                </p>

                                                {/* Features */}

                                                <ul className="hero-features">

                                                    {slide.features.map(
                                                        (feature, featureIndex) => (

                                                            <li key={featureIndex}>

                                                                <span className="hero-check">

                                                                    <i className="fa-solid fa-check"></i>

                                                                </span>

                                                                <span>{feature}</span>

                                                            </li>

                                                        )
                                                    )}

                                                </ul>

                                                {/* Global Buttons */}

                                                <div className="hero-btns">

                                                    <Link
                                                        to={slide.link}
                                                        className="main-btn"
                                                    >

                                                        {slide.button}

                                                        <i className="fa-solid fa-arrow-right"></i>

                                                    </Link>

                                                    <Link
                                                        to="/contact"
                                                        className="sec-btn"
                                                    >

                                                        Get a Quote

                                                        <i className="fa-solid fa-arrow-up-right-from-square"></i>

                                                    </Link>

                                                </div>

                                            </div>

                                        </div>

                                        {/* ================= RIGHT IMAGE ================= */}

                                        <div className="col-lg-6">

                                            <div className="hero-image">

                                                <div className="hero-image-glow"></div>

                                                <img

                                                    src={slide.image}

                                                    alt={slide.alt}

                                                    className="img-fluid"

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

                                        </div>

                                    </div>

                                </div>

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
                            to="/products"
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
            <div id="about" className=" py-lg-5 py-3">
                <div class="about container py-lg-5 py-3">
                    <div class="row">
                        <div class="col-lg-6">
                            <img src="/img/hero.png" className='img-fluid' />
                        </div>

                        <div class="col-lg-6">
                            <div class="content">
                                <div class="heading">
                                    Lorem ipsum dolor sit amet consectetur.
                                </div>
                                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Placeat, nemo sed provident quibusdam laudantium deserunt hic a quas id commodi ipsam beatae nisi qui? Nulla cum exercitationem, delectus consequatur vero modi, deserunt dolor quo ad laborum, recusandae eius sapiente veritatis adipisci! Voluptatibus soluta voluptatem nostrum quae autem aliquid unde perspiciatis.</p>

                                <p>
                                    commodi ipsam beatae nisi qui? Nulla cum exercitationem, delectus consequatur vero modi, deserunt dolor quo ad laborum, recusandae eius sapiente veritatis adipisci! Voluptatibus soluta voluptatem nostrum quae autem aliquid unde perspiciatis.
                                </p>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id ullam adipisci omnis, officia blanditiis possimus numquam nostrum iure! Qui, sequi.</p>
                                <a href='#' className='main-btn'>Read More</a>
                            </div>
                        </div>
                    

                    </div>

                </div>

            </div>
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
                                slidesPerView: 4.2,
                                spaceBetween: 22
                            },

                            1400: {
                                slidesPerView: 5,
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
                                            className="d-block w-100 h-100"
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
