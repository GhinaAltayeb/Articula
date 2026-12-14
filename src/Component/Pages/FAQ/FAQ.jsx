import React, { useEffect } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import BreadCrumb from '../../Components/BreadCrumb/BreadCrumb'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';


import './FAQ.css'
import Menu from './Menu.jsx';
import Accordios from './Accordios';
import { MainBtn } from '../../Components/Button/MainBtn'
import Footer from '../../Layout/Footer/Footer';
function FAQ() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    
    return (
        <div className='FAQ'>
            <NavbarComp />
            <BreadCrumb details={{
                current: "FAQs",
                prev: "Home",
                currentPath: "/faq",
                prevPath: "/"
            }} />
            <div className='faq-section'>
                <Container className=' d-flex flex-column row-gap-40'>
                    <Row>
                        <Col className='title d-flex flex-column align-items-center text-center' md={12}>
                            <h3>Frequently asked questions</h3>
                        </Col>
                    </Row>
                    <Row className='faq-grid row-gap-5'>
                        <Menu />
                        <Col className=''>
                            <div className='faq-form contact-form'>
                                <div className="mb-4">
                                    <h6>Don’t find your answer!</h6>
                                    <p>Don’t worry, write your question here and our support team will help you.</p>
                                </div>
                                <Form>
                                    <Form.Group className="mb-4" controlId="formBasicEmail">
                                        <Form.Control type="text" placeholder='Subject' required />
                                        <Form.Text className="text-muted">
                                        </Form.Text>
                                    </Form.Group>
                                    <Form.Group className="mb-5 position-relative col-12" controlId="formBasicMessage">
                                    <Form.Control as="textarea" rows={3} placeholder="Message Subject" required />
                                    </Form.Group>
                                    <MainBtn title="Submit question" classname="main-btn-2"/>
                                </Form>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
            <Footer/>
        </div>
    )
}

export default FAQ
