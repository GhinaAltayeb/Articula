import React, { useEffect } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'
import BreadCrumb from '../../Components/BreadCrumb/BreadCrumb'
import Hero from '../../Hero/Hero'
import { MainBtn } from '../../Components/Button/MainBtn'
import "./ContactUs.css"
import { BsEnvelope } from "react-icons/bs";
import Branches from './Branches/Branches'
import Map from './Map/Map'
import Footer from '../../Layout/Footer/Footer'
import ContactForm from './ContactForm/ContactForm'

function ContactUs() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    return (
        <div className='contact-us'>
            <NavbarComp/>
            <BreadCrumb  details={{
                current:"Contact",
                prev:"Home",
                currentPath:"/contact-us",
                prevPath:"/"
            }}/>
            <Hero details={{
                    backimage:"/Articula/images/contacthero.png",
                    subTitle:"Connect with us",
                    paragraph:"Want to chat? We’d love to hear from you! Get in touch with our Customer Success Team to inquire about speaking events, advertising rates, or just say hello.",
                    firstwidth:"5",
                    secondwidth:"7"
                }}>
                <MainBtn icon={<BsEnvelope />} classname="main-btn-2" title="Copy Email" />
            </Hero>
            <Branches/>
            <ContactForm/>
            <Map/>
            <Footer/>
        </div>
    )
}

export default ContactUs
