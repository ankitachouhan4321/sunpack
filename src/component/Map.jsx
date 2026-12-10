const Map = () => {
    return (
        <section className="map-section">

            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14010.587093563903!2d77.03372989774805!3d28.6103717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d054bbe8e781b%3A0x1fd8e8cb07b96004!2sSunpack%20Industries!5e0!3m2!1sen!2sin!4v1796888839105!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Sunpack Industries Location"
                className="d-block"
            />

        </section>
    );
};

export default Map;