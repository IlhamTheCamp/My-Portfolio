// src/components/Experience.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ExperienceSection = styled.section`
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

  span {
    font-weight: bold;
    color: #64ffda;
  }
`;

const experienceData = [
  {
    role: 'Frontend Developer',
    company: 'Tech Company',
    year: '2021 - Present',
    description: 'Mengembangkan antarmuka pengguna responsif dan interaktif menggunakan React dan Styled Components.',
  },
  {
    role: 'Backend Developer',
    company: 'Another Company',
    year: '2019 - 2021',
    description: 'Membangun API RESTful menggunakan Node.js dan Express.',
  },
];

const Experience = () => (
  <ExperienceSection id="experience">
    <h2>Experience</h2>
    <ul>
      {experienceData.map((exp, index) => (
        <motion.li 
          key={index} 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: index * 0.3 }}
        >
          <span>{exp.role}</span> @ {exp.company} ({exp.year})
          <p>{exp.description}</p>
        </motion.li>
      ))}
    </ul>
  </ExperienceSection>
);

export default Experience;
