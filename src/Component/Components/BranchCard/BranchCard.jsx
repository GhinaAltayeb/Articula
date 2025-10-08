import React from 'react'
import Col from 'react-bootstrap/Col';
import './BranchCard.css'
function BranchCard({details}) {
    const {subtitle,title,paragraph1,paragraph2,image}=details
    return (
        <Col xs={6} md={3} >
            <div className='branch-card position-relative' style={{backgroundImage: `url(${image})`}} >
                <div className='sub-card d-flex flex-column align-items-center gap-2'>
                    {subtitle ? <span>{subtitle}</span> :""}
                    <h5>{title}</h5>
                    <p>{paragraph1} <br /> {paragraph2}</p>
                </div>
            </div>
        </Col>
    )
}

export default BranchCard
