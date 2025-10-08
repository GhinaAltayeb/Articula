import React from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import Footer2 from '../../Layout/Footer/Footer2'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
function LoggedIn() {
    return (
        <div className='logged-in d-flex flex-column justify-content-between'>
            <NavbarComp />
            <Container>
                <Row>
                    <Footer2 />
                </Row>
            </Container>
        </div>
    )
}

export default LoggedIn
