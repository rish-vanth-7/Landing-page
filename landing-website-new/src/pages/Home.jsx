import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="hero">
      <h1>Explore the World With Us</h1>
      <p>Your next great adventure is just a click away.</p>
      <Link to="/contact" className="cta-button">
        Book a Trip
      </Link>
    </section>
  );
};

export default Home;