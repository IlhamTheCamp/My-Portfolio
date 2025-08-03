// src/pages/index.js
import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import About from '../components/About';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import styled from 'styled-components';

const PageContainer = styled.div`
  display: flex;
`;

const ContentContainer = styled.div`
  flex: 1; /* Konten utama akan mengambil sisa ruang yang tersisa */
  padding: 20px;
  overflow-y: auto;
`;

const IndexPage = () => (
  <Layout>
    <PageContainer>
      <Sidebar />
      <ContentContainer>
        <About />
        <Experience />
        <Projects />
      </ContentContainer>
    </PageContainer>
  </Layout>
);

export default IndexPage;
