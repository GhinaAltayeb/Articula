import React, { useEffect } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import Layout from '../../Layout/Layout'
import './Home.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLink } from '../../Components/Button/MainBtn';
import CategorySection from './Category/CategorySection';
import ArticlSection from './Aritcle/ArticlSection';
import OpportunitySection from './Opportunity/OpportunitySection';
import AuthorSection from './Author/AuthorSection';
import CompanySection from './Company/CompanySection';
import TopWriterSection from './TopWriterSection/TopWriterSection';
import Footer from '../../Layout/Footer/Footer';


function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
  return (
    <>

        <NavbarComp/>
        <div className='homehero position-relative'>
          <Container className='row-gap-4  d-flex flex-wrap'>
                <Col className="padding-cus left" lg={6}>
                    <div className=' col-12 d-flex flex-column gap-40 '> 
                      <h3 className='mb-0'>Learn with expert anytime anywhere</h3>
                      <p>Our mission is to help people to find the best source online and learn with expert anytime, anywhere.</p>
                      <div className='d-flex gap-4'>
                        <MainLink styleCus={{padding: "1.2rem 3.2rem" }} title="Start Reading" path="/" classname="main-btn-3" />
                        <MainLink styleCus={{padding: "1.2rem 3.2rem" }} title="Create Account" path="/signup" classname="main-btn-2" />
                      </div>
                    </div>
                </Col>
                <Col className='position-absolute d-none d-lg-flex top-0 bottom-0 end-0' lg={6}>
            <img className='h-100 w-100' src="/Articula/images/homehero.png" alt="" />
                </Col>
          </Container>
        </div>
        <CategorySection/>
        <ArticlSection/>
        <OpportunitySection/>
        <AuthorSection/>
        <TopWriterSection/>
        <CompanySection title="6.3k trusted companies" desc="Nullam egestas tellus at enim ornare tristique. Class aptent taciti sociosqu ad litora torquent per conubia nostra."/>
        
        <Footer/>
    </>
  )
}

export default Home
