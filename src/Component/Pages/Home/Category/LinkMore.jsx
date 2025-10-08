import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { Link, NavLink } from 'react-router';


import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
function LinkMore(props) {
  return (
    <>
      <Row>
        <Col className='link-more d-flex flex-column flex-sm-row justify-content-center' md={12}>
            <p className='me-3'>{props.title}</p>
            <NavLink className="d-flex align-items-center" to={props.path}>
              {props.linkname}
              <FaArrowRight  className='ms-3'/>
            </NavLink>
        </Col>
      </Row>
    </>
  )
}

export default LinkMore
