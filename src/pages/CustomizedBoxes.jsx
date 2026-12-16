
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const CustomizedBoxes = () => {
    return (
        <>

            <Helmet>
                <title>Customized Boxes - Sunpack Industries</title>
            </Helmet>

            <CategoryPage
                category="customized-boxes"
                title="Customized Boxes"
                heading="Customized Boxes"

                description="Sunpack Industries is a trusted manufacturer and supplier of customized boxes in New Delhi, India, since 2005. We offer customized packaging solutions designed to meet specific business and product requirements. Available in various sizes, shapes, styles and printing options, our boxes provide reliable product protection and attractive brand presentation. With a focus on quality materials, durable construction and neat finishing, we deliver practical packaging solutions suitable for industrial, commercial and retail applications."

            >


            </CategoryPage>
        </>

    );
};

export default CustomizedBoxes;
