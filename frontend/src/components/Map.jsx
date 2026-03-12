import React from 'react';

const Map = () => {
    return (
        <section id="location" className="map-section">
            <div className="map-container">
                <iframe
                    src="https://maps.google.com/maps?q=13.6973051,100.3814182&hl=th&z=16&output=embed"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Location Map"
                ></iframe>
            </div>
        </section>
    );
};

export default Map;
