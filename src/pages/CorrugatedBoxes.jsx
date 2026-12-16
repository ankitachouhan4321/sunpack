
import React from "react";
import CategoryPage from "./CategoryPage";
import { Helmet } from "react-helmet-async";


const CorrugatedBoxes = () => {
    return (
        <>

            <Helmet>
                <title>Corrugated Boxes - Sunpack Industries</title>
            </Helmet>

            <CategoryPage
                category="corrugated-boxes"
                title="Corrugated Boxes"
                heading="Corrugated Boxes"

                description="Sunpack Industries is a trusted manufacturer and supplier of corrugated boxes in New Delhi, India, since 2005. Our corrugated boxes are designed to provide strength, durability and reliable product protection during storage, handling and transportation. Manufactured using quality corrugated board, these boxes are available in different sizes and designs to meet diverse packaging requirements. Suitable for industrial, commercial and retail applications, our corrugated boxes offer practical and reliable packaging solutions with a focus on consistent quality and customer satisfaction."

            >


            </CategoryPage>
        </>

    );
};

export default CorrugatedBoxes;
