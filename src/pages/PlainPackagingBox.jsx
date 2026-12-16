
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const PlainPackagingBox = () => {
    return (
        <>

            <Helmet>
                <title>Plain Packaging Box - Sunpack Industries</title>
            </Helmet>

            <CategoryPage
                category="plain-packaging-box"
                title="Plain Packaging Box"
                heading="Plain Packaging Box"

                description="Sunpack Industries is a trusted manufacturer and supplier of plain packaging boxes in New Delhi, India, since 2005. We offer high-quality plain packaging boxes designed for safe product storage, handling and transportation. Our boxes feature durable construction, neat finishing and practical designs, making them suitable for various commercial, retail and industrial packaging applications. Available in different sizes and customizable designs, our plain packaging boxes provide reliable protection while meeting diverse business requirements."

            >


            </CategoryPage>
        </>

    );
};

export default PlainPackagingBox;
