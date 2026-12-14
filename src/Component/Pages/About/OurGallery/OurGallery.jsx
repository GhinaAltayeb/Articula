import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLink } from '../../../Components/Button/MainBtn';
import { FaArrowRight } from "react-icons/fa6";

function OurGallery() {
  return (
    <div className="our-gallery">
            <Container className=''>
                    <Row className='d-flex flex-column flex-lg-row'>
                        <Col className=" left" lg="3" xl={4}>
                            <h6>OUR GALLERY</h6>
                            <h3>We’ve been here almost 15 years</h3>
                            <p>Fusce lobortis leo augue, sit amet tristique nisi commodo in. Aliquam ac libero quis tellus venenatis imperdiet. Sed sed nunc libero. Curabitur in urna ligula.  torquent per conubia nostra.</p>
                            <MainLink icon={<FaArrowRight  className='ms-3'/>} classname="main-btn-2 d-inline-flex" title="Join our team" path="/"/>
                        </Col>
                        <Col className='right row-gap-4 d-flex flex-column align-items-end' lg="9" xl={8}>
                            <div className='first d-flex flex-wrap flex-md-nowrap justify-content-center align-items-end gap-4'>
                                <img src="/Articula/images/gallery1.png" alt="" />
                                <img src="/Articula/images/gallery2.png" alt="" />
                                <img src="/Articula/images/gallery3.png" alt="" />
                            </div>
                            <div className='second d-none d-md-flex gap-4'>
                                <img src="/Articula/images/gallery4.png" alt="" />
                                <img src="/Articula/images/gallery5.png" alt="" />
                                <div className='third d-flex flex-column justify-content-between'>
                                    <img src="/Articula/images/gallery6.png" alt="" />
                                    <img src="/Articula/images/gallery7.png" alt="" />
                                </div>

                            </div>
                        </Col>
                    </Row>
            </Container>
    </div>
  )
}

export default OurGallery
