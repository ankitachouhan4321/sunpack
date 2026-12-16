
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const PlainCartonBox = () => {
    return (
        <>

            <Helmet>
                <title>Plain Carton Box - Sunpack Industries</title>
            </Helmet>

            <CategoryPage
                category="plain-carton-box"
                title="Plain Carton Box"
                heading="Plain Carton Box"

                description="Sunpack Industries is a trusted manufacturer and supplier of plain carton boxes in New Delhi, India, since 2005. Our plain carton boxes are designed for safe product packaging, storage, handling and transportation. Manufactured using quality materials, these boxes offer strong construction, durability and reliable product protection. Available in different sizes and customizable designs, they are suitable for various industrial, commercial and retail packaging requirements. We focus on delivering consistent quality, practical packaging solutions and customer satisfaction."

            >


            </CategoryPage>
        </>

    );
};

export default PlainCartonBox;
