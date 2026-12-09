import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const products = [
    {
        name: "Handkerchief Packaging Box",
        link: "/handkerchief-packaging-box",
        icon: "fa-box"
    },
    {
        name: "Brown Plain Packaging Box",
        link: "/brown-plain-packaging-box",
        icon: "fa-box-open"
    }
];

const Navbar = () => {

    const location = useLocation();
    const headerRef = useRef(null);

    const [menuOpen, setMenuOpen] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);

    const handleNavClick = () => {
        setProductsOpen(false);
        setMenuOpen(false);
    };

    // Close navigation on route change
    useEffect(() => {
        handleNavClick();
    }, [location.pathname, location.search, location.hash]);

    // Close navigation on outside click and Escape
    useEffect(() => {

        const handleOutsideClick = (event) => {
            if (
                headerRef.current &&
                !headerRef.current.contains(event.target)
            ) {
                handleNavClick();
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                handleNavClick();
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };

    }, []);

    const productActive = products.some(
        (item) => location.pathname === item.link
    );

    return (
        <header className="header" ref={headerRef}>

            {/* ================= TOP BAR ================= */}

            <div className="topbar d-none">
                <div className="container-xl">

                    <div className="topbar-inner">

                        <div className="topbar-item">
                            <i className="fa-solid fa-industry"></i>
                            <span>Manufacturer & Supplier</span>
                        </div>

                        <div className="topbar-center">
                            Quality Packaging. Reliable Solutions.
                        </div>

                        <div className="topbar-item">
                            <i className="fa-regular fa-calendar-check"></i>
                            <span>Established in 2005</span>
                        </div>

                    </div>

                </div>
            </div>

            {/* ================= MAIN NAVBAR ================= */}

            <nav className="navbar navbar-expand-lg">
                <div className="container-xl">

                    {/* Brand Logo */}


                    <Link
                        className="navbar-brand"
                        to="/"
                        onClick={handleNavClick}
                    >
                        <img
                            src="/img/logo.jpg"
                            alt="Sunpack Industries Logo"
                            className="navbar-logo"
                        />

                        <div className="brand-content">

                            <span className="brand-name">
                                SUNPACK
                            </span>

                            <span className="brand-tagline">
                                INDUSTRIES
                            </span>

                        </div>

                    </Link>
                    {/* Mobile Toggle */}

                    <button
                        className="navbar-toggler border-0 shadow-none"
                        type="button"
                        onClick={() => {
                            setMenuOpen((prev) => !prev);
                            setProductsOpen(false);
                        }}
                        aria-controls="headerNavbar"
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation"
                    >
                        <i
                            className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"
                                } menu-icon`}
                        ></i>
                    </button>

                    {/* Navigation Menu */}

                    <div
                        className={`collapse navbar-collapse ${menuOpen ? "show" : ""
                            }`}
                        id="headerNavbar"
                    >

                        <ul className="navbar-nav ms-auto align-items-lg-center">

                            {/* Home */}

                            <li className="nav-item">
                                <NavLink
                                    className="nav-link"
                                    to="/"
                                    end
                                    onClick={handleNavClick}
                                >
                                    Home
                                </NavLink>
                            </li>

                            {/* About */}

                            <li className="nav-item">
                                <NavLink
                                    className="nav-link"
                                    to="/about"
                                    onClick={handleNavClick}
                                >
                                    About Us
                                </NavLink>
                            </li>

                            {/* Products Mega Dropdown */}

                            <li className="nav-item dropdown mega-dropdown">

                                <button
                                    type="button"
                                    className={`nav-link products-toggle ${productsOpen ? "opened" : ""
                                        } ${productActive ? "active" : ""
                                        }`}
                                    onClick={() => {
                                        setProductsOpen((prev) => !prev);
                                    }}
                                    aria-expanded={productsOpen}
                                    aria-controls="productsMenu"
                                >
                                    Our Products

                                    <i className="fa-solid fa-chevron-down"></i>
                                </button>

                                <div
                                    id="productsMenu"
                                    className={`dropdown-menu mega-menu ${productsOpen ? "show" : ""
                                        }`}
                                >

                                    {/* Dropdown Header */}

                                    <div className="mega-heading">

                                        <div>
                                            <span className="mega-subtitle">
                                                OUR PRODUCT RANGE
                                            </span>

                                            <h4>Explore Packaging Solutions</h4>

                                            <p>
                                                Dependable packaging for diverse
                                                business requirements.
                                            </p>
                                        </div>

                                        <div className="mega-heading-icon">
                                            <i className="fa-solid fa-boxes-stacked"></i>
                                        </div>

                                    </div>

                                    {/* Products Grid */}

                                    <div className="mega-menu-inner">

                                        <div className="mega-grid">

                                            {products.map((item) => (

                                                <NavLink
                                                    key={item.link}
                                                    to={item.link}
                                                    className="mega-item"
                                                    onClick={handleNavClick}
                                                >

                                                    <span className="mega-item-icon">
                                                        <i
                                                            className={`fa-solid ${item.icon}`}
                                                        ></i>
                                                    </span>

                                                    <span className="mega-item-name">
                                                        {item.name}
                                                    </span>

                                                    <i className="fa-solid fa-arrow-up-right-from-square mega-arrow"></i>

                                                </NavLink>

                                            ))}

                                        </div>

                                    </div>

                                </div>

                            </li>

                            {/* Contact */}

                            <li className="nav-item">
                                <NavLink
                                    className="nav-link"
                                    to="/contact"
                                    onClick={handleNavClick}
                                >
                                    Contact Us
                                </NavLink>
                            </li>

                            {/* CTA Button */}

                            <li className="nav-item header-action">

                                <Link
                                    className="header-btn"
                                    to="/contact"
                                    href="tel:+919311662622"
                                >
                                    {/* <span className="header-btn-icon">
                                        <i className="fa-solid fa-arrow-right"></i>
                                    </span> */}
                                    <i className="fa-solid fa-phone-volume fa-beat"></i>
                                    +91-9311662622

                                   

                                </Link>

                            </li>

                        </ul>

                    </div>

                </div>
            </nav>

        </header>
    );
};

export default Navbar;