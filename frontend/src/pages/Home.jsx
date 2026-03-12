import React from 'react';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import BookingCTA from '../components/BookingCTA';
import Map from '../components/Map';

const Home = () => {
    return (
        <>
            <Hero />
            <Intro />
            <Services />
            <Testimonials />
            <BookingCTA />
            <Map />
        </>
    );
};

export default Home;
