import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { MainBtn } from '../../../Components/Button/MainBtn';
import { VscSend } from "react-icons/vsc";

function ContactForm() {
    const [formData, setFormData] = useState(
        {
            'fname': '',
            'lname': '',
            'email': '',
            'subject': '',
            'message': '',
        }
    )
    return (
        <div className='contact-form'>
            <Container className=' d-flex flex-column row-gap-40'>
                <Row>
                    <Col className='title d-flex flex-column align-items-center text-center' md={12}>
                        <h3>Contact Us</h3>
                    </Col>
                </Row>
                <Row className='row-gap-4 grid'>
                    <div className='d-flex flex-column row-gap-40'>
                        <p>Will you be in Los Angeles or any other branches any time soon? Stop by the office! We'd love to meet.</p>
                        <div>
                            <div className='details d-flex justify-content-between'>
                                <span className='col-5'>Address</span>
                                <p className='col-7'>Excepteur sint occaecat cupidatat non proiden. Excepteur sint occaecat.</p>
                            </div>
                            <div className='details d-flex justify-content-between'>
                                <span className='col-5'>Phone Number</span>
                                <div className='col-7'>
                                    <p>(963) 950-0001</p>
                                    <p>(973) 532-3214</p>
                                </div>
                            </div>
                            <div className='details d-flex justify-content-between border-0'>
                                <span className='col-5'>Email address</span>
                                <div className='col-7'>
                                    <p>Info@articula.com</p>
                                    <p>career@articula.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='form d-flex flex-column gap-5'>
                        <div>
                            <h3>Get In touch</h3>
                            <p>Feel free contact with us, we love to make new partners & friends</p>
                        </div>
                        <Form className='d-flex flex-wrap'>
                            <Row>
                                <Form.Group className="mb-4 col-6" controlId="formBasicFname">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control type="text" value={formData.fname} placeholder='First name...'
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'fname': e.target.value })
                                        }} required />
                                    <Form.Text className="text-muted">
                                    </Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-4 position-relative col-6" controlId="formBasicLname">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control type="text" value={formData.lname} placeholder="Last name..."
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'lname': e.target.value })
                                        }} required />
                                </Form.Group>
                                <Form.Group className="mb-4 position-relative col-12" controlId="formBasicEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" value={formData.lname} placeholder="Email Address"
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'email': e.target.value })
                                        }} required />
                                </Form.Group>
                                <Form.Group className="mb-4 position-relative col-12" controlId="formBasicSubject">
                                    <Form.Label>Subject</Form.Label>
                                    <Form.Control type="text" value={formData.subject} placeholder="Message Subject"
                                        onInput={(e) => {
                                            setFormData({ ...formData, 'subject': e.target.value })
                                        }} required />
                                </Form.Group>
                                <Form.Group className="mb-5 position-relative col-12" controlId="formBasicMessage">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea" rows={4} value={formData.message} placeholder="Message Subject"
                                        onInput={(e) => {
                                            setFormData({ ...formData, message: e.target.value });
                                        }}
                                        required
                                    />
                                </Form.Group>
                                <MainBtn title="Send Message" icon={<VscSend />} classname="main-btn-2" />
                                {/* {(error) ? <div style={{ color: '#c90000' }}>{error}</div> : ''} */}
                            </Row>
                        </Form>
                    </div>
                </Row>
            </Container>
        </div>
    )
}

export default ContactForm
