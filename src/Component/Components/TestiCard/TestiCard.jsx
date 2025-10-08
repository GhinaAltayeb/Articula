/* eslint-disable no-unused-vars */
import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import { BiSolidQuoteAltRight, BiSolidQuoteAltLeft } from "react-icons/bi";
import { MdStar } from "react-icons/md";

import './TestiCard.css'
function TestiCard({ details }) {
    const { text, author, work, span, rate, image } = details
    return (
        <Col className='testi-card' >
            <div className='text d-flex flex-column row-gap-2'>
                <div ><BiSolidQuoteAltLeft /></div>
                <p className='text-p' dangerouslySetInnerHTML={{ __html: text }}></p>
                <div className='d-flex justify-content-end'><BiSolidQuoteAltRight /></div>
            </div>
            <div className='author d-flex flex-column align-items-center text-center'>
                <div className='image' style={{ backgroundImage: `url(https://tamkeen-dev.com${image})` }}>
                </div>
                <h6>{author}</h6>
                <div className='d-flex rate gap-2 align-items-center'>
                    <MdStar />
                    <span>{rate}</span>
                </div>
                <p>{work} <span> {span}</span></p>
            </div>
        </Col>
    )
}

export default TestiCard
