import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
function OurMission() {
    return (
        <div className="our-mission">
            <Container className=''>
                    <Row>
                        <Col className=" left" md="6">
                            <img src="/Articula/images/ourmission.png" alt="" />
                        </Col>
                        <Col className='right mt-auto mb-auto' md="6">
                            <h6>OUR ONE BILLION MISSION</h6>
                            <h3>Our one billion mission sounds bold, We agree.</h3>
                            <p>"We cannot solve our problems with the same thinking we used when we created them."—Albert Einstein. Institutions are slow to change. Committees are where good ideas and innovative thinking go to die. Choose agility over dogma. Embrace and drive change. We need to wipe the slate clean and begin with bold, radical thinking.</p>
                        </Col>
                    </Row>
            </Container>
        </div>
    )
}

export default OurMission
