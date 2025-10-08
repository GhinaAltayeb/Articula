import React from 'react'

import Col from 'react-bootstrap/Col';
import "./CatCard.css"
function CatCard({details,classname}) {
    const {image,title,number,bgcolor,imgbgcolor}=details;
    return (
        <>
        <Col xs={12} sm={6} lg={3} >
            <div className={`cat-card d-flex gap-4 align-item-center ${classname}`} style={{backgroundColor: bgcolor}}>
                <div className='img-card col-md-3' style={{backgroundColor:imgbgcolor}}>
                    <img src={image} alt="" />
                </div>
                <div className={`col-md-9 d-flex flex-column justify-content-center ${classname? "col-md-12" :""}`}>
                    <h6>{title}</h6>
                    {number ? <span>{number}</span>:""}
                </div>
            </div>                
        </Col>
        </>
    )
}

export default CatCard
