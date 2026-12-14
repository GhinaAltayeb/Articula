import './Footer.css'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { NavLink } from 'react-router';
import { FaFacebookF , FaInstagram ,FaLinkedinIn ,FaTwitter ,FaYoutube ,FaApple,FaArrowRight  } from "react-icons/fa6";
import NavLinkComp from '../../Sidebar/NavLinkComp';
import { MainLink } from '../../Components/Button/MainBtn';

function Footer() {
    return (
        <div className='footer'>
            <div className='first'>
                <Row className=' row-gap-4 justify-content-between'>
                    <Col className='' md={5}>
                        <h2>Start writing with 7.2k users around <span>the world</span>.</h2>
                    </Col>
                    <Col className='d-flex justify-content-between ' md={6}>
                        <Col md={4}>
                            <h2 className='mb-3'>6.3k</h2>
                            <p>Online articles</p>
                        </Col>
                        <Col md={4}>
                            <h2 className='mb-3'>26k</h2>
                            <p>Certified authors</p>
                        </Col>
                        <Col md={4}>
                            <h2 className='mb-3'>99.9%</h2>
                            <p>Sucess Rate</p>
                        </Col>
                    </Col>
                </Row>
            </div>
            <div className='second'>
                <Row className=' justify-content-between row-gap-5'>
                    <Col className='' md={4}>
                        <NavLink to="/" className="logo d-flex align-items-center justify-content-start gap-2" >
                            <img src="/Articula/images/GraduationCap.png" alt="" /> Articula
                        </NavLink>
                        <p className='col-md-10'>Aliquam rhoncus ligula est, non pulvinar elit convallis nec. Donec mattis odio at.</p>
                        <div className='col-md-8 icons'>
                            <NavLinkComp classname="icon" icon={<FaFacebookF />} path="/" />
                            <NavLinkComp classname="icon" icon={<FaInstagram />} path="/" />   
                            <NavLinkComp classname="icon" icon={<FaLinkedinIn />} path="/" />
                            <NavLinkComp classname="icon" icon={<FaTwitter />} path="/" />
                            <NavLinkComp classname="icon" icon={<FaYoutube />} path="/" />
                        </div>
                    </Col>
                    <Col className='d-flex justify-content-between flex-wrap row-gap-5 flex-md-row' md={8}>
                        <Col xs={6} md={3}>
                            <ul className='hover'>
                                <h6 className='mb-3'>Top 4 Category</h6>
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Development" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Finance & Accounting" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Design" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Business" />
                            </ul>
                        </Col>
                        <Col xs={6} md={3} >
                            <ul className='hover'>
                                <h6 className='mb-3'>Quick Links</h6>
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/about" title="About" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/author" title="Become an author" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/contact" title="Contact" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/career" title="Career" />
                            </ul>
                        </Col>
                        <Col xs={6} md={3}>
                            <ul className='hover'>
                                <h6 className='mb-3'>Support</h6>
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Help Center" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="FAQs" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Terms & Condition" />
                                <MainLink className="d-flex" icon={<FaArrowRight />} path="/" title="Privacy Policy" />
                            </ul>
                        </Col>
                        <Col xs={6} md={3}>
                            <ul>
                                <h6 className='mb-4'>Downlaod our app</h6>
                                <NavLink className="d-flex app align-items-center gap-3 mb-3" to="/">
                                    <FaApple />
                                    <div>
                                        <p>Download now</p>
                                        <h5>App Store</h5>
                                    </div>
                                </NavLink>
                                <NavLink className="d-flex app align-items-center gap-3 " to="/">
                                    <img src="/Articula/images/playstore.png" alt="" />
                                    <div>
                                        <p>Download now</p>
                                        <h5>App Store</h5>
                                    </div>
                                </NavLink>
                            </ul>
                        </Col>
                    </Col>
                </Row>
            </div>
            <div className='third'>
                <Row className='text-center'>
                    <p>© 2025 - All rights reserved</p>
                </Row>
            </div>
        </div>
    )
}

export default Footer
