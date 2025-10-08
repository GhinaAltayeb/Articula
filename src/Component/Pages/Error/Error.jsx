import NavbarComp from '../../Navbar/NavbarComp'
import './Error.css'

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Hero from '../../Hero/Hero';
import Footer2 from '../../Layout/Footer/Footer2';
import { MainLink } from '../../Components/Button/MainBtn';
function Error() {
    return (
        <div className='error-page'>
            <NavbarComp />
            <div className='error-section d-flex flex-wrap'>
                <Container>
                    <Row>
                        <Col className='left d-flex align-items-center hero' lg={6}>
                            <div>
                                <h1>Error 404</h1>
                                <h3>Oops! page not found</h3>
                                <p>Something went wrong. It’s look that your requested could not be found. It's look like the link is broken or the page is removed.</p>
                                <MainLink classname="main-btn-2 " title="Go Back" />
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={12} >
                            <Footer2 />
                        </Col>
                    </Row>
                </Container>
                <Col lg={6} className='right'>

                </Col>
            </div>
        </div>
    )
}

export default Error
