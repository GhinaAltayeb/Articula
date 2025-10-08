import React from 'react'
import Col from 'react-bootstrap/Col';
import './FunFactCard.css'
function FunFactCard({details}) {
    const {image,number,text} = details
    return (
        <div className='funfact-card d-flex gap-4'>
            <Col md={2}>
                <img src={image} alt="" />
            </Col>
            <Col className='d-flex flex-row align-items-center align-items-md-start gap-4 row-gap-3 row-gap-md-0 flex-md-column'>
                <h3>{number}</h3>
                <span>{text}</span>
            </Col>
        </div>
    )
}

export default FunFactCard
