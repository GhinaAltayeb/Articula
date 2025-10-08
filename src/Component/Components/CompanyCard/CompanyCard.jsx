import React from 'react'
import Col from 'react-bootstrap/Col';

function CompanyCard(props) {
  return (
    <Col xs={6} md={4} lg={3}>
      <div style={{backgroundColor:"white" , padding: "3.3rem 5rem" ,boxShadow:"0px 0px 32px 0px  #091A4412"} }>
        <img src={props.image} alt="" />
      </div>
    </Col>
  )
}

export default CompanyCard
