import React, { useEffect } from 'react'
import NavbarComp from '../../Navbar/NavbarComp'

import './AboutUs.css'
import Hero from '../../Hero/Hero'
import BreadCrumb from '../../Components/BreadCrumb/BreadCrumb'
import TrustedCompany from './TrustedCompany/TrustedCompany'
import Footer from '../../Layout/Footer/Footer'
import CompanySection from '../Home/Company/CompanySection'
import OurMission from './OurMission/OurMission'
import OurGallery from './OurGallery/OurGallery'
import Testimonial from './Testimonial/Testimonial'
function AboutUs() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    return (
        <>
            <NavbarComp/>
            <BreadCrumb  details={{
                current:"About",
                prev:"Home",
                currentPath:"/about-us",
                prevPath:"/"
            }}/>
            <Hero details={{
                image:"/Articula/images/abouthero.png",
                mainTitle:"2011-2025",
                subTitle:"We share knowledge with the world",
                paragraph:"Interdum et malesuada fames ac ante ipsum primis in faucibus. Praesent fermentum quam mauris. Fusce tempor et augue a aliquet. Donec non ipsum non risus egestas tincidunt at vitae nulla.  ",
                firstwidth:"6",
                secondwidth:"6"
            }}/>
            <CompanySection title="We Just keep growing with 6.3k Companies" desc="Nullam egestas tellus at enim ornare tristique. Class aptent taciti sociosqu ad litora torquent" classname="cus"/>
            <OurMission/>
            <OurGallery/>
            <Testimonial/>

            <Footer/>
        </>
    )
}

export default AboutUs
