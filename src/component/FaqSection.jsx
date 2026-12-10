import React, { useState } from "react";
import { Link } from "react-router-dom";

const faqItems = [
    {
        id: 1,
        question: "Do you provide customized packaging boxes?",
        answer:
            "Yes, we provide customized packaging boxes according to your required size, design, printing and branding needs."
    },
    {
        id: 2,
        question: "What types of packaging boxes do you manufacture?",
        answer:
            "We manufacture printed packaging boxes, printed carton boxes, plain packaging boxes, corrugated boxes and customized packaging boxes."
    },
    {
        id: 3,
        question: "What is the minimum order quantity (MOQ)?",
        answer:
            "The MOQ depends on the product type, box size and printing requirement. You can contact us for exact details based on your requirement."
    },
    {
        id: 4,
        question: "Do you provide PAN India delivery?",
        answer:
            "Yes, we supply packaging boxes across different regions of India through our wide distribution network."
    },
    {
        id: 5,
        question: "Can I get printed and plain packaging both?",
        answer:
            "Yes, we offer both printed and plain packaging boxes depending on your usage, branding and budget requirement."
    },
    {
        id: 6,
        question: "How do you ensure the quality of packaging boxes?",
        answer:
            "We focus on careful manufacturing, quality checking, proper finishing and organized handling to deliver dependable packaging solutions."
    },
    {
        id: 7,
        question: "Can you handle bulk packaging orders?",
        answer:
            "Yes, we have the capability to handle bulk orders efficiently for wholesalers, retailers and business clients."
    },
    {
        id: 8,
        question: "Which industries can use your packaging boxes?",
        answer:
            "Our packaging boxes are suitable for gifting, garments, retail products, food items, handkerchiefs and various commercial products."
    }
];

const FaqSection = () => {
    const [openId, setOpenId] = useState(1);

    const leftFaqs = faqItems.filter((_, index) => index % 2 === 0);
    const rightFaqs = faqItems.filter((_, index) => index % 2 !== 0);

    const renderFaqCard = (item) => {
        const isOpen = openId === item.id;

        return (
            <div
                key={item.id}
                className={`faq-card ${isOpen ? "active" : ""}`}
            >
                <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                    <span>{item.question}</span>

                    <span className="faq-icon">
                        <i
                            className={`fa-solid ${isOpen ? "fa-angle-down" : "fa-angle-right"
                                }`}
                        ></i>
                    </span>
                </button>

                {isOpen && (
                    <div className="faq-answer">
                        <p className="mb-0">{item.answer}</p>
                    </div>
                )}
            </div>
        );
    };

    return (
        <section className="faq-section py-5">
            <div className="container-xl">
                {/* Heading */}
                <div className="text-center mb-5">
                    <h2 className="heading faq-heading mx-auto" data-aos="fade-up">
                        Frequently asked questions
                        <br />
                        from our support
                    </h2>
                </div>

                {/* FAQ Grid */}
                <div className="row g-4">
                    <div className="col-lg-6" data-aos="fade-right">
                        <div className="d-flex flex-column gap-4">
                            {leftFaqs.map((item) => renderFaqCard(item))}
                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="d-flex flex-column gap-4" data-aos="fade-left">
                            {rightFaqs.map((item) => renderFaqCard(item))}
                        </div>
                    </div>
                </div>

               
            </div>
        </section>
    );
};

export default FaqSection;