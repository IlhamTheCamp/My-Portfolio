// src/components/About.js
import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
  padding: 100px 0;
  background-color: #0a192f;
  color: #ccd6f6;
  text-align: left;
  font-family: 'Roboto', sans-serif; /* Menentukan font Roboto untuk paragraf */

  h1 {
    font-size: 2.5rem;
    color: #64ffda;
    font-family: 'Poppins', sans-serif; /* Menentukan font Poppins untuk heading */
  }

  p {
    margin-top: 20px;
    font-size: 1.2rem;
    max-width: 600px;
    line-height: 1.6;
  }
`;

const About = () => (
  <AboutSection id="about">
    <h1>About Me</h1>
    <p>
      Saya adalah seorang pengembang front-end yang senang membangun aplikasi web yang elegan dan antarmuka pengguna yang memikat.
    </p>
  </AboutSection>
);

export default About;
