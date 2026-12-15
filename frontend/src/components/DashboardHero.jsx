
import React, { useEffect, useState } from 'react';
import './DashboardHero.css';

const backgroundImages = [
    '/environment-1.jpg',
    '/environment-2.jpg',
    '/environment-3.jpg',
    '/environment-4.jpg',
    '/environment-5.jpg',
    '/environment-6.jpg'
];

function DashboardHero({ children, fullPage = false }) {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((previousImage) =>
                (previousImage + 1) % backgroundImages.length
            );
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className={`dashboard-hero ${fullPage ? 'dashboard-hero-full-page' : ''}`}>

            {backgroundImages.map((image, index) => (
                <div
                    key={image}
                    className={`dashboard-hero-image ${
                        currentImage === index ? 'active' : ''
                    }`}
                    style={{ backgroundImage: `url("${image}")` }}
                />
            ))}

            <div className="dashboard-hero-overlay"></div>

            <div className="dashboard-hero-content">
                {children}
            </div>

        </section>
    );
}

export default DashboardHero;
