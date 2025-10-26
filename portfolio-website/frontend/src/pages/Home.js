import React from 'react';
import './Home.css'; // We will create this file next

function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <h1>Hi, I'm Sabbi</h1>
        <p>A passionate software engineer specializing in web development.</p>
        <button className="btn-primary">View My Work</button>
      </section>

      <section className="about-section">
        <h2>About Me</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </section>

      {/* Add more sections like Latest Blog Posts, Featured Projects */}
    </div>
  );
}

export default Home;