// src/components/Projects.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProjectsSection = styled.section`
  padding: 100px 0;
  background-color: #0a192f;
  color: #ccd6f6;

  h2 {
    font-size: 2rem;
    color: #64ffda;
    margin-bottom: 40px;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 20px;
    font-size: 1.2rem;
  }

  a {
    color: #64ffda;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;

const projectData = [
  {
    name: 'Portofolio Website',
    description: 'Website portofolio yang dibangun dengan Gatsby dan Styled Components.',
    link: '#'
  },
  {
    name: 'E-commerce Backend',
    description: 'API backend untuk aplikasi e-commerce menggunakan Node.js dan Express.',
    link: '#'
  },
];

const Projects = () => (
  <ProjectsSection id="projects">
    <h2>Projects</h2>
    <ul>
      {projectData.map((project, index) => (
        <motion.li 
          key={index} 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: index * 0.3 }}
        >
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            <span>{project.name}</span>
          </a>
          <p>{project.description}</p>
        </motion.li>
      ))}
    </ul>
  </ProjectsSection>
);

export default Projects;
