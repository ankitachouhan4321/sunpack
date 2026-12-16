
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const PrintedCartonBox = () => {
    return (
        <>

            <Helmet>
                <title>Printed Carton Box - Sunpack Industries</title>
            </Helmet>

            <CategoryPage
                category="printed-carton-box"
                title="Printed Carton Box"
                heading="Printed Carton Box"

                description="Sunpack Industries is a trusted manufacturer and supplier of printed carton boxes in New Delhi, India, since 2005. We offer high-quality printed carton boxes designed for safe product packaging, storage, transportation and effective brand presentation. Our carton boxes feature durable construction, attractive printing and neat finishing. Available in different sizes and designs, they cater to diverse industrial, commercial and retail packaging requirements. With over 20 years of industry experience, we focus on delivering reliable packaging solutions, consistent quality and customer satisfaction."

            >


            </CategoryPage>
        </>

    );
};

export default PrintedCartonBox;
