// src/components/Sidebar.js
import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';  // Untuk smooth scroll
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaCodepen, FaGoodreads } from 'react-icons/fa';  // Ikon media sosial

const SidebarContainer = styled.nav`
  position: sticky;
  top: 20px;
  left: 0;
  width: 35vw;
  height: 100vh;
  background-color: #0a192f;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const SidebarHeader = styled.div`
  text-align: left;

  h1 {
    font-size: 2rem;
    color: #ccd6f6;
    margin-bottom: 10px;
  }

  h2 {
    font-size: 1.2rem;
    color: #64ffda;
    margin-bottom: 20px;
  }

  p {
    font-size: 1rem;
    color: #8892b0;
    margin-bottom: 40px;
  }
`;

const SidebarLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;

  li {
    margin-bottom: 20px;
  }

  a {
    color: #64ffda;
    text-decoration: none;
    font-size: 1.2rem;
    cursor: pointer;  /* Tanda panah kursor */
    transition: color 0.3s;
  }

  a:hover {
    color: #ccd6f6;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 15px; /* Jarak antar ikon */
  margin-top: 20px; /* Jarak antara ikon dan bagian atas */
  margin-bottom: 30px; /* Menambahkan ruang antara ikon dan batas bawah */
  
  a {
    color: #8892b0;
    font-size: 1.5rem;
    transition: color 0.3s;
  }

  a:hover {
    color: #64ffda;
  }
`;

const Sidebar = () => (
  <SidebarContainer>
    <div>
      <SidebarHeader>
        <h1>Ilham Rizki Hidayat</h1>
        <h2>IT Developer / CS Graduate Student</h2>
        <p>Software Engineer with a strong background in full-stack development, leveraging a Bachelor's degree in Informatics 
        Engineering and currently pursuing a Master's in Computer Science to deliver innovative tech solutions.</p>
      </SidebarHeader>

      <SidebarLinks>
        <li><Link to="about" smooth={true} duration={100}>About</Link></li>
        <li><Link to="experience" smooth={true} duration={100}>Experience</Link></li>
        <li><Link to="projects" smooth={true} duration={100}>Projects</Link></li>
      </SidebarLinks>
    </div>

    <SocialIcons>
      <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/ilham-rizki-4b35a7140/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
      <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
      <a href="https://codepen.io" target="_blank" rel="noopener noreferrer"><FaCodepen /></a>
      <a href="https://goodreads.com" target="_blank" rel="noopener noreferrer"><FaGoodreads /></a>
    </SocialIcons>
  </SidebarContainer>
);

export default Sidebar;
