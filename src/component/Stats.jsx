
import React, { useEffect, useRef, useState } from "react";

const statsData = [
    {
        value: 2005,
        start: 2000,
        suffix: "",
        title: "Established Since",
        icon: "fa-solid fa-calendar-days",
    },

    {
        value: 500, // Replace with actual customer count
        suffix: "+",
        title: "Happy Customers",
        icon: "fa-solid fa-users",
    },

    {
        value: 15,
        suffix: "",
        title: "Product Categories",
        icon: "fa-solid fa-boxes-stacked",
    },

    {
        value: 100,
        suffix: "%",
        title: "Quality Commitment",
        icon: "fa-solid fa-shield-halved",
    },
];

const Counter = ({ value, start = 0, suffix, animate }) => {
    const [count, setCount] = useState(start);

    useEffect(() => {
        if (!animate) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCount(value);
            return;
        }

        const duration = 1800;
        let startTime = null;
        let animationFrame;

        const updateCounter = (timestamp) => {
            if (startTime === null) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCount(
                Math.floor(start + easeOut * (value - start))
            );

            if (progress < 1) {
                animationFrame = requestAnimationFrame(updateCounter);
            } else {
                setCount(value);
            }
        };

        animationFrame = requestAnimationFrame(updateCounter);

        return () => cancelAnimationFrame(animationFrame);
    }, [animate, value, start]);

    return (
        <span>
            {count}{suffix}
        </span>
    );
};

const Stats = () => {
    const sectionRef = useRef(null);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAnimate(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section className="sp-stats-section" ref={sectionRef}>
            <div className="container">
                <div className="row g-0">

                    {statsData.map((item) => (
                        <div
                            className="col-lg-3 col-md-3 col-6 sp-stats-col"
                            key={item.title}
                        >
                            <div className="sp-stats-item">

                                <div className="sp-stats-icon">
                                    <i className={item.icon} aria-hidden="true"></i>
                                </div>

                                <h3 className="sp-stats-number">
                                    <Counter
                                        value={item.value}
                                        start={item.start}
                                        suffix={item.suffix}
                                        animate={animate}
                                    />
                                </h3>

                                <p className="sp-stats-title">
                                    {item.title}
                                </p>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Stats;
