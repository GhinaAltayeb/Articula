import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLink } from '../../../Components/Button/MainBtn';
import { FaArrowRight } from "react-icons/fa6";
import AuthorCard from '../../../Components/AuthorCard/AuthorCard';

function AuthorSection() {
    return (
        <div className=' author-section'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row>
                    <Col md={6}>
                        <div className='left'>
                            <h5>Become an Author</h5>
                            <p className='col-md-10'>Authors from around the world teach millions of students on Udemy. We provide the tools and skills to teach what you love.</p>
                            <MainLink path="" title="Start Writing" icon={<FaArrowRight  className='ms-3'/>} classname="main-btn-4"/>
                        </div>
                    </Col>
                    <Col md={6}>
                        <div className="right d-flex flex-column justify-content-around">
                            <h5>Your teaching & earning steps</h5>
                            <div className='d-flex flex-wrap row-gap-4 justify-content-between'>
                                <AuthorCard details={{
                                    title:"Apply to become author",
                                    number:"1",
                                    bgcolor:"var(--secondary-100)",
                                    color:"var(--secondary-700)"
                                }}/>
                                <AuthorCard details={{
                                    title:"Build & edit your profile",
                                    number:"2",
                                    bgcolor:"var(--error-100)",
                                    color:"var(--orange)"
                                }}/>
                                <AuthorCard details={{
                                    title:"Create your new article",
                                    number:"3",
                                    bgcolor:"var(--error-100)",
                                    color:"var(--error-500)"
                                }}/>
                                <AuthorCard details={{
                                    title:"Start teaching & earning",
                                    number:"4",
                                    bgcolor:"var(--success-100)",
                                    color:"var(--success-500)"
                                }}/>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default AuthorSection
