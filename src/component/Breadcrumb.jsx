
import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({
    title = "Contact Us",
    backgroundImage = "/img/breadcrumb2.png",
}) => {
    return (
        <section
            className="breadcrumb"
            style={{
                backgroundImage: `url("${backgroundImage}")`,
            }}
        >
            <div className="container breadcrumb-container">
                <div className="breadcrumb-content">




                    <h1 className="breadcrumb-title">
                        {title}
                    </h1>

                    <nav
                        className="breadcrumb-nav"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/">
                            <i className="fa-solid fa-house" aria-hidden="true"></i>
                            Home
                        </Link>

                        <i className="fa-solid fa-chevron-right breadcrumb-arrow" aria-hidden="true"></i>

                        <span aria-current="page">
                            {title}
                        </span>
                    </nav>

                </div>
            </div>

            <div className="breadcrumb-decoration" aria-hidden="true"></div>
        </section>
    );
};

export default Breadcrumb;
