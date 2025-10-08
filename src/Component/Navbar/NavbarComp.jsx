import NavLinkComp from '../Sidebar/NavLinkComp'
import "./navbar.css"
import Layout from '../Layout/Layout';
import { MainLink } from '../Components/Button/MainBtn';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { FaAlignLeft } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
function NavbarComp() {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <Navbar expand="lg" className="navbar nav-cus pt-0 pb-0">
                <Container>
                    <Button variant="primary" className='d-lg-none bar' onClick={handleShow}>
                        <RxHamburgerMenu />
                    </Button>
                    {/* <Navbar.Toggle aria-controls="basic-navbar-nav" /> */}
                    <Navbar.Collapse className='' id=" basic-navbar-nav">
                        <Nav defaultActiveKey="/home" className="">
                            <div className='nav-pages d-flex'>
                                <NavLinkComp name={"Home"} path={"/"} />
                                <NavLinkComp name={"FAQ"} path={"/faq"} />
                                <NavLinkComp name={"Jobs"} path={"/jobs"} />
                                <NavLinkComp name={"About Us"} path={"/about-us"} />
                                <NavLinkComp name={"Contact"} path={"/contact-us"} />
                                <NavLinkComp name={"Dashboard"} path={"/dashboard"} />
                            </div>
                            {/* <div className='d-flex align-items-center gap-3 sidebar-link-logo'>
                                <div className="logo">
                                <Nav.Link style={{color : 'black'}} as={Link} to="/" >C</Nav.Link>
                                </div>
                                <div className="logo-name text-start me-auto">
                                <h4>Company</h4>
                                <span>Free plan</span>
                                </div>
                                <button className='border-0 bg-transparent'><img src="/assets/images/sidebar-open.png" alt="" /></button>
                            </div> */}
                        </Nav>
                        <div className='ms-auto icons d-flex gap-4 align-items-center'>
                            <NavLinkComp icon={<FaFacebookF />} path="/" />
                            <NavLinkComp icon={<FaInstagram />} path="/" />
                            <NavLinkComp icon={<FaLinkedinIn />} path="/" />
                            <NavLinkComp icon={<FaTwitter />} path="/" />
                        </div>
                    </Navbar.Collapse>
                    <Offcanvas show={show} onHide={handleClose} className="navbar ">
                        <Offcanvas.Header closeButton className='align-self-end'>
                            {/* <Offcanvas.Title>Offcanvas</Offcanvas.Title> */}
                        </Offcanvas.Header>
                        <Offcanvas.Body className='d-flex flex-column align-self-start justify-content-between'>
                            <Nav defaultActiveKey="/home" className="">
                                <div className='nav-pages d-flex flex-column'>
                                    <NavLinkComp name={"Home"} path={"/"} />
                                    <NavLinkComp name={"FAQ"} path={"/faq"} />
                                    <NavLinkComp name={"Jobs"} path={"/jobs"} />
                                    <NavLinkComp name={"About Us"} path={"/about-us"} />
                                    <NavLinkComp name={"Contact"} path={"/contact-us"} />
                                    <NavLinkComp name={"Dashboard"} path={"/dashboard"} />
                                </div>
                            </Nav>
                            <div className='ms-auto icons d-flex gap-4 align-items-center'>
                                <NavLinkComp icon={<FaFacebookF />} path="/" />
                                <NavLinkComp icon={<FaInstagram />} path="/" />
                                <NavLinkComp icon={<FaLinkedinIn />} path="/" />
                                <NavLinkComp icon={<FaTwitter />} path="/" />
                            </div>
                        </Offcanvas.Body>
                    </Offcanvas>
                </Container>
            </Navbar>
            <div className='layout-nav'>
                <Container>
                    <Row>
                        <Layout title="Create account" path="/signup" leftclass="justify-content-start" rightclass="justify-content-start justify-content-sm-end">
                            <MainLink path="/login" classname="main-btn-2" title="Sign in" />
                        </Layout>
                    </Row>
                </Container>

            </div>
        </>
    )
}

export default NavbarComp
