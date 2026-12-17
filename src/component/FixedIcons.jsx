import { useEffect, useState } from "react";

const FixedIcons = () => {

    const [scrollProgress, setScrollProgress] = useState(0);
    const [showTop, setShowTop] = useState(false);

    const phoneNumber = "919311662622";

    const whatsappMessage =
        "Hello Sunpack Industries, I would like to enquire about your packaging solutions.";

    const socialLinks = [
        {
            id: 1,
            name: "Facebook",
            icon: "fa-brands fa-facebook-f",
            link: "https://www.facebook.com/",
            className: "facebook-icon"
        },
        {
            id: 2,
            name: "Instagram",
            icon: "fa-brands fa-instagram",
            link: "https://www.instagram.com/",
            className: "instagram-icon"
        },
        {
            id: 3,
            name: "LinkedIn",
            icon: "fa-brands fa-linkedin-in",
            link: "https://www.linkedin.com/",
            className: "linkedin-icon"
        },
        {
            id: 4,
            name: "YouTube",
            icon: "fa-brands fa-youtube",
            link: "https://www.youtube.com/",
            className: "youtube-icon"
        }
    ];

    useEffect(() => {

        const handleScroll = () => {

            const scrollTop = window.scrollY;

            const scrollHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress =
                scrollHeight > 0
                    ? (scrollTop / scrollHeight) * 100
                    : 0;

            setScrollProgress(
                Math.min(100, Math.max(0, progress))
            );

            setShowTop(scrollTop > 300);

        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };

    }, []);

    const scrollToTop = () => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    };

    return (
        <>
            {/* ============ LEFT SIDE SOCIAL MEDIA ============ */}

            <div className="fixed-social-left">

                {socialLinks.map((item) => (

                    <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`social-left-item ${item.className}`}
                        aria-label={item.name}
                    >

                        <span className="social-left-symbol">
                            <i className={item.icon}></i>
                        </span>

                        <span className="social-left-label">
                            {item.name}
                        </span>

                    </a>

                ))}

            </div>

            {/* ============ RIGHT SIDE CONTACT ICONS ============ */}

            <div className="fixed-icons d-flex flex-column align-items-end gap-3">

                {/* WhatsApp */}

                <a
                    href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed-icon whatsapp-icon"
                    aria-label="Chat on WhatsApp"
                >

                    <span className="fixed-label">
                        Chat on WhatsApp
                    </span>

                    <span className="fixed-symbol">
                        <i className="fa-brands fa-whatsapp"></i>
                    </span>

                </a>

                {/* Phone Call */}

                <a
                    href={`tel:+${phoneNumber}`}
                    className="fixed-icon call-icon"
                    aria-label="Call Sunpack Industries"
                >

                    <span className="fixed-label">
                        Talk to Our Team
                    </span>

                    <span className="fixed-symbol">
                        <i className="fa-solid fa-phone-volume"></i>
                    </span>

                </a>

            </div>

            {/* ============ BACK TO TOP ============ */}

            <button
                type="button"
                className={`back-top ${showTop ? "show" : ""}`}
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to Top"
                tabIndex={showTop ? 0 : -1}
                style={{
                    "--scroll-progress": `${scrollProgress}%`
                }}
            >

                <span className="back-top-inner">
                    <i className="fa-solid fa-arrow-up"></i>
                </span>

            </button>

        </>
    );
};

export default FixedIcons;