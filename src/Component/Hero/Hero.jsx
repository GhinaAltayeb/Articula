/* eslint-disable no-unused-vars */
import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLink } from '../Components/Button/MainBtn';

import './Hero.css'

function Hero({ details, children }) {
    const { image, mainTitle, subTitle, paragraph, link, firstwidth, secondwidth, backimage } = details
    return (
        <div className='hero'>
            <Container>
                <Row>
                    <Col className="mt-auto mb-auto left" xs={12} md={firstwidth}>
                        <h1>{mainTitle}</h1>
                        <h3>{subTitle}</h3>
                        <p>{paragraph}</p>
                        {children}
                    </Col>
                    <Col className='right d-flex align-items-center right' style={{ backgroundImage: `url(${backimage})`, }} xs={12} md={secondwidth}>
                        {image ? <img src={image} alt="" /> : ""}
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Hero
