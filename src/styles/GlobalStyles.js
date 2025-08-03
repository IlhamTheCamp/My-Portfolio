// src/styles/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Montserrat', sans-serif;
    background-color: #0a192f;
    color: #ccd6f6;
  }

  a {
    color: #64ffda;
    text-decoration: none;
  }

  html {
  scroll-behavior: smooth;
  }
`;
