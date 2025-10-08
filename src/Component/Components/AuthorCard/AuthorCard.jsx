import React from 'react'
import './AuthorCard.css'

import Col from 'react-bootstrap/Col';
function AuthorCard({details}) {
    const {number,title,bgcolor,color}=details
    return (
        <Col className='author-card d-flex flex-row gap-3 align-items-center' sm={6}>
            <div style={{backgroundColor:bgcolor,color:color}}>{number}</div>
            <p>{title}</p>
        </Col>
    )
}

export default AuthorCard
