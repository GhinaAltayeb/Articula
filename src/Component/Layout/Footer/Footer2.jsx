import React from 'react'
import { NavLink } from 'react-router'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLink } from '../../Components/Button/MainBtn';
import { FaArrowRight } from "react-icons/fa6";

const Footer2 = () => {
    return (
        <div className='footer2 third'>
            <Row className=''>
                <Col className=' align-items-lg-center d-flex flex-column flex-md-row justify-content-between row-gap-4'>
                    <p >© 2021 - Eduguard. Designed by <NavLink to="/">Templatecookie</NavLink>. All rights reserved</p>
                    <ul className='hover ps-0'>
                        <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="FAQs" />
                        <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Privacy Policy" />
                        <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Terms & Condition" />
                    </ul>
                </Col>
            </Row>
        </div>
    )
}

export default Footer2
