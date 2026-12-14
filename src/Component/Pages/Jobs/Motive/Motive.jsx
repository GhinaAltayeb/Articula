import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaCheck } from "react-icons/fa6";

function Motive() {
    const motiveItems = [
        {
            title: 'Ut justo ligula, vehicula sed egestas vel.',
            description: 'Quisque leo leo, suscipit sed arcu sit amet, iaculis feugiat felis. Vestibulum non consectetur tortor. Morbi at orci vehicula, vehicula mi ut, vestibulum odio.',
        },
        {
            title: 'Aenean vitae leo leo praesent ullamcorper ac.',
            description: 'Aenean vitae leo leo. Praesent ullamcorper ac libero et mattis. Aenean vel erat at neque viverra feugiat.',
        },
    ];
    return (
        <div className='motive-section'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row className='row-gap-5'>
                    <Col md={6}>
                        <img src="/Articula/images/motive.png" alt="" />
                    </Col>
                    <Col md={6} className='right d-flex flex-column row-gap-40'>
                        <div className="title">
                            <h3>Why you will join our team</h3>
                            <p className='mb-0'>Quisque leo leo, suscipit sed arcu sit amet, iaculis feugiat felis. Vestibulum non consectetur tortor. Morbi at orci vehicula, vehicula mi ut, vestibulum odio. </p>
                        </div>
                        <div className='d-flex flex-column gap-5'>
                            {motiveItems.map((item, index) => (
                                <div className="motive1 d-flex gap-4" key={index}>
                                    <div className='circle d-flex justify-content-center align-items-center '>
                                        <FaCheck />
                                    </div>
                                    <div>
                                        <h6>{item.title}</h6>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Col>

                </Row>
            </Container>
        </div>
    )
}

export default Motive
